'use strict';

// Design Studio is a composition layer. It deliberately owns no project or
// binary-asset database: project records stay in SlateProjectManager and bytes
// stay in SlateFileBridge/provider roots.

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

// The host's existing JSON parser is capped at 5MB; base64 expands payloads,
// so keep this safely below that transport boundary. Larger files stay in the
// File Browser flow instead of creating a second uploader.
const MAX_BROWSER_IMPORT_BYTES = 3 * 1024 * 1024;
const MAX_DOCUMENT_BYTES = 900 * 1024;
const ASSET_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.dxf', '.dwg', '.obj', '.gltf', '.glb', '.stl', '.fbx', '.mp4', '.webm', '.mov', '.mp3', '.wav', '.ogg', '.flac', '.pdf', '.txt', '.md']);

function idFor(source, fileId) {
  return `asset-${crypto.createHash('sha256').update(`${source}:${fileId}`).digest('hex').slice(0, 24)}`;
}

function normalizedPath(value) {
  return String(value || '').replace(/\\/g, '/');
}

function kindFor(extension, category) {
  const ext = String(extension || '').toLowerCase();
  if (['.png', '.jpg', '.jpeg', '.webp', '.gif'].includes(ext)) return 'image';
  if (['.svg', '.dxf', '.dwg', '.ai', '.eps'].includes(ext)) return 'vector';
  if (['.glb', '.gltf', '.obj', '.stl', '.fbx'].includes(ext)) return 'model';
  if (['.mp4', '.webm', '.mov', '.mkv'].includes(ext)) return 'video';
  if (['.mp3', '.wav', '.ogg', '.flac'].includes(ext)) return 'audio';
  if (['.pdf', '.txt', '.md'].includes(ext)) return 'document';
  return String(category || 'other').toLowerCase() === '3d' ? 'model' : 'other';
}

function studioMetadata(project) {
  return project && project.metadata && typeof project.metadata.designStudio === 'object'
    ? project.metadata.designStudio
    : {};
}

function projectView(project) {
  const studio = studioMetadata(project);
  return {
    id: project.projectId,
    projectId: project.projectId,
    name: project.name,
    description: project.description || '',
    goal: project.goal || '',
    status: studio.trashedAt ? 'trash' : String(project.status || 'ACTIVE').toLowerCase(),
    favorite: Boolean(studio.favorite),
    editorId: studio.editorId || 'design-editor',
    templateId: studio.templateId || 'blank-design',
    tags: Array.isArray(project.tags) ? project.tags : [],
    assetRefs: (project.fileRefs || []).map((fileId) => ({ assetId: idFor('LOCAL', fileId), fileId, status: 'linked' })),
    editorStateFormat: studio.document?.format || 'metadata-only',
    editorState: studio.document ? { updatedAt: studio.document.updatedAt, type: studio.document.type } : null,
    createdAt: project.createdAt,
    updatedAt: project.updatedAt,
    lastOpenedAt: studio.lastOpenedAt || null,
    canonical: true,
  };
}

function validateDocument(document) {
  if (!document || typeof document !== 'object' || Array.isArray(document)) throw new Error('A document object is required.');
  const serialized = JSON.stringify(document);
  if (Buffer.byteLength(serialized, 'utf8') > MAX_DOCUMENT_BYTES) throw new Error('Design document exceeds the 900KB metadata limit. Store large media through File Browser references.');
  if (!['floor-plan', 'thumbnail', 'axisdesign'].includes(String(document.type || document.format || ''))) throw new Error('Unsupported Design Studio document type.');
  return JSON.parse(serialized);
}

class SlateDesignStudioService {
  constructor({ projectManager, fileBridge, fileIndex }) {
    this.projectManager = projectManager;
    this.fileBridge = fileBridge;
    this.fileIndex = fileIndex;
  }

  listProjects() {
    return this.projectManager.listProjects().map(projectView);
  }

  getProject(projectId) {
    const project = this.projectManager.getProject(projectId);
    return project ? projectView(project) : null;
  }

  createProject(input = {}) {
    const created = this.projectManager.createProject({
      name: input.name,
      description: input.description,
      goal: input.goal || input.description,
      status: 'ACTIVE',
      priority: input.priority || 'MEDIUM',
      tags: Array.isArray(input.tags) ? input.tags : [],
      metadata: { designStudio: { editorId: input.editorId || 'design-editor', templateId: input.templateId || 'blank-design', favorite: false } },
    });
    return projectView(created);
  }

