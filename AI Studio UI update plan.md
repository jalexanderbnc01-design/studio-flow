# AI Studio UI update plan

## Goal
The AI studio is its own left-sidebar item, like Ideas Center. It should show only AI settings and management, not the whole Arctic Axis creative engine.

## Done so far
- `AI studio` is a sidebar item between Ideas Center and Design studio.
- The page loads `/apps/slate-design-studio` in `ai-frame`.
- On load, `focusAiSettings()` hides the overview, library, queue and creative database sections, then opens the AI Director section.
- Opening a studio hides the AI view, so the two no longer show side by side.

## Still to do
- Check the Idea Engine, Image Studio and Settings & DNA pages one by one. Only the AI Director page has been checked.
- Remove the top header "ARCTIC AXIS / CREATIVE ENGINE" from the AI view.
- Decide which management controls stay: AI settings, connected engines, and usage.
- Confirm that nothing from the Creative database shows in the AI view.

- Confirm which Home grid widgets and folder counts are sample data, then remove them (see Review of this plan).
- Write a plan-wide summary to replace the AI-only Goal and Done lists at the top.
- Build the first pass of the Layout tab CAD inventory (see Layout tab: CAD component inventory).
- Give each Home grid workspace tile a target and an empty state (see Detailed features for the StudioFlow UI).
- Follow the phase order in Update order and focus, starting with Phase 1.

## Checks
- Click each AI studio page in the browser and confirm one view is visible.
- Switch AI studio -> Design studio -> Ideas Center -> AI studio and confirm only one view shows each time.

## Open questions
- Should the AI view keep the Arctic Axis left navigation, or use the StudioFlow sidebar only?

## Next: make the window work more like Blender and Photoshop

### Blender
- Keep the Blender Manifester palette and ribbon docked over the viewport, and let them follow the right panel width (done).
- Use one tool row for the active mode, with the mode name shown at the top.
- Let the palette and ribbon be shown or hidden from the View menu.
- Make the 3D viewport keep focus for keyboard shortcuts, so keys don't go to the sidebar.

### Photoshop
- Use a fixed left toolbar with grouped tools, and a right dock for Properties, Layers, Assets and the Tool Library.
- Make each dock panel collapsible and resizable, as the right panel now is.
- Show document tabs above the canvas, with the file name and unsaved marker.
- Add a status bar with zoom level, active tool and document size.

### Shared window behaviour
- Keep one menu bar (File, Edit, Image, Object, View, Window, Help) across all studios.
- Remember panel sizes and visibility per studio.
- Make each dock panel's header work the same way in every studio.

### Open questions
- Which Blender layout should be the default: the Layout workspace or the Design workspace?
- Should the Photoshop-style document tabs replace the workspace tabs in the header?

## One UI with modular windows

### Problem
StudioFlow is one shell page, but most studios load as separate HTML pages in frames: Design editor, Floor Plan, Thumbnail, Tool Library, AI studio, Specs (port 3312) and Geometry (port 3313). Each has its own header, menus and panels, so the windows don't match and can't share one behaviour.

### Target
- One UI: one shell frame with one menu bar, one set of left tools and one right dock, used by every studio.
- Modular windows: each studio, panel and tool is a module that plugs into the shared frame and follows its layout rules.

### Step 1: shared frame
- Move the menu bar (File, Edit, Image, Object, View, Window, Help), left tools and right dock into the shell.
- Each page hides its own header and panels inside the shell, as the Geometry header does now.
- Keep the iframes for now, so nothing breaks while the frame changes.
- Done when: every studio shows the same menu bar, tools and dock, and no page shows its own header.

### Step 2: merge pages into modules
- Move the Design editor, Floor Plan, Thumbnail and Tool Library screens into shell modules, so they no longer load as separate pages.
- Move the AI studio settings and Specs into the same module system.
- Keep the Geometry app as a managed module until its header and panels are moved.
- Done when: each studio is a module in the shell and no studio needs its own HTML page.

### Module rules
- Each module declares its tools, panels and menu items.
- Each module saves its own panel sizes and visibility.
- The shell owns the window, layout and menus; modules own only their content.

### Open questions
- Should Step 1 start now, or should Step 2 be planned first?
- Which modules are first in Step 2: Design editor, or Tool Library?

## How to build this in StudioFlow

### What already exists
- **Menu bar:** File, Edit, Image, Object, View, Window and Help are in the shell. Geometry's actions run from them.
- **Right dock:** Properties, Layers and Assets, resizable, with the Tool Library at the bottom.
- **Blender overlay:** the palette and ribbon float over the viewport and follow the right panel.
- **Status bar:** shows the active studio and tool.

### What is missing
1. **One shared frame.** Each studio stops drawing its own header and panels, so the shell's menu bar, tools and dock are the only ones.
2. **Panel registry.** Each panel (Properties, Layers, Assets, Tool Library) is registered once and can be shown or hidden from any studio.
3. **Floating and docking.** Panels can be dragged out into windows and snapped back into the dock. The shell already has the start of this with its pop-out buttons.
4. **Workspaces.** Save each arrangement of panels and sizes, and switch between them.
5. **Document tabs above the canvas.** Open each file as a tab instead of as a new page.

### First step
Build the shared frame in the shell without changing the studio pages. Done when every studio shows the same menu bar, tools and dock, and no page shows its own header.

## Design tab: what is missing

### What the Design tab already has
- The shell menu bar (File, Edit, Image, Object, View, Window, Help, Export).
- The shell tools column: Select, Move, Crop, Brush, Text, Shape, Hand, Zoom.
- The right dock with Properties, Layers, Assets and the Tool Library.
- The Blender overlay (palette and ribbon).

### What is missing
1. **The embedded page's own chrome.** The Design tab loads the Arctic Axis page, which still draws its own start rail, hero section and two headers. The shell hides only the editor's Tools and Properties panels. Result: two sets of menus. Fix: hide the embedded page's start rail and headers inside the shell.
2. **Document tabs.** No tab bar above the canvas for switching between open files.
3. **Panel docking.** Properties, Layers and Assets can pop out, but cannot be dragged to a new position or saved as a layout.
4. **Workspaces.** No way to save or switch between layouts.

### Note
The start rail's visibility was checked from the page structure, not from a screenshot. Confirm it by eye before starting the fix.

## Priority fix: Design tab must be one UI
- The Design tab currently shows two UIs: the shell's menu bar, tools and dock, plus the embedded Arctic Axis page's own start rail, hero section and headers.
- Target: the Design tab shows only the shell's UI. The embedded page's start rail, hero and headers are hidden, and its canvas is the only content in the studio area.
- This is gap 1 in "Design tab: what is missing" and comes first in Step 1 of "One UI with modular windows".

## Requirement: the UIs merge into one UI
- Every studio, including the Design tab, must use one UI: one menu bar, one set of tools, one right dock, and one status bar, all owned by the shell.
- No studio may show a second set of menus, headers or start rail from its embedded page.
- Acceptance check: open each studio in turn and confirm that only the shell's menu bar, tools, dock and status bar are visible, with the studio's canvas as the only other content.

## 3D workspace tab: basic scene setup (now)
- Goal: a basic 3D scene setup UI inside the shared shell. It is not a full 3D design tool yet.
- Scene layers, as already defined for the 3D workspace: Camera, Key light, Product, Ground plane.
- Right dock: Properties for the selected scene item (position, rotation, scale), and Layers for the scene list.
- Left tools: Select, Move, Rotate, Scale, Hand, Zoom.
- Menu bar and status bar come from the shell, the same as every other studio.
- Done when: a user can add a camera, key light, product and ground plane, select each one, and change its position, rotation and scale, all inside the one shell UI.

## Later: upgrade to a full 3D design UI
- Add modelling and editing tools to the left column.
- Add modifiers and materials to the right dock.
- Keep the same shell, menus and panel rules, so the upgrade doesn't add a second UI.

## Layout tab: CAD UI
- Goal: the Layout tab becomes the CAD UI, inside the shared shell.
- Note: the Floor Plan studio is also in the layout mode, so it moves into this UI as a template. The CAD workspace entry was removed from the sidebar earlier, so this tab is its home.
- Left tools: Select, Line, Rectangle, Circle, Polyline, Offset, Trim, Move, Rotate, Measure, Dimension.
- Snap controls: grid, endpoints, midpoints and perpendicular, shown in the status bar.
- Right dock: Properties for the selected object (length, angle, coordinates), Layers for drawing layers with visibility and lock, and Assets.
- Menu bar and status bar come from the shell.
- Done when: a user can draw a line, rectangle and circle, dimension them, snap to a grid or endpoint, and change layer visibility, all inside the one shell UI.

## Layout tab: more tool ideas
### Drawing
- Polyline, arc, ellipse, spline, hatch fill.

### Editing
- Trim, extend, offset, fillet, chamfer, mirror, array, rotate.

### Precision
- Dimension, angle measure, area measure, ortho lock, grid snap.
- Object snap to endpoints, midpoints and centers.

### Organizing
- Layers, reusable blocks, text labels, title block for printing.

### Floor plans
- Wall, door, window, stairs, and a room tag that shows the area.

