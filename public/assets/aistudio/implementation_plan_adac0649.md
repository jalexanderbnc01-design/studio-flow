# StudioFlow Phase 2: One UI and One Look

Unify the entire StudioFlow workspace, its pop-up windows, side rails, Design tab, and AI Studio view under one Apple Glass visual language, shared control scale, and consistent window/panel behavior—without changing core layouts or inventing unrequested features.

## User Review & Critical Decisions

> [!IMPORTANT]
> All Phase 2 ambiguities have been confirmed and lock in the execution defaults below.

- **Design Editor / Classic Photo Switcher**: Confirmed — Place the mode switch in the StudioFlow shell **View menu** and **studio mode bar** rather than keeping the embedded Design host header.
- **AI Studio Header & Navigation**: Confirmed — Hide the embedded `ARCTIC AXIS / CREATIVE ENGINE` top header in the AI Studio view while keeping its AI section navigation (`Idea engine`, `AI Director`, `Image studio`, `Creative DNA`) styled to match the Apple Glass theme.
- **Collapsed Side Panel Icon Rails**: Confirmed — Both left and right panels collapse into narrow icon rails preserving every item, with a top reopen button; clicking any section icon in a collapsed rail reopens the panel directly to that section or tab.
- **Remaining Static Counts & Sample Notes**: Confirmed — Clear the hardcoded folder item counts (`Uploads`, `UI Kits`, `Docs`, `Brand Assets`), the hardcoded `Workspace Storage` usage numbers, and the default sample Sticky Notes to clean empty states immediately.
- **Preserved Invariants**: Keep the Sprint Tracker HUD layout, Ideas Center layout, 2.5-second auto-dismissing toast behavior, and top notification shade behavior (hidden until real notifications arrive). Keep numbered backup snapshots before each major step, run syntax + browser checks after each change, and append only a short `"Phase 2 done"` dated note to the update plan at completion.

---

## 1. Overview & Core Concept

- **What It Does**: Transforms StudioFlow from a shell wrapping multiple differently styled sub-apps (purple/indigo shell controls, white AI chat panel, silver/slate-blue Blender overlays, cyan Ideas buttons, and a double-header Design tab) into a single cohesive creative workstation. Every panel, modal, tool rail, and embedded view shares one set of design tokens, one control height scale, standardized window controls, collapsible icon rails, and a clean single-UI Design workspace.
- **Target Audience**: Designers, engineers, and product creators switching rapidly between Home, Design, 3D, Layout, Video, Ideas Center, and AI Studio inside one persistent browser workspace.
- **Key Value**: Eliminates visual friction and duplicate chrome ("two UIs" in the Design tab and mismatched pop-ups), ensures keyboard/mouse ergonomics stay consistent everywhere, and keeps screen content focused purely on the user's real data.

---

## 2. User Experience & Visual Design

### Visual Identity & Apple Glass Theme Tokens

All styling is centralized in shared `:root` CSS custom properties (`--sf-*`) so no panel or control relies on scattered ad-hoc hex colors:

- **Base & Surface Palette (60% / 30%)**:
  - Canvas surround & base background: near-black `#0a0a0c` (`--sf-bg-base`)
  - Structural graphite panels & side rails: `#141417` / `#1b1b20` (`--sf-surface-1`, `--sf-surface-2`)
  - Elevated glass pop-ups & menus: translucent graphite `rgba(22, 22, 26, 0.80)` (`--sf-glass-bg`) with uniform `backdrop-filter: blur(20px) saturate(140%)` (`--sf-glass-blur`)
  - Hairline borders & soft depth: `rgba(255, 255, 255, 0.11)` (`--sf-border`) and soft elevation shadow `0 18px 48px rgba(0, 0, 0, 0.52)` (`--sf-shadow`)
- **Typography & Hierarchy**:
  - Single font family across shell, pop-ups, and embedded AI Studio: `'Plus Jakarta Sans', 'DM Sans', system-ui, -apple-system, sans-serif` (or unified shell sans with `tabular-nums` / monospace strictly for numeric readouts and clocks).
  - Fixed type scale: `11px` (micro/status), `13px` (controls/body), `15px` (section headings), `18px` (panel titles), `24px` (page titles) with paired line heights so buttons, tabs, and rows align cleanly.
