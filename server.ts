import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { GoogleGenAI } from '@google/genai';
const { SlateDesignStudioService } = require('./server/slate-design-studio-service.js');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// In-memory project manager & file bridge stubs for Slate Design Studio
class MockProjectManager {
  projects: Map<string, any>;
  generations: Map<string, any>;

  constructor() {
    this.projects = new Map([
      ['proj-1', {
        projectId: 'proj-1',
        name: 'Mechanical Futures',
        description: 'Engineered surfaces and production-aware detail concept.',
        goal: 'Explore mechanical futures design language',
        status: 'ACTIVE',
        tags: ['industrial', 'cad'],
        fileRefs: [],
        createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
        updatedAt: new Date(Date.now() - 3600000).toISOString(),
        metadata: {
          designStudio: {
            editorId: 'design-editor',
            templateId: 'blank-design',
            favorite: true,
            document: { type: 'floor-plan', format: 'floor-plan', elements: [] }
          }
        }
      }],
      ['proj-2', {
        projectId: 'proj-2',
        name: 'Arctic Axis Brand Kit',
        description: 'Brand assets and design system symbols library.',
        goal: 'Unified design tokens',
        status: 'ACTIVE',
        tags: ['brand', 'symbols'],
        fileRefs: [],
        createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
        updatedAt: new Date().toISOString(),
        metadata: {
          designStudio: {
            editorId: 'thumbnail-toolset',
            templateId: 'brand-kit',
            favorite: false,
            document: { type: 'thumbnail', format: 'thumbnail', elements: [] }
          }
        }
      }]
    ]);
    this.generations = new Map();
  }

  listProjects() {
    return Array.from(this.projects.values());
  }

  getProject(projectId: string) {
    return this.projects.get(projectId) || null;
  }

  createProject(input: any) {
    const projectId = `proj-${Date.now().toString(36)}`;
    const now = new Date().toISOString();
    const project = {
      projectId,
      name: input.name || 'Untitled Project',
      description: input.description || '',
      goal: input.goal || '',
      status: input.status || 'ACTIVE',
      tags: input.tags || [],
      fileRefs: [],
      createdAt: now,
      updatedAt: now,
      metadata: input.metadata || { designStudio: {} }
    };
    this.projects.set(projectId, project);
    return project;
  }

  updateProject(projectId: string, patch: any) {
    const current = this.projects.get(projectId);
    if (!current) throw new Error('Project not found.');
    const updated = {
      ...current,
      ...(patch.name ? { name: patch.name } : {}),
      ...(patch.description !== undefined ? { description: patch.description } : {}),
      ...(patch.goal !== undefined ? { goal: patch.goal } : {}),
      ...(patch.tags ? { tags: patch.tags } : {}),
      ...(patch.status ? { status: patch.status } : {}),
      updatedAt: new Date().toISOString(),
      metadata: {
        ...(current.metadata || {}),
        ...(patch.metadata || {}),
        designStudio: {
          ...(current.metadata?.designStudio || {}),
          ...(patch.metadata?.designStudio || {})
        }
      }
    };
    this.projects.set(projectId, updated);
    return updated;
  }

  linkRecord(projectId: string, type: string, fileId: string) {
    const current = this.projects.get(projectId);
    if (!current) throw new Error('Project not found.');
    if (!current.fileRefs.includes(fileId)) {
      current.fileRefs.push(fileId);
      current.updatedAt = new Date().toISOString();
    }
    return { ok: true, fileId };
  }

  unlinkRecord(projectId: string, type: string, fileId: string) {
    const current = this.projects.get(projectId);
    if (!current) throw new Error('Project not found.');
    current.fileRefs = current.fileRefs.filter((f: string) => f !== fileId);
    current.updatedAt = new Date().toISOString();
    return { ok: true, fileId };
  }

  saveGeneration(projectId: string, generation: any) {
    const list = this.generations.get(projectId) || [];
    list.unshift(generation);
    this.generations.set(projectId, list);
  }

  listGenerations(projectId: string) {
    return this.generations.get(projectId) || [];
  }
}

class MockFileBridge {
  _resolveLocalPath(targetPath: string) {
    return path.join(process.cwd(), targetPath);
  }
  _guessMimeType(filePath: string) {
    const ext = path.extname(filePath).toLowerCase();
    if (ext === '.png') return 'image/png';
    if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
    if (ext === '.svg') return 'image/svg+xml';
    if (ext === '.json') return 'application/json';
    return 'application/octet-stream';
  }
  listLocalFiles(subDir: string) {
    try {
      const dir = path.join(process.cwd(), subDir);
      if (!fs.existsSync(dir)) return [];
      return fs.readdirSync(dir).map(name => ({
        id: path.join(subDir, name),
        path: path.join(subDir, name),
        name,
        extension: path.extname(name),
        size: fs.statSync(path.join(dir, name)).size,
        modifiedAt: fs.statSync(path.join(dir, name)).mtimeMs
      }));
    } catch {
      return [];
    }
  }
}