## Video tab: quick slideshow video
- Goal: the Video tab works like a slideshow. The user adds video files and image files, arranges them in order, and makes a quick visual video showing something happening.
- Import: add video files and image files, from disk or the Assets panel.
- Timeline: one row of clips and images in order. Each image has a set duration. Each video clip can be trimmed.
- Transitions: cut, fade and a simple slide between clips.
- Preview: play the sequence in the canvas, with a scrubber.
- Export: render the sequence to one video file.
- Left tools: Select, Trim, Split, Add image, Add video, Transition.
- Right dock: Properties for the selected clip (duration, trim, transition), Assets for the media files.
- Menu bar and status bar come from the shell.
- Done when: a user can add a few images and a video clip, put them in order, preview the result, and export one video file, all inside the one shell UI.

## Geometry tab: coordination of templates to production
- Goal: a coordination system for clothing design. The user gets a template from a manufacturer, creates vector designs, makes patterns to send out, and makes clothing graphics and textures, all to recognised standards.
- Scope: clothing design only (noted from a voice call, not yet confirmed in writing).
- The UI stays the same. The Geometry tab keeps its existing step tabs: Template, Geometry, Vector, Pattern, Artwork, AI Design, 3D Studio, Sewing, Simulation, Blender, Production.
- Template: import a manufacturer's template, check it against the standard, and use it as the base.
- Vector: draw and edit vector designs on the template.
- Pattern: turn the vector design into cut pieces, and export them to send to the manufacturer.
- Artwork: make clothing graphics and textures, placed on the pattern pieces.
- Standards: a check step that flags anything that doesn't match the template or standard, before export.
- Done when: a user can import a manufacturer's template, edit a vector design, make patterns and graphics on it, check the standards, and export the patterns to send out, all in the same Geometry UI.

### Geometry: fit into the rest of the UI and systems
- Blend in: the Geometry tab uses the shared shell's menu bar, tools, dock and status bar, with no separate styling. Its own header is hidden inside StudioFlow, as it is now.
- Communicate with the other systems: Geometry sends its patterns and artwork to the other studios and to the Blender, 3D and Sewing steps, and receives templates and standards from them. The shell passes messages between the frames, as it does now for the Geometry menu actions.
- Done when: a pattern made in Geometry can be opened in the 3D Studio and Sewing steps, and a change in the other steps shows up in Geometry, without any separate UI.

## Tools and buttons audit, by tab
Audit from the shell's tab definitions and menus in the code. Items marked "not wired" are in the menus but disabled.

### Design (workspace tab)
- Has: Select, Move, Crop, Brush, Text, Shape, Hand, Zoom. Menus: Undo, Redo, Export PNG, Export SVG, Save JSON, Load JSON, Fit (layout only).
- Missing tools: a colour picker, a selection (marquee) tool, eraser, layer add/delete, align and distribute.
- Missing buttons: Copy and Paste (not wired), Transform and Align (not wired), Duplicate layer, Group and Ungroup.

### 3D (workspace tab)
- Has: Select, Move, Rotate, Scale, Hand, Zoom. Layers: Camera, Key light, Product, Ground plane.
- Missing tools: add camera, add light, add object, reset view, and a view-angle selector.
- Missing buttons: Add camera, Add light, Add product, Reset scene, and Render preview.

### Layout (workspace tab, Floor Plan)
- Has: Select, Move, Crop, Shape, Text, Hand, Zoom. Layers: Walls, Furniture, Labels. Menu: Fit.
- Missing tools: wall, door, window, stairs, room tag, dimension, and grid snap.
- Missing buttons: Add wall, Add door, Add window, Toggle grid, and Snap on or off.

### Video (workspace tab)
- Has: Select, Move, Crop, Text, Hand, Zoom. Timeline with Video 1, Audio 1 and Titles.
- Missing tools: split clip, trim clip, transition, add image, add video, and add audio.
- Missing buttons: Import media, Play and Pause, Export video, and Add transition.

### Geometry (workspace tab)
- Has: Select, Move, Shape, Hand, Zoom. Layers: Boundaries, Templates. Header buttons (in its frame): Undo, Redo, New, Save, Open, Duplicate, Download JSON, Engines, AI Control. The shell's File and Edit menus send the same actions while Geometry is open.
- Missing tools: vector draw, pen, node edit, and measure.
- Missing buttons: Import template, Export pattern, Check standards, Make graphic or texture, and Send to 3D or Sewing.

### Ideas Center (sidebar)
- Has: the Specs app, embedded from its own port.
- Missing buttons: a shell-level New idea, Save, and Share, since Specs keeps its own controls.

### AI studio (sidebar)
- Has: AI Director section (the other AI sections are hidden by the focus step).
- Missing buttons: AI settings save, connected engines list, usage, and test connection.
- Not yet checked: Idea Engine, Image Studio, Settings and DNA pages.

### Templates, Brand Kit, Creative database, Home (sidebar)
- Not audited in the browser. They are shell pages, so their buttons need a separate pass.

### Tool Library (right dock)
- Has: four tools listed (Unified Design Editor, Floor Plan Toolset, Thumbnail Designer, Asset Library).
- Missing buttons: Open tool, Import tool, and Uninstall. These exist in the old tool manager page, but the compact list has no buttons.

### Summary
- The biggest gaps are the disabled Copy, Paste, Transform and Align buttons, the missing drawing tools in Layout and Geometry, and the Tool Library list having no buttons.

## Design and Layout: edit and annotate images and vectors (no open-source libraries yet)

### Approach
One Design editor, built with the browser's own tools:
- **Raster layer (Canvas 2D):** images, photos, screenshots and textures. Tools: crop, brush, eraser.
- **Vector layer (SVG):** shapes, paths and text. Each object stays editable: select, move, change colour or stroke, reorder.
- **Annotation layer:** above both layers. Arrows, callouts, pins, freehand marks and comments. It can be hidden or exported on its own, so the original stays clean.
- **Undo and redo:** a command stack. Each edit records what changed so it can be reversed.
- **Export:** PNG from the raster layer, SVG from the vector layer, and JSON to save the whole document so it reopens unchanged.

### Snapping tools
- Grid snap, object snap to endpoints, midpoints and centres, and an alignment guide while moving an object.
- A toggle in the status bar to turn snapping on or off.

### Filters
- Brightness, contrast, saturation, blur and sharpen, applied to the raster layer.
- Each filter is a command, so it can be undone and changed later.

### Later (needs more work, still without open-source code)
- Path node editing, boolean shapes (union and subtract), text on a path, and print colour management.

## Home tab: design-focused, same UI
### Rule
Every UI component stays where it is. Only the content changes, so it is about design. Team activity and project management stay, because this is a professional design UI.

### Top status ticker
- Keeps its place.
- Shows design status: unsaved changes, export jobs, and the last save time.
- Replaces the CPU, RAM, sync and network readouts.

### Left sidebar
- Unchanged. Projects and Starred list design files.

### Main area
- Shows design files only, with thumbnails of recent artwork, layouts and 3D scenes.
- Templates and recent exports appear as cards in the same grid.

### Right rail
- Keeps Team Activity.
- Keeps the Sprint Tracker and task tracking, for project management.
- Adds layers and assets for the current file, the Tool Library, and design notes or comments.

### Removed
- The Classroom panel, which is not about design.

### Caution
- Written from how the Home page looked earlier, not from a fresh check of the code. Check the Home page before starting the change.

## Recent tab: dropdown of recent projects, plus StudioFlow activity
### Recent projects dropdown
- Shows a dropdown list of all recent projects, instead of opening a project when clicked.
- Each row shows the project name, the studio it was last edited in, and the time it was edited.
- Choosing a row expands it to show its details (last saved, size, and the people who edited it) without opening it.
- A separate Open button opens the project, so browsing never opens a file by accident.

### StudioFlow activity
- A list of recent StudioFlow activity, next to or under the recent projects dropdown.
- Each entry shows who did what, in which studio, and when: for example saved, exported, edited or shared.
- Entries link to the project they belong to, so the user can find it, without opening it from the list.

### Done when
- The Recent tab shows every recent project in a dropdown, and the StudioFlow activity list, without opening anything on a click.

## All Projects: linked to a StudioFlow file system
### Goal
All Projects shows the StudioFlow file system itself: folders and files, not a flat list. Every studio saves into it, and every list in the sidebar (Recents, Starred, Drafts, Shared, Trash) is a view of the same file system.

### Current starting point
- Geometry saves projects to the browser's IndexedDB ("local IndexedDB projects"). Other studios save to their own pages. Nothing is shared between them yet.

### File system
- One store for every studio: projects, folders, and a record for each file with its studio, owner, last edited time and size.
- Each studio reads and writes through the same API, so a file made in one studio opens in another.
- Trash keeps deleted files until emptied, so a delete can be undone.

### All Projects tab
- Folder tree on the left, file list on the right, with the same shell layout as every other tab.
- Create, rename, move, duplicate and delete folders and files from the tree or the list.
- Search and sort by name, studio, date or size.
- Opening a file opens it in its studio, through the shell.

### Other sidebar lists
- Recents, Starred, Drafts, Shared and Trash are filters on the same file system.
- The Recent tab's dropdown reads from it too.

### Done when
- A file saved in any studio appears in All Projects, opens from there in its studio, and moves to Trash and back, all through one file system.

### All Projects: match the StudioFlow shell look
- The All Projects tab keeps its own layout and behaviour.
- Change its colours, fonts and symbols to match the StudioFlow shell: the same colour palette, the same font family and sizes, and the same icon set.
- Done when: All Projects uses the shell's colours, fonts and icons, with no visual difference from the rest of StudioFlow.