- **Orange Accent Budget (10%)**:
  - Primary orange accent `#f97316` (`--sf-accent`) with hover `#fb923c` (`--sf-accent-hover`), soft tint `rgba(249, 115, 22, 0.16)` (`--sf-accent-soft`), and border `rgba(249, 115, 22, 0.45)` (`--sf-accent-border`).
  - Applied strictly to active tabs, active sidebar items, primary buttons (`Create`, `Create Design`, `Export`), active tools/modes, selection rings, focus outlines, and key warning/contrast badges.
  - All purple, indigo, teal, cyan, and slate-blue chrome accents across the header, sidebar, studio workspace, Blender Manifester overlay, Ideas Center subnav, and pop-up headers are replaced with the shared graphite + orange tokens so strong color appears only in user artwork and media.

### Shared Controls & Height Scale

- **Unified Control Scale**:
  - Standard control heights: `28px` (compact tool/header icon buttons), `32px` (tabs, inputs, secondary buttons), `36px` (primary buttons, search bar).
  - Consistent corner radius scale: `8px` (controls/inputs/buttons), `12px` (cards/sub-panels), `16px` (floating pop-up windows and modals).
- **Consistent Component Styles**:
  - *Buttons*: Default graphite glass button (`--sf-surface-2`, thin border, hover lift/brighten) and Primary orange button (`--sf-accent`, dark high-contrast text or crisp white with strong contrast).
  - *Tabs*: Top tab bar, studio mode bar, right-dock panel tabs, and Ideas/Notification tabs all share clean single-line text tabs with a `2px` orange bottom indicator or subtle orange-tinted active pill.
  - *Inputs & Selects*: Uniform `--sf-input-bg`, `1px solid var(--sf-border)`, `8px` radius, and `--sf-accent` focus ring.
  - *Badges & Status Pills*: Quiet, low-contrast graphite pills (`--sf-surface-2`, `11px`) or orange highlight pill for active states—never bright multi-color gradients.

### Standardized Pop-Up Windows

Every floating pop-up and modal (`Sticky Notes`, `AI Assistant`, `Universal Design Studio`, `Create New Design`, `App Library`, `App Launch Preview`, `Command Palette`, `Notification Settings`, `Quick Access`, and popped-out Studio Dock panels) adopts one unified window manager and title bar chrome:

- **Shared Title Bar**: `36px` glass header with window icon + title on the left, and uniform **Collapse (`–` / `▾`)** + **Close (`×`)** buttons on the right.
- **Standard Behaviors**:
  - **Draggable**: Drag by title bar, clamped within viewport bounds.
  - **Resizable**: Edge/corner resize handle with sensible minimum width/height constraints (`260×180` minimum).
  - **Collapsible**: Collapses cleanly to its `36px` title bar and expands back to its previous height.
  - **Closable**: Closes via header button or `Escape`.
  - **Persistent Geometry**: Position, size, and collapsed state saved per window ID in `localStorage` and restored on reopen.
- **AI Chat & Sticky Notes Visual Alignment**: Re-skin the white AI Chat pop-up and Sticky Notes floating window to the same Apple Glass near-black/graphite + orange accent palette so no bright white box breaks the dark workspace.

### Collapsible Left & Right Panels (Icon Rails)

- **Left Sidebar (`#sidebar`)**:
  - Top header includes a clean collapse/reopen toggle button (`panel-left-close` / `panel-left-open`).
  - When collapsed (`56px` wide icon rail), it retains **every navigation item** (`Home`, `Recents`, `All Projects`, `Ideas Center`, `AI studio`, `Design studio`, `Templates`, `Brand Kit`, `Team Spaces`, `Shared with you`, `Drafts`, `Trash`), `Create (+)`, `Project Point`, `Universal Design Studio`, and `Account` as centered icons with tooltips.
  - Clicking the top reopen button expands the sidebar; clicking any item icon opens that view (or reopens the sidebar/panel to that section).
- **Right Rails (`#right-rail` on Dashboard & `#sw-panels` in Studio Workspace)**:
  - Each right panel includes a collapse button at the top of its header.
  - When collapsed into a `48px` vertical icon rail:
    - *Dashboard Right Rail* shows the top reopen button plus icons for **Workspace Storage**, **Team Activity**, and **Sprint Tracker HUD**. Clicking any section icon reopens the right rail and scrolls/focuses directly on that section.
    - *Studio Right Dock* shows the top reopen button plus icons for **Properties**, **Layers**, **Assets**, and **Tool Library**. Clicking any tab icon reopens the right dock directly to that tab.
  - Collapse states persist per panel in `localStorage`.