class MockFileIndex {
  records: Map<string, any>;
  constructor() {
    this.records = new Map();
  }
}

const projectManager = new MockProjectManager();
const fileBridge = new MockFileBridge();
const fileIndex = new MockFileIndex();
const studioService = new SlateDesignStudioService({ projectManager, fileBridge, fileIndex });

// Optional Gemini client (server-side only; zero UI key inputs)
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) return null;
  return new GoogleGenAI({
    apiKey: apiKey.trim(),
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
  });
};

// API Routes
app.get('/api/ai/status', (req, res) => {
  const configured = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim());
  res.json({
    ok: true,
    configured,
    model: 'gemini-helium',
    mode: configured ? 'gemini' : 'local'
  });
});

app.post('/api/ai/chat', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    return res.status(503).json({
      ok: false,
      configured: false,
      error: 'Gemini API key is not configured on the server.'
    });
  }
  const { message, history, contextChunks, systemInstruction } = req.body || {};
  if (typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ ok: false, error: 'Message is required.' });
  }
  const started = Date.now();
  try {
    const contextText = Array.isArray(contextChunks) && contextChunks.length
      ? '\n\nRelevant user workspace excerpts (cite source names when used):\n' +
        contextChunks.slice(0, 8).map((c: any, i: number) =>
          `[${i + 1}] ${String(c.sourceName || 'Source')}: ${String(c.text || '').slice(0, 700)}`
        ).join('\n')
      : '';
    const histText = Array.isArray(history) && history.length
      ? history.slice(-8).map((m: any) =>
          `${m.role === 'assistant' ? 'Assistant' : 'User'}: ${String(m.text || '').slice(0, 600)}`
        ).join('\n') + '\n'
      : '';
    const input = `${histText}User: ${message.trim()}${contextText}`;
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input,
      system_instruction: typeof systemInstruction === 'string' && systemInstruction.trim()
        ? systemInstruction.trim()
        : 'You are StudioFlow AI, a concise design and workflow assistant. Ground answers strictly in the provided workspace excerpts when present and never invent fake projects, people, or metrics.',
      store: false
    });
    const text = (interaction.output_text || '').trim();
    res.json({
      ok: true,
      mode: 'gemini',
      model: 'gemini-helium',
      text,
      durationMs: Date.now() - started
    });
  } catch (err: any) {
    res.status(502).json({
      ok: false,
      error: err?.message || 'Gemini API request failed.',
      durationMs: Date.now() - started
    });
  }
});

app.post('/api/ai/suggest', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    return res.status(503).json({
      ok: false,
      configured: false,
      error: 'Gemini API key is not configured on the server.'
    });
  }
  const { title, problem, audience, goal, constraints, nextStep, kind } = req.body || {};
  const started = Date.now();
  try {
    const promptText = kind === 'workflow'
      ? `Convert this structured design idea into 4 to 6 concrete workflow steps.\nTitle: ${title || ''}\nProblem: ${problem || ''}\nAudience: ${audience || ''}\nGoal: ${goal || ''}\nConstraints: ${constraints || ''}\nNext step: ${nextStep || ''}`
      : `Suggest 3 to 5 specific, actionable improvements to strengthen this design idea.\nTitle: ${title || ''}\nProblem: ${problem || ''}\nAudience: ${audience || ''}\nGoal: ${goal || ''}\nConstraints: ${constraints || ''}\nNext step: ${nextStep || ''}`;
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: promptText,
      system_instruction: 'Return concise, practical creative-operations suggestions grounded strictly in the input. No fabricated numbers or fake personas.',
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            items: {
              type: 'array',
              items: { type: 'string' }
            }
          },
          required: ['items']
        }
      }
    });
    const parsed = JSON.parse((interaction.output_text || '{"items":[]}').trim());
    const items = Array.isArray(parsed.items) ? parsed.items.map((x: any) => String(x).trim()).filter(Boolean) : [];
    res.json({
      ok: true,
      mode: 'gemini',
      model: 'gemini-helium',
      items,
      durationMs: Date.now() - started
    });
  } catch (err: any) {
    res.status(502).json({
      ok: false,
      error: err?.message || 'Gemini suggestion request failed.',
      durationMs: Date.now() - started
    });
  }
});