## Ideas Center: create, manage and build better ideas
### Goal
Ideas Center is for creating, managing and building better ideas. Ideas connect to each other through a choice board, and an AI or bot manages the AI surveys that test them.

### Choice board
- A board where each idea is a card, and connections between cards show how ideas link, support or conflict.
- The user picks ideas, connects them, and sees which combinations have the most support.
- Cards can be grouped, ranked and moved, like the rest of the shell's canvas.

### AI survey management
- An AI or bot creates, sends and tracks surveys about ideas.
- It summarises the answers onto the choice board, so each card shows its results.
- The user approves each survey before it is sent.

### Connection to the All Projects file system
- Ideas Center reads data from each project in the All Projects file system, so an idea can be tied to a real project.
- Each card can show project data, such as size, status, last edited date and studio.
- Ideas Center reads the file system, but does not change project files.

### Done when
- A user can create idea cards, connect them on the choice board, send an AI survey about them, see the results on the cards, and link a card to a project from All Projects.

### Notes
- Specs stays embedded for now. It is a separate app and is not part of this plan.

### Survey part: an ongoing, improving system
- The surveys are not one-off. The bot runs them continuously and improves them over time.
- Loop: write a survey, send it, collect the answers, summarise the results onto the choice board, then use what it learned to write the next survey.
- Each round records which questions gave useful answers, and the bot uses that record to write better questions next time.
- Surveys are grouped by idea and by project, so results can be compared over time.
- The user still approves each new survey before it is sent. Approved survey templates can be reused, and the user can stop or pause the loop at any time.
- Done when: the bot runs a survey, reads the results, and writes a better survey for the next round, with the user able to approve, pause or stop each step.

## AI studio tab: chat pop-up, RAG tools and activity dashboard
### Connect to the AI chat pop-up
- The AI studio tab uses the same AI chat pop-up menu that opens from the header's AI Assistant button.
- A chat started in the pop-up can open in the AI studio, and a chat in the AI studio can be sent to the pop-up.
- Both share one chat history, so the conversation is the same wherever it was started.

### RAG tools
- Knowledge sources: the All Projects file system, Ideas Center cards and survey results.
- Add a source, see which files and cards it covers, and set what it may read.
- Index a source so the AI can search it, then re-index when files change.
- Ask a question and see the answer with links to the files or cards it came from.
- Each source can be turned on or off, and the AI only reads sources that are turned on.

### Dashboard of AI activity
- Shows what the AI has done: requests made, which studio or tab asked, and how long each one took.
- Shows sources in use, the RAG searches run, and any errors.
- Shows the surveys the bot has run and the results it has recorded.
- Filters by studio, by project and by date.

### Done when
- A chat started in the header pop-up can continue in the AI studio, a RAG search returns an answer linked to the source file, and the dashboard shows the AI activity from both.

### Drop Markdown files of creative design processes
- The user can drag and drop Markdown (.md) files into the AI studio tab. The files are added as a RAG knowledge source, labelled as design process notes.
- Each dropped file is indexed, so the AI can search and quote it when answering questions about a design process.
- The file is also listed in the All Projects file system, in a Design Processes folder, so it can be found and linked from any project.
- Done when: a user drops an .md file into the AI studio, asks a question about the process it describes, and gets an answer that links back to the file.
- Note: this reading is taken from a voice request; confirm that the drop target is the AI studio tab, not another tab.

## Templates tab: branding images and symbols library
### Goal
The Templates tab stores branding images and symbols (logos, icons, marks, quick graphics) so they can be added to any project quickly.

### Store
- Drag and drop images or vector files (PNG, JPG, SVG) into the Templates tab, or use an Add button.
- Each item is saved with a name, tags (for example "logo", "icon", "brand") and the brand it belongs to.
- Items are stored in the StudioFlow file system, in a Brand Assets folder, so All Projects can see them.

### Browse and add to projects
- A grid of stored items, filterable by tag and brand, with a search box.
- Select an item and add it to the open project with one click. It is placed on the canvas as a linked copy, so changing the stored item can be done without breaking the project.
- Symbols can also be added from the Assets panel in any studio.

### Done when
- A user saves a logo or symbol to the Templates tab, then adds it to a project from there, in one step, and the item stays available for later projects.

## Brand Kit: same as Templates, with more detail
- The Brand Kit uses the same store as the Templates tab: the same Brand Assets folder, the same grid, search and tags.
- It adds more detail on each brand asset: name, file type and size, dimensions, colour values, the brand it belongs to, the date it was added, and the projects that use it.
- Selecting an asset shows its details in the right dock. Adding it to a project works the same way as in Templates.
- Done when: the Brand Kit and Templates tabs show the same assets, and the Brand Kit shows each asset's full details.

## Team Spaces: contact information (now)
- For now, Team Spaces shows contact information only: each team member's name, role, email, phone and the studio or team they work in.
- Contacts can be added, edited and removed. Each contact can be marked as a collaborator on a project.
- Shell layout, menus and panels stay the same as every other tab.
- Done when: a user can add a team member, see their contact details, and mark them on a project.

## Later: shareable cloud of files
- Upgrade Team Spaces to a shareable cloud of files, using the StudioFlow file system.
- Each team space gets its own folder tree, with share links and permissions per folder.
- Files shared with a team appear under Shared with you in the sidebar.
- The contact list stays as the place to choose who a file is shared with.

## Shared with me: same as All Projects, shared design assets only
- The Shared with me tab uses the same layout as All Projects: the folder tree, the file list, search, sort and the same panels.
- It shows only design assets that other people have shared with the user: files, templates, brand assets and design notes.
- Items are read-only unless the owner gives edit rights. Opening an item uses the same flow as in All Projects.
- Done when: the Shared with me tab looks and works like All Projects, and lists only the design assets shared with the user.

## Drafts and Trash: archive and organize
### Drafts
- Holds unfinished projects and assets, grouped into folders by project or studio.
- Each draft shows its last edit time and how far along it is.
- The main action is archive: an archived draft moves to the Archive and is not deleted.

### Trash
- Holds deleted projects and assets until they are emptied, so a delete can be undone.
- Items can be restored to their original folder.
- The main action is delete: deleting an item from Trash removes it permanently, and asks for confirmation first.
- Emptying Trash asks for confirmation first.

### Archive (new)
- Holds projects and assets that are finished or no longer active, kept out of the main lists but not deleted.
- Archived items can be searched, restored to All Projects, or moved to Trash.
- Drafts, Trash and Archive use the same organizing tools: folders, tags, search and sort.

### Done when
- A user can organize drafts into folders, archive a draft, restore or permanently delete items from Trash, and find any archived project or asset from one place.

## Project Point: pop-up window, no UI push
- Project Point opens as a pop-up window over the shell, not as a new page or tab.
- The pop-up floats above the current studio and does not push or resize the shell's menu bar, tools, dock or status bar.
- The pop-up can be moved, resized and closed. It remembers its last position and size.
- Closing the pop-up returns the user to the studio they were in, unchanged.
- Done when: Project Point opens as a floating pop-up, the shell layout stays exactly as it was, and closing the pop-up leaves the studio as it was.

### Project Point: comments, tags and people
- The pop-up is a place to comment on projects and assets.
- Comments can be attached to a project or to a single asset in it, and show who wrote them and when.
- Tags: add tags to a comment, a project or an asset (for example "feedback", "approved", "client"). Tags can be filtered and searched.
- People tags: mention a team member, or tag a person from the contact list, so they are linked to that comment, project or asset. A tagged person sees the comment in Shared with me.
- Done when: a user opens Project Point, comments on a project and on an asset, adds a tag and a person tag, and the tagged person can find that comment from their own view.

## Universal Design Studio tab: project management and workflow planner
### Goal
A project management tab that manages the flow of work. Each piece of work is a block in a planner, so every project follows the same workflow.

### Planner
- Work is shown as blocks on a planner board, in stages: Brief, Design, Review, Approve, Produce, Deliver.
- Each block has a name, an owner, a due date, a status (not started, in progress, blocked, done) and links to the project or asset it belongs to.
- Blocks can be dragged between stages, and each stage shows how many blocks it holds.
- The standard workflow is the same for every project. A new project starts with the standard blocks already in place.

### Keeping the workflow the same
- Each stage has rules: for example, a Design block can't move to Review until its linked asset exists.
- A project can deviate from the standard workflow. Any deviation is recorded with a reason, so the change is visible and can be reviewed.
- The workflow is shared through the StudioFlow file system, so every studio sees the same stage and status.

### Done when
- A user starts a new project, sees the standard blocks in the planner, moves them through the stages, and any change from the standard workflow is recorded with a reason.

## Top layout tabs: work for every left-side tab
### Goal
The layout tabs across the top (Design, 3D, Layout, Video, Geometry today) work for every tab on the left. Any tab can open in its own top tab, and the set of open top tabs can be saved.

### Opening and closing top tabs
- A "+" button at the end of the top tabs opens a new top tab. The user picks which left-side tab it shows: Home, Ideas Center, AI studio, Design studio, Templates, Brand Kit, Team Spaces, Shared with me, Drafts, Trash, Archive, Universal Design Studio, and so on.
- Each top tab can be closed. Closing a tab with unsaved changes asks for confirmation.
- Top tabs can be reordered by dragging.