  updateProject(projectId, patch = {}) {
    const current = this.projectManager.getProject(projectId);
    if (!current) throw new Error('Project not found.');
    const currentStudio = studioMetadata(current);
    const requestedStatus = String(patch.status || '').toLowerCase();
    const designStudio = {
      ...currentStudio,
      ...(patch.favorite === undefined ? {} : { favorite: Boolean(patch.favorite) }),
      ...(patch.editorId ? { editorId: String(patch.editorId) } : {}),
      ...(patch.templateId ? { templateId: String(patch.templateId) } : {}),
      ...(requestedStatus === 'trash' ? { trashedAt: new Date().toISOString() } : requestedStatus ? { trashedAt: null } : {}),
    };
    const canonicalStatus = requestedStatus === 'archived' ? 'ARCHIVED' : requestedStatus && requestedStatus !== 'trash' ? 'ACTIVE' : undefined;
    const updated = this.projectManager.updateProject(projectId, {
      ...(patch.name ? { name: patch.name } : {}),
      ...(patch.description !== undefined ? { description: patch.description } : {}),
      ...(patch.goal !== undefined ? { goal: patch.goal } : {}),
      ...(Array.isArray(patch.tags) ? { tags: patch.tags } : {}),
      ...(canonicalStatus ? { status: canonicalStatus } : {}),
      metadata: { designStudio },
    });
    return projectView(updated);
  }

  _candidateEntries() {
    const candidates = new Map();
    const add = (record, source = 'LOCAL') => {
      if (!record || record.isDir || record.isDirectory) return;
      const fileId = normalizedPath(record.id || record.fileId || record.path);
      const extension = String(record.extension || path.extname(record.name || fileId)).toLowerCase();
      if (!fileId || !ASSET_EXTENSIONS.has(extension)) return;
      candidates.set(`${source}:${fileId}`, { ...record, id: fileId, source, extension });
    };
    for (const record of this.fileIndex.records?.values?.() || []) add(record, record.source || 'LOCAL');
    try { this.fileBridge.listLocalFiles('downloads/browser').forEach((record) => add(record, 'LOCAL')); } catch (_) {}
    for (const project of this.projectManager.listProjects()) {
      for (const ref of project.fileRefs || []) {
        try {
          const full = this.fileBridge._resolveLocalPath(ref);
          const stats = fs.statSync(full);
          if (!stats.isFile()) continue;
          add({ id: normalizedPath(full), path: normalizedPath(full), name: path.basename(full), extension: path.extname(full), size: stats.size, modifiedAt: stats.mtimeMs, mimeType: this.fileBridge._guessMimeType(full) }, 'LOCAL');
        } catch (_) {}
      }
    }
    return [...candidates.values()];
  }

  _listAssets({ query = '', kind = '', limit = 250 } = {}) {
    const q = String(query).trim().toLowerCase();
    const links = new Map();
    for (const project of this.projectManager.listProjects()) {
      for (const fileId of project.fileRefs || []) {
        const key = idFor('LOCAL', normalizedPath(fileId));
        const list = links.get(key) || [];
        list.push({ projectId: project.projectId, role: 'reference' });
        links.set(key, list);
      }
    }
    const items = this._candidateEntries().map((entry) => {
      const assetId = idFor(entry.source, entry.id);
      return {
        id: assetId,
        source: entry.source,
        fileId: entry.id,
        displayName: path.basename(entry.name || entry.id, entry.extension || ''),
        originalName: entry.name || path.basename(entry.id),
        extension: String(entry.extension || '').replace(/^\./, ''),
        kind: kindFor(entry.extension, entry.category),
        mimeType: entry.mimeType || entry.mime || 'application/octet-stream',
        sizeBytes: Number(entry.size || 0),
        createdAt: entry.createdAt || null,
        updatedAt: entry.modifiedAt || entry.updatedAt || null,
        projectRefs: links.get(assetId) || [],
        owner: 'Slate File Bridge',
        sourceKind: 'file-reference',
        status: 'available',
        previewUrl: `/api/design-studio/assets/${assetId}/preview`,
      };
    }).filter((asset) => (!q || `${asset.displayName} ${asset.originalName} ${asset.kind}`.toLowerCase().includes(q)) && (!kind || asset.kind === kind));
    return { assets: items.slice(0, Math.max(1, Math.min(Number(limit) || 250, 500))), total: items.length, ownership: 'FILE_BRIDGE_REFERENCE_ONLY' };
  }