### Design Tab: Single Unified UI

- **Eliminate Embedded Chrome**: When the Design tab (`studioState.mode === 'design'`) loads, `prepareStudioEditor()` and `studioHideEditorPanels()` hide all duplicate outer and inner chrome inside the embedded Arctic Axis Design Editor and Classic Photo Editor:
  - Hide `#projectStart`, `.photo-host-bar` (outer Design/Classic bar), and inside `cadEditorFrame` hide `<header>`, `<footer>`, `<aside>` (embedded Tools/Units/Style/Layers/Selection), and `.axis-cad-inspector`.
  - Inside `photoEditorFrame` (Classic Photo), hide `.title-bar`, `.menu-bar`, `.toolbar-row`, and `.left-panel` so only the canvas stage fills `.sw-viewport`.
- **Shell-Owned Design Editor / Classic Photo Switching**:
  - Expose `Design Editor` and `Classic Photo` mode switching directly in the shell's **View menu** and as a segmented toggle in the **studio mode bar** (visible when in Design mode), invoking `setDesignMode('design' | 'classic')` inside the embedded document and syncing the shell status bar.

### AI Studio Theme & Controls Alignment

- When `#ai-frame` loads `/apps/slate-design-studio`, `focusAiSettings()` injects the Apple Glass theme stylesheet into `ai-frame`:
  - Hides the `.top` (`ARCTIC AXIS / CREATIVE ENGINE`) header, collapses the grid's top row (`grid-template-rows: minmax(0, 1fr)`), and hides non-AI sections (`overview`, `library`, `queue`, `creativeDatabaseHost`).
  - Applies the shared `--sf-*` near-black/graphite surfaces, glass cards with hairline borders, orange accent on active `.navbtn.on`, `.button.primary`, `.chip.sel`, and `:focus-visible`, plus shared font family, type scale, and control heights—including `#slateImageGenerationHost` controls—without altering any underlying AI workflow content.

### Empty States (No Fake Data)

- Reset static folder item counts (`Uploads`, `UI Kits`, `Docs`, `Brand Assets`) to `0` (or hide count badges when zero) until connected to real file-system counts.
- Replace `12.8 GB used / 20 GB` and the `64%` bar in `Workspace Storage` with a clean empty state (`Not connected · 0 B used`).
- Clear `DEFAULT_NOTES` in Sticky Notes so new users see an empty state (`No notes yet. Click + New Note to create one.`) rather than pre-filled sample notes.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Unified Floating Window Manager vs. Per-Pop-Up Drag Logic**
  - *Chosen Approach*: Build one reusable `initFloatingWindow(el, options)` helper that attaches consistent glass header controls (drag, collapse, close), a bottom-right resize handle, viewport clamping, and `localStorage` geometry persistence to every floating pop-up and modal dialog.
  - *Why*: Eliminates duplicated pointer-drag code across Sticky Notes, AI Chat, Planner, and Studio floating panels while guaranteeing identical behavior everywhere.
  - *Alternatives Considered*: Patching each overlay independently, which leads to drift in resize behavior and missing collapse states.
- **Decision 2: CSS Variable Theme Injection into Same-Origin Iframes**
  - *Chosen Approach*: Inject a shared theme stylesheet built from the shell's `--sf-*` CSS tokens into same-origin embedded frames (`ai-frame`, `studio-frame` Design/Classic views, and `srcdoc` pop-ups like Sticky Notes and AI Chat).
  - *Why*: Keeps embedded apps' DOM/logic intact while enforcing visual uniformity across every pixel of StudioFlow.
  - *Alternatives Considered*: Rewriting all embedded HTML sub-apps into the shell in Phase 2, which belongs to later modularization phases and risks breaking working editor bindings.
- **Decision 3: Environment Path & Port Compatibility**
  - *Chosen Approach*: Apply all changes directly to the workspace's `index.html` and verify via the live Express server running on port `3000` (and add a route alias `/apps/studioflow/` in the server if helpful without breaking existing routes).
  - *Why*: Ensures the live preview and browser verification reflect the exact imported codebase in this environment.