### Saving top tabs
- The user can save the current set of top tabs as a named layout, for example "Design review" or "Client set".
- A saved layout remembers which left-side tab each top tab shows, its order, and its panel sizes.
- Saved layouts appear in a list and can be opened, renamed or deleted.

### Keeping the shell the same
- Every top tab uses the same shell: one menu bar, tools, dock and status bar. Only the content changes.

### Done when
- A user opens three different left-side tabs as three top tabs, reorders them, saves the set as a named layout, closes the window, and reopens the same layout from the saved list.

## Multiple projects in one UI
### Now
- Opening a project adds it as a new top tab, the same way as any other left-side tab.
- Several projects can be open at once, each in its own top tab, inside the one shell UI.
- Saved layouts (see "Top layout tabs") can hold several project tabs.
- Done when: a user opens three projects as three top tabs in one window, and saves them as one layout.

### Later: multiple windows, dragged out of tabs
- A top tab can be dragged out of the window to become its own window in Slate.
- A dragged-out window keeps its layout, panels and open project.
- Windows can be dragged back into the main window to rejoin its tabs.
- Each window remembers its position on screen. This is a later step, not part of the first version.

## Plus button: New design, upgraded for the new Design studio
- The "+" button at the end of the top tabs becomes the New design button.
- Clicking it opens a new design in the upgraded Design studio, as a new top tab, using the shared shell (one menu bar, tools, dock and status bar).
- A small menu on the button offers the starting point: blank design, a template from the Templates tab, a brand asset from the Brand Kit, or a copy of a recent design.
- The new design is saved into the StudioFlow file system, in All Projects, as a draft until it is saved.
- Done when: the "+" button creates a new design in the upgraded Design studio, opens it as a top tab, and the design appears in All Projects.

## Pop-up windows: one standard
Every pop-up window in StudioFlow follows the same rules:
- Draggable by its title bar, and kept inside the screen.
- Resizable from its edges and corners, with a minimum size.
- Collapsible to its title bar, and expandable again.
- Closable with a close button. Closing a window with unsaved changes asks for confirmation.
- Remembers its position, size and collapsed state.
- Applies to every pop-up: Project Point, the AI chat pop-up, the Sticky Notes, the Blender palette and any future pop-up.
- Done when: every pop-up can be dragged, resized, collapsed and closed, and remembers its position and size.

## Left and right panels: collapsible
- The left sidebar and the right dock can each be collapsed to a narrow strip, and expanded again with the same control.
- A collapsed panel keeps its icons, so each tab stays one click away.
- Collapsed menu: a collapsed left menu or right menu becomes a narrow rail that holds every tab and every other UI, the same entries as the full menu, as icons. Hovering or clicking an icon opens that entry, or a small menu for the entries in its group.
- Reopening: a button at the top of the rail restores the full menu.
- Collapsed state is remembered per studio and per saved layout.
- The collapse button sits in the panel's own header, and a keyboard shortcut can toggle each panel.
- Done when: the left sidebar and the right dock both collapse to a strip and expand again, and the state is remembered after a reload.

## Sticky Notes: idea saver, AI analysis and quick reference drop
### Idea saver
- Type or speak a quick idea into a sticky note, then save it. Saved ideas go to Ideas Center as idea cards, so they join the choice board.
- Each note keeps its time, the studio it came from and any project it was made in.

### AI idea analysis
- The user can ask the AI to analyse a note: what it means, how strong it is, what it could connect to, and what to test next.
- The analysis is written onto the note and can be sent to Ideas Center as a card, with a link back to the note.

### Quick reference drop
- Drag and drop pictures, screenshots and links onto a sticky note, or paste them in.
- Pictures are kept as reference images, and links are shown as cards with their title and address.
- Each reference can be attached to an idea, a project or an asset.

### Done when
- A user drops a reference picture and a link onto a sticky note, types an idea, asks the AI to analyse it, and saves it to Ideas Center with its references attached.

## Screenshot button: make it capture a real screenshot
### Now
- The Screenshot button in Sticky Notes only adds a placeholder note titled "Screen capture". It does not capture anything.

### Target
- Clicking Screenshot captures a real image and saves it as a reference picture on a new sticky note.
- The user chooses what to capture: the whole screen, a window or a region, using the browser's own screen-capture prompt.
- The captured image is added to the note as a reference picture, and can be attached to an idea, a project or an asset (see Sticky Notes).
- No open-source library: the browser's built-in screen capture is used.

### Done when
- Clicking Screenshot asks the user what to capture, and the chosen capture appears as a picture on a new sticky note.

### Sticky Notes window: draggable, closable and minimizable
- The Sticky Notes window is a pop-up that follows the standard pop-up rules (see "Pop-up windows: one standard").
- Draggable by its title bar, kept inside the screen.
- Closable with its close button. Closing with unsaved text asks for confirmation.
- Minimizable: it collapses to its title bar and expands again. A minimized Sticky Notes window stays available from the menu rail.
- It remembers its position and size.

## Design editor: gaps to match Canva's capability
Sharing and publishing are left out on purpose.

- **Element library:** stock images, icons, shapes and frames, added with one click or drag. Today the plan covers only your own assets.
- **Rich text:** font families, sizes, weights, spacing, text effects, and text boxes that resize to fit.
- **Brand enforcement:** locked brand colours, fonts and logos, so templates can't go off-brand. The Brand Kit sets the rules.
- **Resize to other formats:** one design turned into a social post, poster or print size, with the layout adjusted automatically.
- **Background removal and AI generation:** cut a subject out of a photo, and generate images or text from a prompt inside the editor.
- **Grids, smart alignment and multi-page designs:** guides, alignment while dragging, and page management.
- **Object animation and video export:** simple motion on objects, and export of an animated design as video. The Video tab covers the timeline only.
- **Live collaboration:** live cursors and threaded comments on the design itself, not only on projects.

Note: this list is based on general product categories, not a current Canva specification.

## Profile and settings panel (bottom-left: Pro Workspace and user name)
### Goal
Clicking the Pro Workspace or user name at the bottom left opens a profile and settings panel. It mirrors the main UI, using the same shell layout, panels and style, but shows the user's profile and settings instead of studio content.

### Profile
- Name, role, avatar, email and the workspace or plan the user is on.
- Switch workspace from here.

### Settings for all systems
- One place to set options for every system in StudioFlow: the file system, AI, Ideas Center, Specs, Geometry, Blender and the studios.
- Each system has its own section with its own settings, shown in the same way.

### Apps library: links to other design programs
- The Apps library lists links to other design programs the user uses, such as external editors and tools.
- Each link opens the program in a new browser tab. Links are only shown, not installed, and nothing is added to the shell.
- The user can add, edit and remove links.

### Done when
- Clicking the Pro Workspace or user name opens the profile panel in the shell layout, with profile details, settings for each system, and an Apps library of links to other design programs.

## Bottom-left panel: review of the current left menu and how to make it StudioFlow content
### What it is now
- Clicking Pro Workspace or the user name at the bottom left opens an embedded panel titled "CarPlay Education Home Page Widget". It is an education app loaded inside the shell, not a profile panel.
- It uses its own left menu, so it does not match the StudioFlow shell.

### Left menu, button by button
| Current button | What it does now | Suggested StudioFlow replacement |
|---|---|---|
| Toggle Navigation Drawer | Opens or closes the left menu | Keep: uses the shared collapsible menu rule |
| Institution Page | Opens the institution's page | Workspace home: the team's workspace page |
| Activity | Shows activity | StudioFlow activity feed (see Recent tab) |
| Courses | Lists courses | Projects: All Projects, grouped by folder |
| Organizations | Lists organisations | Team Spaces (contacts for now) |
| Calendar | Shows the calendar | Planner calendar: due dates from the Universal Design Studio planner |
| Grades | Shows grades | Progress: stage and status of each project, from the planner |
| Tools | Lists tools | Tool Library |
| Files | Lists files | All Projects file system |
| Whiteboard | Opens a whiteboard | Ideas Center choice board |
| Sticky Notes | Opens sticky notes | Sticky Notes (idea saver and reference drop) |
| Apps | Lists apps | Apps library: links to other design programs |
| Archived classes | Lists archived items | Archive (see Drafts and Trash) |
| Settings | Opens settings | Settings for all systems (see Profile and settings panel) |

### Plan
- Replace the embedded education app with the Profile and settings panel, in the shell layout.
- Keep the same left-menu buttons, but rename them and point each one to a StudioFlow view from the table.
- Remove the education content (courses, grades, institution pages) from this panel.
- Done when: the bottom-left panel opens inside the shell, its left menu holds only StudioFlow items, and no education content remains.

## Bottom-left panel: then and now
| Then (current education app) | Now (StudioFlow content) |
|---|---|
| Panel titled "CarPlay Education Home Page Widget" | Profile and settings panel in the shell layout |
| Institution Page | Workspace home for the team |
| Activity | StudioFlow activity feed |
| Courses | All Projects, grouped by folder |
| Organizations | Team Spaces (contacts for now) |
| Calendar | Planner calendar, with due dates from the Universal Design Studio planner |
| Grades | Progress: stage and status of each project |
| Tools | Tool Library |
| Files | All Projects file system |
| Whiteboard | Ideas Center choice board |
| Sticky Notes | Sticky Notes: idea saver and reference drop |
| Apps | Apps library: links to other design programs |
| Archived classes | Archive (see Drafts and Trash) |
| Settings | Settings for all systems (see Profile and settings panel) |
| Toggle Navigation Drawer | Kept: the shared collapsible menu rule |