  _publicAsset(asset) {
    if (!asset) return null;
    const { fileId: _fileId, ...publicAsset } = asset;
    return publicAsset;
  }

  listAssets(options = {}) {
    const result = this._listAssets(options);
    return { ...result, assets: result.assets.map((asset) => this._publicAsset(asset)) };
  }

  getAsset(assetId) {
    return this._listAssets({ limit: 500 }).assets.find((asset) => asset.id === String(assetId)) || null;
  }

  linkAsset({ assetId, projectId, role = 'reference' }) {
    const asset = this.getAsset(assetId);
    if (!asset) throw new Error('Asset not found in the current File Browser index.');
    const project = this.projectManager.getProject(projectId);
    if (!project) throw new Error('Project not found.');
    this.projectManager.linkRecord(projectId, 'file', asset.fileId);
    return { ok: true, assetId: asset.id, projectId, role: String(role || 'reference') };
  }

  unlinkAsset({ assetId, projectId }) {
    const asset = this.getAsset(assetId);
    if (!asset) throw new Error('Asset not found in the current File Browser index.');
    return this.projectManager.unlinkRecord(projectId, 'file', asset.fileId);
  }

  importBrowserFile({ name, mimeType, dataBase64 }) {
    const safeName = path.basename(String(name || 'asset')).replace(/[^A-Za-z0-9._-]/g, '_');
    const bytes = Buffer.from(String(dataBase64 || ''), 'base64');
    if (!safeName || bytes.length === 0) throw new Error('A non-empty file is required.');
    if (bytes.length > MAX_BROWSER_IMPORT_BYTES) throw new Error('Browser imports are limited to 3MB. Use File Browser for larger files.');
    const targetDir = this.fileBridge._resolveLocalPath('downloads/browser');
    fs.mkdirSync(targetDir, { recursive: true });
    const extension = path.extname(safeName).toLowerCase();
    if (!ASSET_EXTENSIONS.has(extension)) throw new Error('This file type is not supported by the reference-only Asset Library.');
    const target = path.join(targetDir, `${Date.now().toString(36)}-${safeName}`);
    fs.writeFileSync(target, bytes, { flag: 'wx' });
    const entry = { id: normalizedPath(target), path: normalizedPath(target), name: safeName, extension, size: bytes.length, modifiedAt: Date.now(), mimeType: mimeType || this.fileBridge._guessMimeType(safeName) };
    const asset = this._listAssets({ limit: 500 }).assets.find((candidate) => candidate.fileId === entry.id) || {
      id: idFor('LOCAL', entry.id), fileId: entry.id, displayName: path.basename(safeName, extension), originalName: safeName, extension: extension.slice(1), kind: kindFor(extension), mimeType: entry.mimeType, sizeBytes: bytes.length, projectRefs: [], owner: 'Slate File Bridge', sourceKind: 'file-reference', status: 'available', previewUrl: `/api/design-studio/assets/${idFor('LOCAL', entry.id)}/preview`,
    };
    return this._publicAsset(asset);
  }

  saveDocument(projectId, document) {
    const current = this.projectManager.getProject(projectId);
    if (!current) throw new Error('Project not found.');
    const safeDocument = validateDocument(document);
    const updated = this.projectManager.updateProject(projectId, { metadata: { designStudio: { ...studioMetadata(current), document: { ...safeDocument, updatedAt: new Date().toISOString() } } } });
    return projectView(updated);
  }

  getDocument(projectId) {
    const project = this.projectManager.getProject(projectId);
    if (!project) return null;
    return studioMetadata(project).document || null;
  }

  listTools() {
    return [
      { id: 'unified-design-editor', name: 'Unified Design Editor', category: 'Design', trusted: true, enabled: true, route: 'design-editor', capabilities: ['design.document.read', 'design.document.write'] },
      { id: 'floor-plan-toolset', name: 'Floor Plan Toolset', category: 'Architecture', trusted: true, enabled: true, route: 'floor-plan', capabilities: ['design.document.read', 'design.document.write'] },
      { id: 'thumbnail-toolset', name: 'Thumbnail Designer', category: 'Graphics', trusted: true, enabled: true, route: 'thumbnail', capabilities: ['design.document.read', 'design.document.write'] },
      { id: 'asset-library', name: 'Asset Library', category: 'Library', trusted: true, enabled: true, route: 'assets', capabilities: ['file.reference.read', 'file.reference.link'] },
    ];
  }
}

module.exports = { SlateDesignStudioService, projectView, validateDocument };