---

## 4. Technical Architecture & Data Strategy

### Architecture & Component Hierarchy

```
┌───────────────────────────────────────────────────────────────────────────┐
│ StudioFlow Shell (:root --sf-* Apple Glass + Graphite + Orange Tokens)    │
├───────────────────────────────────────────────────────────────────────────┤
│ Utility Strip (Real-notification ticker & shade) + Top Tab Bar            │
├──────────────┬───────────────────────────────────────────┬────────────────┤
│ Left Sidebar │ Main Viewport                             │ Right Panel    │
│ (Collapsible │  ├─ Dashboard / Home / All Projects        │ (Collapsible   │
│  to 56px     │  ├─ Ideas Center (layout preserved)       │  to 48px       │
│  Icon Rail)  │  ├─ AI Studio (top bar hidden, themed)    │  Icon Rail:    │
│              │  └─ Studio Workspace (Single UI)          │  Storage/Act/  │
│  Reopen btn  │      ├─ Shell Menu Bar + View Mode Switch │  Sprint HUD or │
│  + all items │      ├─ Left Tool Column                  │  Props/Layers/ │
│              │      ├─ Canvas Stage (no 2nd header/rail) │  Assets/Tools) │
│              │      └─ Shell Status Bar                  │                │
├──────────────┴───────────────────────────────────────────┴────────────────┤
│ Unified Floating Window Manager (Drag · Resize · Collapse · Close · Save) │
│  └─ Sticky Notes · AI Assistant · Universal Design Studio · Modals · Dock │
└───────────────────────────────────────────────────────────────────────────┘
```

### State & Persistence

- **Panel Collapse State**: Saved under `studioflow_panels_v1` in `localStorage` (`leftCollapsed`, `rightDashCollapsed`, `rightStudioCollapsed`, plus last active section/tab).
- **Window Geometry State**: Saved under `studioflow_windows_v1` in `localStorage` keyed by window ID (`x`, `y`, `w`, `h`, `collapsed`).
- **Design Sub-Mode State**: `studioState.designSubMode` (`'design' | 'classic'`) synced between shell View menu, studio mode bar, and the embedded `photoEditorHost` inside `studio-frame`.
- **Backup Snapshots**: Before each step (Theme/Controls, Pop-ups, Collapsible Rails, Design Tab, AI Studio), copy `index.html` to `index.before-<step>.html` in the root folder.

### Execution & Verification Sequence

1. **Backup & Step 1–2 (Theme & Shared Controls + Empty States)**: Snapshot `index.before-theme.html`, introduce `--sf-*` Apple Glass CSS tokens, unify button/tab/input/badge heights and orange accents across shell + `sw-style` + notification UI + modals, and clear static folder counts, storage readout, and default sticky notes.
2. **Backup & Step 3 (Pop-up Windows)**: Snapshot `index.before-popups.html`, implement unified `initFloatingWindow` (drag, resize, collapse, close, geometry persistence), and theme + upgrade Sticky Notes, AI Chat, Planner, App Library, App Launch Preview, Create Modal, Command Palette, Notification Settings, Quick Panel, and Studio floating panels.
3. **Backup & Step 4 (Collapsible Side Panels)**: Snapshot `index.before-rails.html`, add top reopen controls and collapsed icon rails for `#sidebar`, `#right-rail`, and `#sw-panels` with click-to-reopen-to-section behavior.
4. **Backup & Step 5 (Design Tab Single UI)**: Snapshot `index.before-design-tab.html`, hide embedded `cadEditorFrame` and `photoEditorFrame` chrome (`header`, `footer`, `aside`, `.axis-cad-inspector`, `.photo-host-bar`), and wire `Design Editor` / `Classic Photo` switching in the shell View menu and mode bar.
5. **Backup & Step 6 (AI Studio Theme & Controls)**: Snapshot `index.before-ai-studio.html`, update `focusAiSettings()` to hide `.top` and inject shared Apple Glass + orange theme styles into `#ai-frame`.
6. **Plan Note & Verification**: After each step, extract and syntax-check inline `<script>` blocks via Node (`new Function` / `vm.Script`) and verify live rendering + zero console errors in the running browser app; finally append a brief `"Phase 2 done (2026-12-20)"` note to `AI Studio UI update plan.md`.