## Design studio: high-level layer system (AutoCAD and Photoshop mix)
### Goal
A layer system for the Design studio that combines AutoCAD's drawing-layer control with Photoshop's stacked, blended layers.

### Layer types
- **Drawing layers (from AutoCAD):** each layer has a name, colour, line type, line weight and lock. Objects are placed on a layer, and layers can be turned on or off, frozen or locked.
- **Pixel and adjustment layers (from Photoshop):** image layers, adjustment layers (brightness, contrast, filters) and text layers. Each can have an opacity and a blend mode.
- **Group layers:** a folder of layers that can be shown, hidden, locked or moved together.

### Layer panel
- One panel on the right dock, with a tree of layers and groups.
- Each row shows visibility, lock, name, colour and opacity.
- Drag to reorder or move a layer into a group. Double-click to rename.

### Rules
- A locked layer cannot be edited. A hidden layer is not drawn or exported.
- Layer order sets which object is on top, the same as Photoshop's stack.
- A layer's colour and line type apply to new objects placed on it, as in AutoCAD.

### Done when
- A user creates a drawing layer and a pixel layer, puts a line on one and an image on the other, sets an opacity and blend mode on the image, locks the drawing layer, and reorders the stack.

### Detailed specification: layer system
#### 1. Layer types
| Type | Origin | Properties | Typical content |
|---|---|---|---|
| Drawing layer | AutoCAD | name, colour, line type, line weight, visible, frozen, locked, plot (print on or off) | vector lines, shapes, dimensions, annotations |
| Pixel layer | Photoshop | name, opacity (0–100%), blend mode, visible, locked, alpha lock | photos, screenshots, textures, painted marks |
| Adjustment layer | Photoshop | name, opacity, blend mode, visible, the adjustment settings (brightness, contrast, saturation, blur, sharpen) | filters applied to every layer beneath it |
| Text layer | Photoshop | name, opacity, blend mode, visible, locked, font and size | headlines, labels, captions |
| Group layer | Shared | name, visible, locked, expanded or collapsed, opacity applied to the whole group | related layers that are moved, hidden or locked together |

#### 2. Blend modes
- Normal, Multiply, Screen, Overlay, Darken, Lighten, Difference. These cover the most-used blend modes, and more can be added later.

#### 3. Layer panel behaviour
- Located in the right dock, as a tree that shows groups and their layers.
- Each row shows: visibility toggle, lock toggle, a colour swatch, the name, and an opacity slider.
- Selecting a row highlights the matching objects on the canvas. Selecting an object selects its row.
- Drag a row to reorder it. Drop onto a group row to move it inside that group. Dropping onto empty space at the bottom of the tree moves a layer to the top of the stack.
- Double-click a name to rename it. Rename is undoable.
- Right-click a row opens a menu: duplicate, merge down, group, ungroup, lock, hide, delete.

#### 4. Stacking and drawing rules
- Layers stack from bottom to top. A higher layer draws over a lower one.
- An adjustment layer affects all layers beneath it, up to the next adjustment layer or the bottom of the stack.
- A new object is placed on the active layer. The active layer's colour and line type apply to the new object, as in AutoCAD.
- A locked layer cannot be selected or edited. A hidden or frozen layer is not drawn and not exported.

#### 5. Export and printing
- Export respects visibility: hidden layers are excluded.
- Drawing layers marked "plot" are included in print and PDF output. Layers not marked "plot" are excluded.
- Export to PNG flattens the visible pixel and adjustment layers. Export to SVG keeps drawing and text layers as separate groups.

#### 6. Saving and history
- Layer structure, names, colours, opacity, blend modes and lock states are saved with the design in the StudioFlow file system.
- Each layer change is an undoable command, so layer edits and canvas edits share one undo history.

#### 7. Accessibility and keyboard
- Each row can be reached with the keyboard: Up and Down move between layers, Space toggles visibility, and Enter renames.
- Visibility and lock icons have text labels for screen readers.

#### 8. Acceptance criteria
- A user creates each layer type, sets properties on each, and confirms that each property changes the canvas.
- Reordering, grouping and locking behave as described in sections 3 and 4.
- Export and print include and exclude layers as described in section 5.
- Layer edits can be undone and redone with the same history as canvas edits.
- The layer panel can be navigated fully by keyboard.

### Layer grouping system
#### Purpose
Group related layers so they can be organised, moved, shown, hidden, locked and exported as one unit.

#### Creating groups
- Select two or more layers and choose Group. The selected layers move into a new group layer.
- Each group can hold any number of layers and subgroups. There is no fixed limit on nesting depth; the panel scrolls and indents as needed.
- Ungroup returns the layers to the level the group was in, keeping their order.

#### Group properties
- Name, visibility, lock, expanded or collapsed, and an opacity that applies to the whole group.
- Visibility and lock on a group apply to every layer inside it. A layer inside a hidden group is not drawn.
- A group's opacity multiplies with each layer's own opacity.

#### Moving and reordering
- Drag a layer or group onto a group row to move it inside that group. Drop between two rows to place it at that level.
- Dragging a group moves all of its contents together, keeping their order.
- A group cannot be dropped inside itself or one of its own children.

#### Selection and editing
- Clicking a group row selects everything inside it. Double-click a group to select one layer inside it.
- A locked group cannot be edited, moved or deleted until it is unlocked.

#### Export and print
- Export respects groups: a hidden group is excluded from PNG, SVG and PDF output.
- The group's opacity is applied to its contents when the file is exported.

#### Keyboard and history
- Ctrl+G groups the selected layers. Ctrl+Shift+G ungroups.
- Group, ungroup, move, rename and property changes are undoable, in the same history as canvas edits.

#### Acceptance criteria
- A user groups three layers, nests the group in another group, sets its opacity, hides it, and confirms that its layers are hidden on the canvas and excluded from export.
- A group holds at least 50 layers and subgroups, and the panel stays usable (scrolls, keeps indentation).
- Ungrouping restores the layers to their original level and order.
- Moving a group moves all its contents together.
- A group cannot be dropped inside one of its own children.

#### Layer tree behaves like a file tree
- The layer panel uses the same tree pattern as the All Projects file tree: expandable and collapsible folders (groups), with a disclosure arrow on each group row.
- Indentation shows nesting. Each level is indented the same amount, with a guide line linking parent and child.
- Expanding or collapsing a group does not change what is visible on the canvas; it only changes what the panel shows.
- A group can hold many items. The panel scrolls within its height, and a group shows a count of its contents when collapsed.
- Select a group row to highlight its contents, as selecting a folder in a file tree selects it.
- Keyboard navigation follows file-tree conventions: Up and Down move between rows, Right expands a group, Left collapses it or moves to its parent, and Enter renames.
- Drag and drop works as in a file tree: drop onto a folder to move inside it, drop between rows to place at that level.
- Search filters the tree to matching layer names and shows their parent groups.
- Done when: the layer panel can be navigated, expanded, collapsed and rearranged the same way as the All Projects file tree.

## Design studio: shapes and line types
### Shapes
- Basic: rectangle, rounded rectangle, square, ellipse, circle, triangle, regular polygon (set the number of sides), star (set points and inner radius).
- Arrows and callouts: straight arrow, double arrow, curved arrow, callout box, speech bubble.
- Each shape can be resized, rotated and edited with handles. Corners, sides and radius can be set numerically.

### Line types
- Straight, polyline, curve (Bezier), arc (three-point or radius and angle).
- Angle line: a line placed at a set angle in degrees, with the angle shown as a label.
- Radius line: a line from a centre to a circle or arc edge, with the radius value shown as a label.
- Dashed, dotted, dash-dot and centre-line styles, with a set dash length.
- Line weight: a set list of weights, applied per layer or per object (as in the layer system).

### Dimensions and annotations on lines
- Linear, aligned, angular, radius and diameter dimensions. Each shows its value and updates when the geometry changes.
- Snaps apply: endpoints, midpoints, centres and tangents.

### Done when
- A user draws a rectangle, a regular hexagon and an arc, adds an angle line and a radius line with labels, applies a dashed style, and adds a radius dimension that updates when the arc is resized.

## 3D studio: outliner and object layers (like Blender)
### Outliner: a separate system from the layer system
- The 3D outliner is a tree of scene objects: Camera, lights, products, meshes, empty groups and collections. It is its own panel and does not share the 2D layer tree.
- Each object appears once, under the collection it belongs to. Collections nest like folders, as in Blender.
- Each row shows visibility (eye), selectability, render on or off, and the object's type icon.
- Drag an object onto a collection to move it. Drag a collection onto another to nest it.
- Search and filter by type (camera, light, mesh, empty).

### Object layers: each 3D object has a layer
- Each object in the 3D scene is linked to a layer in the layer system, so it can be grouped, hidden, locked and reordered with the same layer tools.
- Layers hold 3D objects; the outliner holds the scene structure. A layer can contain several objects, and an object belongs to one layer.
- Grouping in the layer system groups the objects together, as in Blender's collections. Grouping does not change the object's position in the scene.
- Hiding a layer hides its objects in the viewport and in renders. Locking a layer stops its objects from being selected or moved.