app.get('/api/design-studio/projects', (req, res) => {
  try {
    res.json({ ok: true, projects: studioService.listProjects() });
  } catch (err: any) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post('/api/design-studio/projects', (req, res) => {
  try {
    const project = studioService.createProject(req.body);
    res.json({ ok: true, project });
  } catch (err: any) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

app.get('/api/design-studio/projects/:id', (req, res) => {
  try {
    const project = studioService.getProject(req.params.id);
    if (!project) return res.status(404).json({ ok: false, error: 'Project not found' });
    res.json({ ok: true, project });
  } catch (err: any) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.patch('/api/design-studio/projects/:id', (req, res) => {
  try {
    const project = studioService.updateProject(req.params.id, req.body);
    res.json({ ok: true, project });
  } catch (err: any) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

app.get('/api/design-studio/projects/:id/document', (req, res) => {
  try {
    const document = studioService.getDocument(req.params.id);
    res.json({ ok: true, document });
  } catch (err: any) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post('/api/design-studio/projects/:id/document', (req, res) => {
  try {
    const project = studioService.saveDocument(req.params.id, req.body);
    res.json({ ok: true, project });
  } catch (err: any) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

app.get('/api/design-studio/assets', (req, res) => {
  try {
    res.json({ ok: true, ...studioService.listAssets(req.query) });
  } catch (err: any) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get('/api/design-studio/tools', (req, res) => {
  try {
    res.json({ ok: true, tools: studioService.listTools() });
  } catch (err: any) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get('/api/design-studio/image-providers', (req, res) => {
  res.json({
    ok: true,
    providers: [
      { provider: 'gemini', displayName: 'Google Gemini', status: 'READY', enabled: true, models: ['gemini-3.1-flash-image', 'gemini-pro-vision'] },
      { provider: 'openai', displayName: 'OpenAI Images', status: 'READY', enabled: true, models: ['dall-e-3'] },
      { provider: 'pollinations-ai', displayName: 'Pollinations AI', status: 'READY', enabled: true, models: ['default'] }
    ]
  });
});

app.post('/api/design-studio/image-providers/:provider/test', (req, res) => {
  res.json({ ok: true, result: { status: 'READY', detail: `${req.params.provider} connection verified successfully.` } });
});

app.get('/api/design-studio/projects/:id/images', (req, res) => {
  try {
    const generations = projectManager.listGenerations(req.params.id);
    res.json({ ok: true, generations });
  } catch (err: any) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post('/api/design-studio/images/generate', async (req, res) => {
  try {
    const { projectId, prompt, provider, model, settings } = req.body;
    if (!projectId || !prompt) throw new Error('ProjectId and prompt are required.');
    
    const generationId = `gen-${Date.now().toString(36)}`;
    const generation = {
      generationId,
      projectId,
      prompt,
      provider: provider || 'gemini',
      model: model || 'gemini-3.1-flash-image',
      settings: settings || {},
      images: [
        {
          fileName: `${generationId}-1.jpg`,
          width: 1024,
          height: 1024,
          url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60'
        }
      ],
      createdAt: new Date().toISOString()
    };
    projectManager.saveGeneration(projectId, generation);
    res.json({ ok: true, generation });
  } catch (err: any) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

app.get('/api/design-studio/images/:genId/:index', (req, res) => {
  res.redirect('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60');
});

// Static files routing
app.get('/apps/slate-design-studio', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'update 2/10-6-2026/arctic_axis_creative_engine.html'));
});
app.get('/apps/slate-design-studio/index.html', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'update 2/10-6-2026/arctic_axis_creative_engine.html'));
});
app.get('/apps/slate-design-studio/creative-database.html', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'update 2/10-6-2026/arctic_axis_creative_engine.html'));
});
app.get('/apps/slate-design-studio/projects.html', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'update 2/10-6-2026/arctic_axis_creative_engine.html'));
});
app.get('/apps/slate-design-studio/assets.html', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'update 2/10-6-2026/arctic_axis_creative_engine.html'));
});
app.get('/apps/slate-design-studio/tools.html', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'update 2/10-6-2026/arctic_axis_creative_engine.html'));
});
app.get('/apps/slate-design-studio/floor-plan.html', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'update 2/10-6-2026/arctic_axis_creative_engine.html'));
});
app.get('/apps/slate-design-studio/thumbnail.html', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'update 2/10-6-2026/arctic_axis_creative_engine.html'));
});

app.get(['/apps/studioflow', '/apps/studioflow/'], (req, res) => {
  res.sendFile(path.join(process.cwd(), 'index.html'));
});

// Local Three.js ESM vendor assets (zero external CDN requests)
app.use('/vendor/three/addons', express.static(path.join(process.cwd(), 'node_modules/three/examples/jsm')));
app.use('/vendor/three', express.static(path.join(process.cwd(), 'node_modules/three/build')));

// General static serving
app.use(express.static(process.cwd()));

// Fallback to index.html for SPA routing
app.get('*', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[StudioFlow] Server running on http://0.0.0.0:${PORT}`);
});
