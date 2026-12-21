(function () {
  "use strict";

  const DATABASE_URL = "/apps/slate-design-studio/creative-database.html";
  const STUDIO_WORKSPACES = [
    { id: 'projects', label: 'Projects', icon: '▤', url: '/apps/slate-design-studio/projects.html', subtitle: 'Canonical Slate Project Manager' },
    { id: 'assets', label: 'Assets', icon: '◫', url: '/apps/slate-design-studio/assets.html', subtitle: 'File Bridge reference library' },
    { id: 'tools', label: 'Tool Library', icon: '⌘', url: '/apps/slate-design-studio/tools.html', subtitle: 'Trusted Slate tools only' },
    { id: 'floor-plan', label: 'Floor Plan', icon: '⌑', url: '/apps/slate-design-studio/floor-plan.html', subtitle: 'Architecture toolset' },
    { id: 'thumbnail', label: 'Thumbnail', icon: '▧', url: '/apps/slate-design-studio/thumbnail.html', subtitle: 'Editable graphics toolset' },
    { id: '3d-modeling', label: '3D Modeling', icon: '◇', url: '/apps/slate-3d-studio/index.html', subtitle: 'Geometry, rigging, and Blender-style asset workflows' },
    { id: 'garment-design', label: 'Garment Design', icon: '♧', url: '/apps/slate-design-studio/garment-lab/index.html', subtitle: 'Pattern, fabric, and garment customization' },
  ];

  function installCreativeDatabase() {
    const startMenu = document.getElementById("projectStart");
    const quickLaunches = document.querySelector("#startQuickSection .start-quick");
    if (!startMenu || !quickLaunches || document.getElementById("startCreativeDatabase")) return;

    const launcher = document.createElement("button");
    launcher.id = "startCreativeDatabase";
    launcher.type = "button";
    launcher.className = "start-quick-btn";
    launcher.dataset.launch = "creative-database";
    launcher.dataset.title = "Creative Database";
    launcher.innerHTML = '<span class="start-quick-ico" aria-hidden="true">▦</span><span>Creative database</span>';
    quickLaunches.appendChild(launcher);

    const host = document.createElement("section");
    host.id = "creativeDatabaseHost";
    host.hidden = true;
    host.setAttribute("aria-label", "Creative Database workspace");
    // The supplied Start Menu styles establish a display value for its own
    // hidden views. Keep this host explicit too: otherwise its iframe can
    // remain a transparent pointer-event layer above the Start Menu.
    host.style.cssText = "position:fixed;inset:0;z-index:121;display:none;flex-direction:column;background:#0b0b0e;color:#fff";
    host.innerHTML = [
      '<header style="height:48px;flex:0 0 48px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 14px;background:#151719;border-bottom:1px solid #303539;font:700 11px system-ui, sans-serif;letter-spacing:.08em">',
      '<span>ARCTIC AXIS / CREATIVE DATABASE <small style="color:#929a9e;font-weight:500;letter-spacing:.03em">Knowledge Canvas · Slate Data Manager</small></span>',
      '<button id="creativeDatabaseBack" type="button" style="border:1px solid #485054;border-radius:6px;padding:7px 10px;background:#252a2e;color:#e9eded;font:600 10px system-ui, sans-serif;cursor:pointer">← PROJECT START MENU</button>',
      '</header>',
      '<iframe id="creativeDatabaseFrame" title="Creative Database Knowledge Canvas" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals" style="display:block;flex:1 1 auto;width:100%;min-height:0;border:0;background:#0b0b0e"></iframe>',
    ].join("");
    document.body.appendChild(host);

    const frame = host.querySelector("#creativeDatabaseFrame");
    const setCreativeDatabaseVisible = (visible) => {
      host.hidden = !visible;
      host.style.display = visible ? "flex" : "none";
    };
    const open = () => {
      if (!frame.getAttribute("src")) frame.src = DATABASE_URL;
      startMenu.hidden = true;
      setCreativeDatabaseVisible(true);
      frame.focus();
    };
    const close = () => {
      setCreativeDatabaseVisible(false);
      startMenu.hidden = false;
      document.getElementById("startCreativeDatabase")?.focus();
    };

    launcher.addEventListener("click", open);
    host.querySelector("#creativeDatabaseBack").addEventListener("click", close);
    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !host.hidden) close();
    });

    const workspaceHost = document.createElement('section');
    workspaceHost.id = 'slateDesignStudioWorkspaceHost';
    workspaceHost.hidden = true;
    workspaceHost.setAttribute('aria-label', 'Slate Design Studio workspace');
    workspaceHost.style.cssText = 'position:fixed;inset:0;z-index:122;display:none;flex-direction:column;background:#0b0b0e;color:#fff';
    workspaceHost.innerHTML = [
      '<header style="height:48px;flex:0 0 48px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 14px;background:#151719;border-bottom:1px solid #303539;font:700 11px system-ui,sans-serif;letter-spacing:.08em">',
      '<span id="slateDesignStudioWorkspaceTitle">SLATE DESIGN STUDIO</span>',
      '<button id="slateDesignStudioWorkspaceBack" type="button" style="border:1px solid #485054;border-radius:6px;padding:7px 10px;background:#252a2e;color:#e9eded;font:600 10px system-ui,sans-serif;cursor:pointer">← PROJECT START MENU</button>',
      '</header>',
      '<iframe id="slateDesignStudioWorkspaceFrame" title="Slate Design Studio workspace" sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-modals" style="display:block;flex:1 1 auto;width:100%;min-height:0;border:0;background:#0b0b0e"></iframe>',
    ].join('');
    document.body.appendChild(workspaceHost);
    const workspaceFrame = workspaceHost.querySelector('#slateDesignStudioWorkspaceFrame');
    const workspaceTitle = workspaceHost.querySelector('#slateDesignStudioWorkspaceTitle');
    let activeWorkspace = null;
    const setWorkspaceVisible = (visible) => { workspaceHost.hidden = !visible; workspaceHost.style.display = visible ? 'flex' : 'none'; };
    const closeWorkspace = () => { setWorkspaceVisible(false); activeWorkspace = null; startMenu.hidden = false; };
    const openWorkspace = (workspace) => {
      activeWorkspace = workspace;
      workspaceTitle.textContent = `SLATE DESIGN STUDIO / ${workspace.label.toUpperCase()} · ${workspace.subtitle}`;
      if (workspaceFrame.getAttribute('src') !== workspace.url) workspaceFrame.src = workspace.url;
      startMenu.hidden = true;
      setWorkspaceVisible(true);
      workspaceFrame.focus();
    };
    workspaceHost.querySelector('#slateDesignStudioWorkspaceBack').addEventListener('click', closeWorkspace);
    STUDIO_WORKSPACES.forEach((workspace) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'start-quick-btn';
      button.id = `startStudio${workspace.id.replace(/(^|-)([a-z])/g, (_, _dash, letter) => letter.toUpperCase())}`;
      button.innerHTML = `<span class="start-quick-ico" aria-hidden="true">${workspace.icon}</span><span>${workspace.label}</span>`;
      button.addEventListener('click', () => openWorkspace(workspace));
      quickLaunches.appendChild(button);
    });
    // Consolidated-app deep links: /apps/slate-design-studio/index.html?workspace=<id>
    const requestedWorkspace = new URLSearchParams(location.search).get('workspace');
    if (requestedWorkspace) {
      const target = STUDIO_WORKSPACES.find((workspace) => workspace.id === requestedWorkspace);
      if (target) openWorkspace(target);
    }
    window.addEventListener('message', (event) => {
      const fromWorkspaceFrame = event.source === workspaceFrame.contentWindow;
      const fromParent = event.source === window.parent;
      if (event.origin !== location.origin || (!fromWorkspaceFrame && !fromParent) || !event.data || typeof event.data.type !== 'string') return;
      if (event.data.type === 'slate-design-studio:open-workspace') {
        if (!fromParent) return;
        const workspaceId = String(event.data.detail?.workspace || '');
        const target = STUDIO_WORKSPACES.find((workspace) => workspace.id === workspaceId);
        if (target) openWorkspace(target);
      }
      if (event.data.type === 'slate-design-studio:open-editor') {
        // Existing editor routing stays inside the approved Design Studio. The
        // host records the selection and returns to its start surface rather
        // than fabricating a second editor or window lifecycle.
        sessionStorage.setItem('slate-design-studio-pending-handoff', JSON.stringify(event.data.detail || {}));
        closeWorkspace();
        document.dispatchEvent(new CustomEvent('slate:open-project', { detail: event.data.detail || {} }));
      }
      if (event.data.type === 'slate-design-studio:open-tool') {
        const toolId = String(event.data.detail?.toolId || '');
        const target = STUDIO_WORKSPACES.find((workspace) => workspace.id === (toolId === 'floor-plan-toolset' ? 'floor-plan' : toolId === 'thumbnail-toolset' ? 'thumbnail' : toolId === 'asset-library' ? 'assets' : ''));
        if (target) openWorkspace(target);
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", installCreativeDatabase, { once: true });
  else installCreativeDatabase();
})();

// Slate-owned Image Studio bridge. The approved Arctic Axis document remains
// the page, project, idea, and Creative Library authority; this only mounts a
// server-backed provider panel into its existing Image Studio section.
(function installSlateImageStudio() {
  'use strict';
  const hostId = 'slateImageGenerationHost';
  const presets = {
    architecture: 'architectural visualization, coherent geometry, material studies, precise spatial composition',
    industrial: 'industrial design concept, engineered surfaces, production-aware detail, controlled materials',
    'concept-art': 'cinematic concept art, strong silhouette, intentional atmosphere, original visual storytelling',
    product: 'product design presentation, studio lighting, clean product proportions, premium material finish',
    photography: 'editorial photography, physically plausible light, refined composition, high-end art direction',
    experimental: 'experimental art direction, unexpected form language, controlled ambiguity, inventive composition',
  };
  let controller = null;
  let selectedGeneration = null;

  const $ = (selector) => document.querySelector(selector);
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const json = async (url, options) => {
    const response = await fetch(url, { headers: { 'content-type': 'application/json' }, ...options });
    const body = await response.json().catch(() => ({ ok: false, error: `HTTP ${response.status}` }));
    if (!response.ok || !body.ok) throw new Error(body.error || body.result?.detail || `HTTP ${response.status}`);
    return body;
  };
  const announce = (message, kind = 'info') => {
    const status = $('#slateImageGenerationStatus');
    if (status) { status.textContent = message; status.dataset.kind = kind; }
  };
  const currentIdea = () => {
    const select = $('#directorIdea');
    const option = select?.selectedOptions?.[0];
    return { ideaId: select?.value || null, label: option?.textContent?.trim() || 'Unlinked idea' };
  };
  const currentPrompt = () => $('#slateImagePrompt')?.value.trim() || $('#briefText')?.textContent?.trim() || '';
  const imageUrl = (generation, index) => `/api/design-studio/images/${encodeURIComponent(generation.generationId)}/${index}`;
  const selectedProject = () => $('#slateImageProject')?.value || '';

  function renderPreview(generation) {
    selectedGeneration = generation || null;
    const output = $('#slateImageOutput');
    if (!output) return;
    if (!generation) { output.innerHTML = '<div class="slate-image-empty">No generated image selected. Provider output is never simulated.</div>'; return; }
    output.innerHTML = generation.images.map((image, index) => `
      <figure class="slate-image-result"><img src="${imageUrl(generation, index)}" alt="Generated image ${index + 1}"><figcaption>${esc(generation.provider)} · ${esc(generation.model)} · ${esc(generation.settings.aspectRatio)} · ${esc(generation.settings.resolution)}</figcaption></figure>
    `).join('');
  }

  async function loadHistory() {
    const projectId = selectedProject();
    const history = $('#slateImageHistory');
    if (!history) return;
    if (!projectId) { history.innerHTML = '<div class="slate-image-empty">Select a Slate project to load saved generations.</div>'; return; }
    try {
      const payload = await json(`/api/design-studio/projects/${encodeURIComponent(projectId)}/images`);
      history.innerHTML = payload.generations.length ? payload.generations.map((generation) => `
        <button type="button" class="slate-image-history-item" data-generation-id="${esc(generation.generationId)}"><span>${esc(generation.prompt.slice(0, 84))}</span><small>${new Date(generation.createdAt).toLocaleString()} · ${esc(generation.provider)} / ${esc(generation.model)}</small></button>
      `).join('') : '<div class="slate-image-empty">No saved versions for this project.</div>';
      history._generations = payload.generations;
    } catch (error) { history.innerHTML = `<div class="slate-image-error">${esc(error.message)}</div>`; }
  }

  async function loadProjects() {
    const select = $('#slateImageProject');
    if (!select) return;
    try {
      const payload = await json('/api/design-studio/projects');
      select.innerHTML = '<option value="">Select canonical Slate project…</option>' + payload.projects.map((project) => `<option value="${esc(project.id)}">${esc(project.name)}</option>`).join('');
    } catch (error) { announce(`Project service unavailable: ${error.message}`, 'error'); }
  }

  async function loadProviders() {
    const provider = $('#slateImageProvider');
    const indicator = $('#slateImageProviderStatus');
    if (!provider || !indicator) return;
    try {
      const payload = await json('/api/design-studio/image-providers');
      provider._providers = payload.providers;
      const labels = { gemini: 'Google Gemini', openai: 'OpenAI Images', 'cloudflare-workers-ai': 'Cloudflare Workers AI', 'hugging-face': 'Hugging Face', 'pollinations-ai': 'Pollinations AI', comfyui: 'ComfyUI Local' };
      provider.innerHTML = payload.providers.map((entry) => `<option value="${esc(entry.provider)}">${esc(labels[entry.provider] || entry.displayName || entry.provider)}</option>`).join('');
      const update = () => {
        const entry = provider._providers.find((item) => item.provider === provider.value);
        const available = entry?.enabled !== false && ['READY', 'LIMITED'].includes(entry?.status);
        indicator.textContent = `${entry?.status || 'UNKNOWN'} — ${entry?.detail || ''}${entry?.enabled === false ? ' Configure, test, then enable this standby provider in Slate Settings → APIs.' : ''}`;
        $('#slateImageModel').value = entry?.models?.[0] || '';
        $('#slateImageGenerate').disabled = !available;
        const isOpenAI = entry?.provider === 'openai';
        const aspect = $('#slateImageAspect');
        const resolution = $('#slateImageResolution');
        const quality = $('#slateImageQuality');
        if (isOpenAI) {
          aspect.innerHTML = '<option value="3:2">3:2</option><option value="1:1">1:1</option><option value="2:3">2:3</option>';
          resolution.innerHTML = '<option value="provider">Provider size</option>';
          resolution.disabled = true;
          quality.innerHTML = '<option value="low">Low</option><option value="medium" selected>Medium</option><option value="high">High</option>';
        } else {
          aspect.innerHTML = '<option>16:9</option><option>1:1</option><option>4:5</option><option>9:16</option>';
          resolution.innerHTML = '<option>1K</option><option>2K</option><option>4K</option>';
          resolution.disabled = false;
          quality.innerHTML = '<option value="standard">Standard</option><option value="high">High</option>';
        }
      };
      provider.onchange = update; update();
    } catch (error) { indicator.textContent = `ERROR — ${error.message}`; }
  }

  function syncFromDirector() {
    const brief = $('#briefText')?.textContent?.trim();
    if (brief && brief !== 'Choose an idea and press BUILD BRIEF.') $('#slateImagePrompt').value = brief;
    const idea = currentIdea();
    announce(`Image Studio linked to Idea Engine: ${idea.label}. Review or edit the prepared prompt before generation.`);
  }

  async function generate(versionOf = null) {
    const projectId = selectedProject();
    const prompt = currentPrompt();
    if (!projectId) return announce('Select a canonical Slate project before generating.', 'error');
    if (!prompt) return announce('Build a brief in AI Director or enter a prompt.', 'error');
    const provider = $('#slateImageProvider').value;
    controller = new AbortController();
    $('#slateImageGenerate').disabled = true; $('#slateImageCancel').disabled = false;
    announce(`GENERATING — ${provider} is producing a real image…`);
    try {
      const idea = currentIdea();
      const payload = await json('/api/design-studio/images/generate', {
        method: 'POST', signal: controller.signal,
        body: JSON.stringify({ projectId, ideaId: idea.ideaId, prompt, provider, model: $('#slateImageModel').value, versionOf, settings: { aspectRatio: $('#slateImageAspect').value, resolution: $('#slateImageResolution').value, count: $('#slateImageCount').value, quality: $('#slateImageQuality').value, preset: $('#slateImagePreset').value } }),
      });
      renderPreview(payload.generation); await loadHistory();
      announce(`COMPLETE — ${payload.generation.images.length} real image${payload.generation.images.length === 1 ? '' : 's'} saved through Slate File Bridge.`, 'success');
    } catch (error) { announce(error.name === 'AbortError' ? 'Generation cancelled before a provider result was saved.' : `ERROR — ${error.message}`, 'error'); }
    finally { controller = null; $('#slateImageGenerate').disabled = false; $('#slateImageCancel').disabled = true; }
  }

  function mount() {
    const page = $('#generation');
    if (!page || document.getElementById(hostId)) return;
    const style = document.createElement('style');
    style.textContent = `#${hostId}{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,.8fr);gap:16px;margin-top:16px}.slate-image-controls{display:grid;gap:10px}.slate-image-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.slate-image-grid label{display:grid;gap:5px}.slate-image-grid select{min-width:0}.slate-image-status{padding:10px;border:1px solid #46545a;background:#10171a;color:#b9c0be;font:11px/1.4 monospace}.slate-image-status[data-kind="error"]{border-color:#a74c4c;color:#ffb0b0}.slate-image-status[data-kind="success"]{border-color:#4f9f7a;color:#a8f0cc}.slate-image-output{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.slate-image-result{margin:0;border:1px solid #3b464c;background:#111719}.slate-image-result img{display:block;width:100%;aspect-ratio:1.25;object-fit:contain;background:#080b0c}.slate-image-result figcaption{padding:7px;color:#aeb3b6;font-size:10px}.slate-image-history{display:grid;gap:7px;max-height:210px;overflow:auto}.slate-image-history-item{padding:9px;border:1px solid #38454b;background:#111719;color:#eef3f3;text-align:left;cursor:pointer}.slate-image-history-item:hover{border-color:#86d4ff}.slate-image-history-item span,.slate-image-history-item small{display:block}.slate-image-history-item small{margin-top:4px;color:#92a4aa;font-size:10px}.slate-image-empty,.slate-image-error{padding:14px;border:1px dashed #435157;color:#9ba9ad;font-size:11px}.slate-image-error{border-color:#9a4747;color:#ffb5b5}.slate-image-actions{display:flex;gap:8px;flex-wrap:wrap}@media(max-width:920px){#${hostId}{grid-template-columns:1fr}.slate-image-grid{grid-template-columns:1fr}}`;
    document.head.appendChild(style);
    const host = document.createElement('section'); host.id = hostId; host.className = 'card';
    host.innerHTML = `<div class="slate-image-controls"><h2>SLATE AI IMAGE GENERATION</h2><p class="caption">Secure provider calls and image bytes remain on the Slate server. Results are saved through the existing File Bridge and linked to a canonical project.</p><label class="label">Slate project<select class="field" id="slateImageProject"></select></label><label class="label">Prompt<textarea class="field" id="slateImagePrompt" rows="7" placeholder="Build a brief in AI Director, select an idea, or enter an original image prompt."></textarea></label><div class="slate-image-grid"><label class="label">Provider<select class="field" id="slateImageProvider"></select></label><label class="label">Model<input class="field" id="slateImageModel" value="gemini-3.1-flash-image"></label><label class="label">Aspect ratio<select class="field" id="slateImageAspect"><option>16:9</option><option>1:1</option><option>4:5</option><option>9:16</option></select></label><label class="label">Resolution<select class="field" id="slateImageResolution"><option>1K</option><option>2K</option><option>4K</option></select></label><label class="label">Images<select class="field" id="slateImageCount"><option value="1">1</option><option value="2">2</option><option value="4">4</option></select></label><label class="label">Quality<select class="field" id="slateImageQuality"><option value="standard">Standard</option><option value="high">High</option></select></label><label class="label">Creative preset<select class="field" id="slateImagePreset">${Object.keys(presets).map((preset) => `<option value="${preset}">${preset.replace(/-/g, ' ')}</option>`).join('')}</select></label></div><div class="slate-image-actions"><button class="button" id="slateImageUseDirector">USE AI DIRECTOR BRIEF</button><button class="button" id="slateImageTest">TEST CONNECTION</button><button class="button primary" id="slateImageGenerate">GENERATE IMAGE</button><button class="button" id="slateImageCancel" disabled>CANCEL</button></div><div class="slate-image-status" id="slateImageProviderStatus">Loading provider status…</div><div class="slate-image-status" id="slateImageGenerationStatus">READY — Choose a project and prepare a prompt.</div></div><div><h2>OUTPUT / VERSION HISTORY</h2><div id="slateImageOutput" class="slate-image-output"><div class="slate-image-empty">No generated image selected. Provider output is never simulated.</div></div><div class="slate-image-actions" style="margin:10px 0"><button class="button" id="slateImageDownload" disabled>DOWNLOAD</button><button class="button" id="slateImageRegenerate" disabled>REGENERATE</button><button class="button" id="slateImageEdit" disabled title="Image-editor handoff is not implemented in the existing Photo workspace.">EDIT IMAGE</button></div><div id="slateImageHistory" class="slate-image-history"></div></div>`;
    page.appendChild(host);
    $('#slateImagePreset').onchange = () => { const base = currentPrompt(); if (base && !base.includes(presets[$('#slateImagePreset').value])) $('#slateImagePrompt').value = `${base}\n\nCREATIVE PRESET: ${presets[$('#slateImagePreset').value]}`; };
    $('#slateImageUseDirector').onclick = syncFromDirector;
    $('#slateImageProject').onchange = loadHistory;
    $('#slateImageTest').onclick = async () => { const provider = $('#slateImageProvider').value; announce(`Testing ${provider} connection…`); try { const payload = await json(`/api/design-studio/image-providers/${encodeURIComponent(provider)}/test`, { method: 'POST' }); announce(`${payload.result.status} — ${payload.result.detail}`, payload.result.status === 'READY' ? 'success' : 'error'); await loadProviders(); } catch (error) { announce(`ERROR — ${error.message}`, 'error'); } };
    $('#slateImageGenerate').onclick = () => generate();
    $('#slateImageCancel').onclick = () => controller?.abort();
    $('#slateImageRegenerate').onclick = () => selectedGeneration && generate(selectedGeneration.generationId);
    $('#slateImageDownload').onclick = () => { if (!selectedGeneration) return; const link = document.createElement('a'); link.href = imageUrl(selectedGeneration, 0); link.download = selectedGeneration.images[0].fileName; link.click(); };
    $('#slateImageHistory').onclick = (event) => { const id = event.target.closest('[data-generation-id]')?.dataset.generationId; const generation = $('#slateImageHistory')._generations?.find((item) => item.generationId === id); if (generation) { renderPreview(generation); $('#slateImageDownload').disabled = false; $('#slateImageRegenerate').disabled = false; } };
    document.addEventListener('click', (event) => { if (event.target.closest('[data-use]')) setTimeout(syncFromDirector, 0); });
    loadProjects(); loadProviders();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true }); else mount();
})();