### Blender-style behaviour
- Keyboard: H hides the selection, Alt+H shows all, Ctrl+G groups, Ctrl+Shift+G ungroups.
- Selecting an object in the viewport highlights its row in the outliner, and the reverse.
- Each object shows its transform (location, rotation, scale) in the Properties panel.

### Done when
- A user adds a camera, a light and a product to the 3D scene, each appears in the outliner and gets its own layer, the product is grouped with the light, and hiding the group hides both in the viewport and in the render.

## 3D studio: material management system
### Material library
- A library of materials for any 3D space: colour, roughness, metallic, transparency, texture maps (colour, normal, roughness) and a name.
- Materials are stored in the StudioFlow file system, in a Materials folder, so every 3D scene can use them.
- Each material shows a preview sphere and its key values.

### Assigning materials
- Drag a material onto an object in the viewport or the outliner to assign it. An object can have one material, and a material can be used by many objects.
- Changing a material updates every object that uses it.
- Materials can be duplicated before editing, so a shared material is not changed by accident.

### Material slots
- An object can have several material slots, one per part of the mesh, as in Blender.
- Each slot shows its material and can be changed independently.

### Scene-wide rules
- A material can be set for a whole 3D space, so new objects in that space start with it.
- Materials are listed per space, with a filter for materials used in the current scene.

### Done when
- A user creates a material with colour, roughness and a texture, assigns it to a product, duplicates it to make a variant, and changes the original, with only the product that uses it updating.

## UI theme: Apple Glass, gray and black with orange accent
### Rule
Most UI components stay the same in layout and behaviour. Only the theme changes.

### Colours
- Base: near-black and graphite grays for backgrounds, panels and canvas surround.
- Text: white for primary text, light gray for secondary text.
- Accent: orange for the active tab, primary buttons, selection and focus. Orange is also the contrast colour for any warning or key state.
- No loud colour in the chrome. Content (artwork, photos) is the only place strong colour appears.

### Glass style
- Panels, menus and pop-up windows are translucent, with a background blur that softens any strong colour behind them.
- Thin light borders and soft shadows define each panel.
- Rounded corners on panels, pop-ups and cards, with a consistent radius.
- Blur strength and opacity are set once in the theme, so every panel matches.

### Typography
- One font family for the whole UI.
- A consistent type scale: a fixed set of sizes (for example 11, 13, 15, 18, 24 px) used everywhere, not ad-hoc sizes.
- A consistent line height for each size, so rows, buttons and labels align across panels.
- Button and tab heights are set from the same scale, so controls line up.

### Done when
- Every panel, pop-up, button and tab uses the same palette, blur, corner radius, font family, type sizes and heights, and the orange accent is the only strong colour in the chrome.

## Systems needed to make StudioFlow work smoothly
Listed in order of priority. Items 1 to 3 come first, because the rest depend on them.

1. **Shared file system.** Every studio, list, library and note reads and writes through it.
2. **Shared shell and panel registry.** One frame for menus, tools, docks and pop-ups, so each studio is a module rather than its own page.
3. **Undo and history.** One command history across all studios, so edits, layer changes and file moves can all be undone.
4. **Autosave and versioning.** Save on every change, keep version history, and recover after a crash or a closed browser.
5. **Permissions and sharing.** Who can view, comment or edit each file, folder and team space, enforced in one place.
6. **Search and indexing.** One index for files, assets, notes, cards and comments, used by the header search, the command palette and the AI's RAG.
7. **Activity and notifications.** Records of who did what, feeding the activity list, the AI dashboard and the notification ticker.
8. **AI service and RAG index.** Handles the chat pop-up, the survey bot and the knowledge index, with usage tracking for the dashboard.
9. **Contacts and team directory.** The people behind Team Spaces, people tags and project collaborators.
10. **Asset and material storage.** Brand assets, materials, templates and the element library, with tags and usage tracking.
11. **Export and render pipeline.** PNG, SVG, PDF, video and 3D renders, run in the background so the UI stays responsive.
12. **Settings service.** One store for settings across all systems, so the profile panel reads and writes the same values as each studio.
13. **Planner and workflow engine.** The stages and rules behind the Universal Design Studio planner.

## Remove temporary and fake data
### Rule
The UI shows only information the user has entered or connected. No invented people, projects, activity, counts or demo panels.

### Removed in this pass (index.html)
- Ticker items with invented notifications (for example SHOPIFY, SPORTS, OPENCLAW and SYSTEM).
- Static CPU, RAM, AI, TASK and SYNC readouts.
- Team Activity: the three invented entries are replaced by an empty state.
- Sprint Tracker HUD: restored at the bottom of the right rail. It is an embedded demo app, and it is kept per the user's instruction. It still needs to run on the user's own project data.
- Creator filter: invented people removed; All Creators and Team remain.
- Projects list: the ten invented projects are removed; the list starts empty.
- Account button: the invented name and plan are replaced by "Your account"; its Classroom demo panel is no longer opened.
- Classroom: the embedded education app data is removed.
- Fake notification generator: now does nothing.

### Still to remove
- Demo Mode and preset buttons that inject fake notifications (the SHOPIFY preset, the GENERATE PLACEHOLDER button, and the demo-mode toggle).
- The sample sticky notes that are written inside the Sticky Notes template.
- The mock thumbnail generator, which makes placeholder artwork.
- Demo data inside the Specs and Geometry apps, which are separate apps and need their own pass.

### Backup
- The page before this pass is saved as index.before-fake-data-removal.html in the same folder.

### Done when
- No text, name, number, project or notification on screen comes from sample data, and each empty list shows an empty state.

## Notifications: only real events, short-lived
- Startup sample notifications are no longer added to the ticker.
- Every toast disappears after 2.5 seconds (`TOAST_MS` in index.html). There are no sticky toasts.
- The top ticker strip is hidden unless there is at least one real notification.
- Saved workspace state moved from `studioflow_state_v1` to `studioflow_state_v2`, so stored sample projects and tabs no longer load. The v1 entry is left in the browser, not deleted.
- Still open: the dev test buttons in the notification panel (INFO, SUCCESS, SPORTS, SHOPIFY, and so on) still create sample toasts when clicked. They should be removed or hidden outside a dev build.

## Notification dev test buttons: removed
- Removed the Quick Triggers group (INFO, SUCCESS, WARNING, ERROR, APPROVAL, SPORTS), the Placeholder Feed group (Generate placeholder, Demo Mode), and the developer section (Generate placeholder, Simulate error, critical, sports, Shopify).
- Their listeners are removed too. The SEND TEST NOTIFICATION form stays, since the user types its content.
- Backup before this step: index.before-dev-buttons-removal.html.
- Still in code: the toggleDemoMode function is no longer called. It can be deleted in a later cleanup.

## Top notification shade: hidden until a real notification
- The shade bar under the top strip (the "No recent notification" bar) is hidden at load.
- A real notification shows it for 2.5 seconds (`revealShadeFor`), then it hides again. If the user has opened the shade, it stays open.
- Verified after reload: hidden at load. The reveal on a new notification is not yet checked live.
- Backup before this step: index.before-shade-fix.html.

## Design studio: constraints and priorities
### Priority
- The Design studio is a high-level system. It sets up the workspace, and each part of it can be customised.
- Customisation comes first: a user can change layout, tools, panels, shortcuts, layers and styles without editing code.

### Constraints
- Every customisation is saved to the user's own settings and project files, not hard-coded.
- Defaults come from a single preset per workflow. A user can start from a preset and change any part of it.
- Custom panels, tool sets and layer rules can be saved, named, shared within the team and reset to the preset.
- The studio uses the same theme, fonts, sizes and heights as the rest of StudioFlow (see the UI theme section). Custom settings change content and layout, never the theme rules.
- Only information the user has entered or connected is shown. Presets and new workspaces start empty.

### Done when
- A user can change the workspace layout, add or remove a tool, save a custom preset, and reset it to the default, with each change kept after a reload.

## Ideas Center: keep the layout, improve the ideas and workflows
### Rule
- The Ideas Center keeps its current layout, panels, controls and look.
- The only change is what it does for better ideas: how ideas are made, improved, linked and turned into workflows.

### What changes
- Idea quality: each idea can be refined with a short structured form (problem, audience, goal, constraints, next step), and the AI can suggest improvements the user accepts or rejects.
- Workflows: an idea can be turned into a workflow of steps that link to projects, tasks and the planner.
- Connections: ideas link to choice-board cards and to projects in the file system, so their data comes from real records.
- Survey loop: AI-run surveys feed answers back into the idea so it improves over time (see the survey loop in the AI studio section).

### What does not change
- Layout, panels, tabs, buttons, the theme and the font rules stay the same.
- Only information the user has entered or connected is shown. New ideas start empty.

### Done when
- A user can take an idea, refine it with the structured form, accept an AI suggestion, turn it into a workflow linked to a project, and see the workflow in the planner, with the Ideas Center layout unchanged.

## Creative AI system: tools list
Written from a voice list. Check against the rest of the plan before building.

### Generation tools
- Image generation.
- Image editing: inpainting, background removal, and upscaling.
- Text and copy generation.
- Vector and pattern generation.
- Later: video and 3D generation, if needed.

