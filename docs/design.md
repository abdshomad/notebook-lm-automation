# Design Specification - NotebookSynthesis Hub

This document defines the visual design philosophy, theme systems, interactive states, and component styling layouts that govern the NotebookSynthesis Automation Workspace.

---

## 1. Visual Design Philosophy & Vibe

The workspace adheres to a **Clean Minimalism** aesthetic, aligning with premium scientific and high-end editorial tools. It utilizes ample negative space, sharp bounding boxes, flat backgrounds, and premium typography pairings.

*   **Aesthetic Tone:** Swiss Modern, quiet, high-contrast, professional, and structured.
*   **Typography:** 
    *   **Display & Headings:** `Inter` (sans-serif) or `Space Grotesk` (for modern tech-accents). Clean tracking, tight leading, and semi-bold weights are preferred.
    *   **Data & Status Indices:** `JetBrains Mono` or general monospace fonts for values, timeline markers, and metadata.
*   **Shadows & Boarders:** Minimalist thin borders (`border-slate-100`/`border-slate-200`) paired with extremely soft, low-opacity shadows (`shadow-xl shadow-slate-100/50`) to create floating depth without visual clutter.

---

## 2. Dynamic Palette & Theme Systems

NotebookSynthesis features a global dynamic theme engine that maps cohesive style tokens to both presentation cards, visual infographics, and chat dialog bubbles.

### Active Themes:
1.  **Clean Minimalism (Default):**
    *   **Vibe:** Bright, distraction-free, academic ink-on-paper layout.
    *   **Palette:** White/slate-50 backgrounds, deep charcoal (`text-slate-900`) body copy, slate-450 helper indicators, and a clean Indigo (`bg-indigo-600`) accent.
2.  **Cosmic Dark:**
    *   **Vibe:** Immersive, low-fatigue night-mode designed for long reading sessions.
    *   **Palette:** Dark midnight slate background, neon indigo/violet accent glows, and crisp white headers.
3.  **Slate Corporate:**
    *   **Vibe:** Traditional, reliable enterprise workspace.
    *   **Palette:** Business blues and cool slate greys.
4.  **Warm Editorial:**
    *   **Vibe:** Warm cream literary journal style.
    *   **Palette:** Papyrus off-whites, amber accents, and sepia text styling.
5.  **Forest Nature:**
    *   **Vibe:** Relaxing organic aesthetic.
    *   **Palette:** Mint/sage highlights paired with rich botanical charcoal tags.

---

## 3. UI Component Layout Specifications

### 3.1. Navigation Bar
*   Mounted at the very top. Uses high-contrast white bg with a tiny `border-b border-slate-100`.
*   Includes a prominent branded icon box (`w-8 h-8 bg-indigo-600 rounded-lg text-white font-extrabold flex items-center justify-center`) and active real-time green AI engine ping markers.

### 3.2. Primary Layout Grid
*   **Container Width:** Scaled smoothly using fluid containers (`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`).
*   **Creator Frame Splitter:** A balanced responsive `12-column` grid layout:
    *   **Left Column (8 Cols):** Hosts input docks, custom tabs (Slide decks, Visual Infographics, Raw Data View), theme controls, and full-screen visualization canvases.
    *   **Right Sticky Column (4 Cols):** Houses the active conversational assistant, facilitating real-time dialogue and layout tuning.

### 3.3. Presentation Slides Layout Matrix
To avoid monotonic structures, presentation slides are rendered using four highly specific structural design cards:
*   **'hero' Layout:** Spotlights a singular bold heading and an elegant, centered visual quote framed by a subtle, left-aligned accent block.
*   **'split' Layout:** Houses comparison panels with dual-column flex grids to present clear before-and-after contrasts or conceptual partitions.
*   **'grid' Layout:** Distributes 3-4 distinct highlights inside responsive grid boxes, suited for lists or categorized data.
*   **'metric' Layout:** Displays a massive, ultra-high-contrast numeric metric (e.g. `84.5%`, `550 Wh/kg`) with up/down arrows and adjacent bullet details.

### 3.4. Interactive Infographics
A clean container presenting specialized visualizations based on selected types:
*   **Timelines:** Staggered vertical vertical nodes with connect lines and custom icons.
*   **Metrics Grid:** Flex blocks showing values, metric descriptions, and a responsive loading completion indicator bar filled dynamically to match key percentage parameters.
*   **Process Streams:** Connected sequential blocks directing step-by-step progress.
*   **Comparison Mats:** A clean matrix table containing custom column headings and rows showing comparative statistics.