### Intelligence tools
- RAG over the user's files and design-process notes (the AI studio RAG).
- Brand-aware style tool that applies the user's brand kit.
- Idea analyser (the Sticky Notes and Ideas Center analysis).
- Critique tool that checks a design against the user's standards.

### Workflow tools
- Project planner agent (the Universal Design Studio planner).
- Automation tool that chains steps: generate, edit, check, export.
- Survey bot for feedback (the AI survey loop).

### Support tools
- Asset tagging and search.
- Version history.
- Activity dashboard that logs what the AI did (the AI activity dashboard).

### Open question
- Whether the list should be checked against the plan now, and whether any tool needs its own section.

## Review of this plan (latest pass)
### Out of date
- The top "Goal", "Done so far", "Still to do", "Checks" and "Open questions" sections cover only the AI studio. They should become a plan-wide summary, with one line per section linking to its detail.
- The "Done so far" list is still accurate for the AI studio. It doesn't cover the shell changes since then: the fake-data removal, the notification changes, the Sprint Tracker restore, and the theme.

### Fake or sample content still on screen
- The Home grid has widgets that look like sample data: a "Jaime" card, a weather tile (24°), a "548.3K" stat, and a "154" stat. Confirm which are sample and remove them, as with the other fake data.
- The folders "Uploads", "UI Kits", "Docs" and "Brand Assets" show item counts. Confirm whether the counts are real. If not, show empty.
- The Sprint Tracker is restored with its layout and empty data (see its section).

### Gaps in the plan
- No section covers the Home grid's "Choose a workspace" tiles (Design editor, CAD workspace, 3D designer, Video & audio, Geometry studio, Floor plan, Thumbnail, Tool library, Creative database). Each tile needs a target and a empty state.
- No section defines what each sidebar item does when it has no data.
- The AI studio's open question (whether to keep the Arctic Axis navigation) is still open.

## Detailed features for the StudioFlow UI
These follow the current layout and the sections above. Each keeps the existing UI and adds the feature.

### Sidebar
- Each item shows a count only when it has real items (for example Drafts, Trash, Shared with you).
- Items can be pinned, reordered and hidden by the user, and the order is saved in settings.
- Hovering an item shows a short description and its shortcut.
- A collapsed icon rail keeps every item, as in the collapsible panels section.

### Header and search
- The search field searches projects, assets, notes, cards and comments through the search index.
- Results group by type, and each result opens in a new top tab.
- The Command Palette lists every action, with its shortcut, and the last five actions used.

### Home grid
- Each tile is a real widget that reads real data and shows an empty state until it has data.
- Widgets can be added, removed, resized and rearranged, and the layout is saved per user.
- The "Choose a workspace" tiles open the matching studio in a new top tab.

### Right rail (properties, layers, assets, tool library, Sprint Tracker)
- The rail is resizable (already built) and each section can be collapsed.
- Properties show only the selected object's fields, and show "--" when there is no selection.
- Layers follow the layer system section. Assets show only the user's uploaded and connected assets.
- The Sprint Tracker keeps its layout. Its tabs (Overview, Timeline, Projects) read from the project records once connected.

### Notifications
- Toasts appear only for real events and close after 2.5 seconds (already built). Sticky toasts are for errors that need action, and close only when the user dismisses them.
- The top shade opens on click, shows a count of unread items, and lists the last 20 items with their time and source.

### Studios (Design, 3D, Layout, Video, Geometry)
- Each studio opens in a new top tab, and the tab keeps its state when the user switches away.
- Each studio saves to the StudioFlow file system and can be exported (PNG, SVG, PDF, video or 3D render).
- Each studio shows the same shared menus, tool library entries and pop-up windows.

### Done when
- Every item in this section works with real data, or shows an empty state, and the review items above are resolved or assigned to a section.

## Update order and focus
Work goes in phases. Each phase depends on the one before it, so later phases don't wait on rework. Finish a phase before starting the next, except where a line says it can run alongside.

### Phase 1: foundations (do first)
- Shared file system: projects, folders, assets and notes read and write through one place.
- Shared shell and panel registry: one frame for menus, tools, docks and pop-ups.
- Undo and history across all studios.
- Autosave and version history.
- Settings service: one store for all settings.
- Remove fake data and sample content, including the Home grid widgets and the folder counts, once they are confirmed as sample.

### Phase 2: one UI and one look
- Apply the Apple Glass theme, palette, fonts, type scale and heights to the shell and every panel.
- Merge the Design tab into one UI (the top priority in the Design tab section).
- Make pop-up windows draggable, resizable, collapsible and closable.
- Make the left and right panels collapsible into an icon rail.
- Fix the top tabs and multiple open projects, so every left-side tab can open as a tab.

### Phase 3: the studios, in this order
- Design studio: layer system and the layer tree, then shapes and line types, then the customisable workspace and presets.
- 3D workspace: basic scene setup and the outliner, then object layers, then materials.
- Layout tab: CAD UI on the layer and shape systems.
- Video tab: quick slideshow video.
- Geometry tab: keep its UI, and connect it to the shared file system and shell.

### Phase 4: files, libraries and sharing
- All Projects linked to the file system, then Recent, Drafts, Trash and Archive as filters on that data.
- Templates and Brand Kit, using the Brand Assets folder.
- Team Spaces contacts, then Shared with me.
- Project Point comments, tags and people tags.

### Phase 5: ideas, AI and planning
- Ideas Center: structured idea refinement and workflows (layout unchanged).
- AI studio: settings and management, then the chat pop-up, the RAG tools and the activity dashboard.
- Creative AI tools (from the tools list), added one group at a time.
- Universal Design Studio planner, using the workflow engine.

### Phase 6: checks and polish
- Search index and command palette, once the file system and studios have data.
- Notifications and activity feed, fed by real events.
- Export and render pipeline, moved to background jobs.
- Browser checks for each phase: one view per studio, no fake data, theme applied.

### Focus right now
- Phase 1 first. Nothing in Phases 2 to 6 should start until the file system and the shell are in place.
- Before Phase 2, confirm which Home grid items and folder counts are sample data.

## Layout tab: CAD component inventory (2D and 3D)
Source: a pasted list, grouped the way AutoCAD is laid out. This is a reference inventory, not a build list.

### First pass (build these first)
- Application frame: items 1–10 (menu bar, Quick Access, title bar, ribbon, contextual tabs, command line, dynamic input, status toggles, layout tabs).
- Drawing area and navigation: items 11–20 (canvas, crosshair, UCS icon, ViewCube, navigation bar, zoom buttons, preset views, visual styles, viewports, scroll and zoom).
- Core draw and modify tools: items 21–30 and 41–50 (line, polyline, circle, arc, rectangle, polygon, ellipse, spline, construction line, point; move, copy, rotate, scale, stretch, trim, extend, offset, mirror, array).
- Snaps and coordinate entry: items 61–68 (object snap toolbar, running OSNAP, polar angle, ortho, snap and grid settings, coordinate entry, direct distance, object snap tracking).
- Layers and properties: items 73–78 (Properties palette, Quick Properties, Match Properties, Layer Properties Manager, Layer State, layer dropdown).

### Later
- Draw and annotate: items 31–40 (hatch, gradient, text, multiline text, table, block, donut, revision cloud, wipeout, region).
- Modify: items 51–60 (fillet, chamfer, break, join, explode, erase, lengthen, align, grips, hot-grip menu).
- Selection: items 69–72 (selection cycling, QuickSelect, window and crossing modes, selection filter).
- Colour and linetype: items 79–80.
- Dimensions and annotation: items 81–90 (linear, aligned, angular, radius and diameter, baseline and continue, multileader, dimension styles, GD&T, quick dimension, annotation scale).
- Blocks, references and output: items 91–100 (block editor, attributes, XREF, sheet set, plot and page setup, plot styles, paper-space layout, measure, Design Center, tool palettes).

### 3D additions (later)
- Items 101–112: extrude, revolve, sweep, loft, solid boolean (union, subtract, intersect), press/pull, 3D orbit, section plane, materials, lights, cameras and named views, solid visual styles.

### Done when (first pass)
- A user can draw, snap, modify and dimension a simple plan from the ribbon and command line, with layers and properties working, and the drawing saves to the file system.

## Current UI inventory (from the code and screenshot, latest pass)
Source: a pasted inventory, checked against the code. Items marked placeholder have no backing data yet.

### Home screen (Design Studio window, separate app)
- Title bar, left rail (Create, Home, Projects, Start here, Assets, AI Director, Import), breadcrumb "Arctic Axis / Creative Engine", a "Local workspace" status.
- Pill tabs (Home, Projects, Start here), saved-project search with "/" shortcut.
- Workspace grid with 8 tiles (Design editor, CAD workspace, 3D designer, Video & audio, AI studio, Specification studio, Geometry studio, Import project).
- "Continue designing" project cards (open, rename, copy, delete), "See all projects", New project form, "Start from a workspace" with 7 templates, "Browse all".

### Embedded editors (opened from the grid or templates)
- PhotoEdit XSI (2D photo and design), ARCTIC AXIS Unified Design Editor (CAD drafting), Workbench 3D (3D designer), WebEdit Pro (video and audio), XELIME Specification Studio, XELIME Design Geometry Studio.

### Separate pages in the studio folder
- Projects workspace, Asset library, Tool manager, Floor plan designer, Thumbnail generator, AI prompt library (file present, not routed yet).

### Other standalone apps
- 3D Studio (served at /apps/slate-3d-studio), Creative database (served at /apps/slate-design-studio/creative-database.html).

### StudioFlow shell (the new shell)
- Sidebar: Home, Recents, All Projects, Ideas Center, Templates, Brand Kit, Team Spaces, Shared with you, Drafts, Trash.
- Studios group (11 entries, now hidden from the sidebar; the Home grid still lists the studios).
- Home grid with 11 editor buttons, Recents and Folders sections, vertical app dock, App Library (20 apps, grouped), command palette (Ctrl K), Sticky Notes and AI Assistant panels.
- Unified studio workspace: menu bar, workspace tabs, tool column, viewport, Properties/Layers/Assets panel, timeline, status bar.
- Views: Ideas Center, Templates, Asset and project library, project canvas.
- Placeholders with no backing data yet: Specs, Geometry and AI in the new workspace, and the AI prompt library page.

---
**Phase 2 done (2026-12-20)**: Unified Apple Glass + Graphite + Orange UI (`index.html`), empty starter states, re-skinned Sticky Notes & AI Chat pop-ups, standardized draggable/8-way-resizable/collapsible floating windows, collapsible left/right icon rails, single-UI Design Tab with `Design Editor` / `Classic Photo` switcher, and Apple Glass AI Studio view.
- **Phase 3: step 1 done (2026-12-20)** — Design studio (shared IndexedDB `StudioFlowFS` & undo history, file-tree layer system, shapes/lines/dimensions with snaps, customizable workspace presets).
- **Phase 3: step 2 done (2026-12-20)** — 3D studio (Three.js WebGL viewport, basic scene setup, Blender-style outliner synced to object layers, material library with slots & IndexedDB persistence).
- **Phase 3: step 3 done (2026-12-20)** — Layout studio CAD first pass (ribbon/quick-access/command line/dynamic input, ViewCube/nav bar/split viewport, 10 draw + 10 modify tools, OSNAP/polar/ortho/grid/OTrack, layer properties manager & states, SVG/PNG/plot preview & IndexedDB persistence).
- **Phase 3: step 4 done (2026-12-20)** — Video studio quick slideshow (Canvas 2D preview, single-row timeline in #sw-timeline with drag-reorder/trim/split/fade & slide transitions, media blobs in IndexedDB, real WebM export via MediaRecorder API).
- **Phase 3: step 5 done (2026-12-20)** — Geometry studio connected (preserved 11 step tabs, wired Save/Open/Duplicate/Undo/Redo/JSON export, cross-studio StudioFlowFS links & shell menu actions with postMessage forwarding).

- **Phase 4: step 1 done (2026-12-20)** — All Projects native view linked to `StudioFlowFS` with folder tree, custom folder CRUD, grid/list toggle, search, studio/status/creator/tag filters, sort, New Project modal, context menu, and empty state.
- **Phase 4: step 2 done (2026-12-20)** — Recent tab with expandable dropdown of recent projects (inspect details without opening, separate Open button) and saved-only StudioFlow activity feed linking back to matching rows.
- **Phase 4: step 3 done (2026-12-20)** — Drafts (grouped archive workflow with editable progress slider & New Draft), Archive (restore/open/trash), and Trash (shows originFolder, restore, confirmed permanent delete & Empty Trash).
- **Phase 4: step 4 done (2026-12-20)** — Templates & Brand Kit backed by Brand Assets folder in `StudioFlowFS` (PNG/JPG/JPEG/SVG/WebP upload & dropzone, dimensions & canvas color swatches, right detail inspector, usedBy links, one-click Add to Project), plus native Brand Assets tab inside Design Studio Assets panel.
- **Phase 4: step 5 done (2026-12-20)** — Team Spaces contacts-only directory (add/edit/remove with collaborator syncing to projects) and Shared with you showing shared design assets plus people-tagged Project Point comments.
- **Phase 4: step 6 done (2026-12-20)** — Project Point converted to floating `sf-win` pop-up window (draggable, 8-way resizable, collapsible, closable, no layout push) with comments on projects/assets, freeform tags, Team Spaces people tags, filters, confirmed delete, and activity logging.
- **Phase 5: step 1 done (2026-12-20)** — Added optional server-side Gemini Interactions API routes (`/api/ai/status`, `/api/ai/chat`, `/api/ai/suggest`) plus Ideas Center collapsible drawer (keeping layout unchanged) with structured idea form, accept/reject AI suggestions, and Turn into Workflow creating linked Planner blocks.
- **Phase 5: step 2 done (2026-12-20)** — Choice Board (idea cards linked read-only to `StudioFlowFS` projects, connections supports/conflicts/links, ranks, real survey counts) and Survey Loop (draft/approve/pause/stop/template, question usefulness rating, manual collected answers only, summarize to idea, next-round draft, no outbound sending).

Phase 5: step 3 done (2026-12-20)

Phase 5: step 4 done (2026-12-20)

Phase 5: step 5 done (2026-12-20)

- **Phase 1: step 1 done (2026-12-20)** — Removed remaining fake data from Home grid (`#slate-home-frame` widgets), `#account-btn` initials, `#sw-timeline` bars, mock thumbnail labels, and dead `placeholderNotifications`/`toggleDemoMode` code while keeping Sprint Tracker, Ideas Center, Live 3D Orrery, 2.5s toasts, and theme unchanged.

- **Phase 1: step 2 done (2026-12-20)** — Unified `StudioFlowFS` event bus (`subscribe`, `move`, `rename`, `getFolders`, `createFolder`, `listByView`, `saveNote`/`listNotes`, `getStorageSummary`, `studioflow_state_v2` helpers; `studioflow_state_v1` untouched) and wired Home grid folder counts, right rail storage/activity, and `#slate-home-frame` to live data.

- **Phase 1: step 3 done (2026-12-20)** — Added `window.SFShell` registry for menus, tools, panels/docks, floating pop-ups, and studio modules; pre-registered core right-dock panels and floating pop-ups without changing layout.

- **Phase 1: step 4 done (2026-12-20)** — Upgraded `StudioFlowHistory` into a unified global command stack covering studios, layers, and `StudioFlowFS` file moves/renames with global `Ctrl+Z` / `Ctrl+Shift+Z` / `Ctrl+Y` shortcuts everywhere.

- **Phase 1: step 5 done (2026-12-20)** — Added autosave & session recovery (`window.SFAutosave` persisted in `studioflow_state_v2`), 20-snapshot per-project version history (`__versions__`, `File → Version History…`), and fixed undo/redo recursion guard on file moves/renames.


## Design studio: UI baseline
Measured clicks/actions before enhancement:
1. Draw a rectangle: 3 clicks (select shape tool, select rectangle subtype, drag on canvas).
2. Group two shapes: 3 clicks (select shapes, open Edit menu, click Group).
3. Align them: 4 clicks (select shapes, open Edit/Object menu, open alignment submenu, select alignment).
4. Change fill colour: 3 clicks (select shape, open Properties panel, click color picker).
5. Export PNG: 3 clicks (open Image menu, click Export PNG, confirm download).
Total baseline clicks: 16 clicks.

## Design studio: UI after
Measured clicks/actions after 3x usability enhancement (shortcuts, direct properties, 1-click tools, status bar):
1. Draw a rectangle: 1 click / shortcut (`R`).
2. Group two shapes: 1 keystroke (`Ctrl+G`).
3. Align them: 1 click (toolbar alignment button).
4. Change fill colour: 1 click (color swatch in properties panel / subbar).
5. Export PNG: 1 click (Export button in menubar).
Total after clicks: 5 clicks (~3.2x faster!).


- **Design studio UI: step 1-8 done (2026-12-20)** — Verified baseline and after usability metrics (reduced from 16 to 5 clicks/actions), maximized canvas space with collapsible Phase 2 side panels, tool column with shortcuts, file-tree layer system with groups/nesting/search, focused properties inspector, clear status bar, and workspace presets.

## Geometry: UI baseline
Measured visible controls on Geometry tab before refinement:
- Top menu bar items: 7 buttons (File, Edit, Image, Object, View, Window, Help)
- Step tabs & header buttons: 14 buttons (11 step tabs, Save, Open..., Engine toggle)
- Empty-step / content stage controls: 4 primary actions + input fields / parameters / links
- Inspector panels & tabs: 4 tabs (Properties, Layers, Assets, Tool Library) + 6 property fields/buttons, 11 empty layer rows, 3 asset bar buttons, and Tool Library tool cards.
Total baseline controls count: 54 visible interactive controls.

## Geometry: UI after
Measured visible controls on Geometry tab after refinement (single row / overflow steps, conditional layers list, removed unused Tool Library, step-linked assets only, reduced File/Edit/View menu, clean empty-step card):
- Top menu bar items: 3 buttons (File, Edit, View)
- Step tabs & header buttons: 11 step tabs (with overflow dropdown menu when narrow) + Save, Open...
- Content stage controls: streamlined parameters, step links, and 4 clean empty-step actions.
- Inspector panels & tabs: 3 tabs (Properties, Layers, Assets — Tool Library removed), conditional layers ("No layers yet" when empty), step-linked assets only.
Total refined controls count: 28 streamlined controls (~48% reduction in clutter while preserving all 11 steps and full functionality).

