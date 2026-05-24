# Product Features - NotebookSynthesis Hub

This document catalogs the rich feature sets, user flows, interactive controls, and specialized layout options packed into the NotebookSynthesis Automation Workspace.

---

## 1. Deep Research Source Intake Panel

The primary intake board allows users to provide the source material that will drive slide and infographic creation.

*   **Custom Paste Canvas:** A generous text field accepting high-density scientific studies, market reviews, or meeting notes.
*   **Curated Samples Library:** Quick-load buttons representing pre-vetted research document templates (e.g., *Net-Zero Renewable Grid Systems Study (2026)*, *Silicon Fault-Tolerant Quantum Computing*, *Clinical AI Psychotherapy Trials*). Clicking these instantly seeds the workspace with realistic, highly qualitative research documentation.
*   **Granular Synthesizer Controls:** Customizable settings including:
    *   **Slide Deck Length:** Slider allowing the user to request exactly 4 to 12 slides.
    *   **Visual Infographic Style:** Selector specifying the structure of the infographic mapping (`timeline`, `metrics`, `process`, or `comparison`).
    *   **Target Audience Profile:** Allows typing profiles (e.g., "Executive Board", "Ph.D. Academic Panel", "General Keynote") which direct Gemini's tone adjustments.

---

## 2. Interactive Slide Decks & Layout Editor

Synthesized presentations are rendered as modular widescreen cards featuring high-impact typography and rich interactive states.

*   **Four Unique Slide Layout Structures:** Includes 'hero', 'split', 'grid', and 'metric' frameworks, dynamically mapping statistics and textual points to their most effective layouts.
*   **Direct In-Place Editing:** Clicking any slide heading, subtitle, bullet line, metric number, or speaker notes text node converts it into an editable field. Users can refine copy instantly in-place without writing any chat prompts.
*   **Active Index Deck Organizing:**
    *   **Slide Deletion:** A trash icon on each card allows deleting specific slides instantly.
    *   **Add New Slide:** A "+ Create Slide" block appends customizable empty slide templates at the end of the presentation.
    *   **Export Assets:** Provides immediate clip export options to extract individual cards or copy their speaker notes.

---

## 3. Visual Infographics Renderer

Provides dynamic, beautiful infographics tailored to the structure of the research.

*   **Dynamic Visual Renderers:**
    *   **Timeline View:** Displays consecutive vertical milestones detailed with custom Lucide icon badges and description cards.
    *   **Metrics Grid:** Renders high-impact numerical statistics paired with visual completion indicators, matching a calculated percentage value (0 to 100).
    *   **Process Streams:** Displays stages mapped sequentially to present clean linear step-by-step methodologies.
    *   **Comparison Matrix:** Compares alternative methods side-by-side inside structured tabular rows with high contrast headings.
*   **Direct Value Mutators:** Allows immediate changes to metric values, titles, descriptions, and completion bars.

---

## 4. Intelligent Chat Companion with Layout Mutation

A conversational assistant side-car powered by Gemini that goes beyond passive Q&A to directly manipulate presentation structures.

*   **Empirical Source Q&A:** Users can ask the chat agent to extract facts, translate arguments, analyze findings, or search notes on the uploaded research document.
*   **Presentation Structure Mutations:** Users can type styling and layout requests (e.g. *"Translate slide 3 into Spanish"*, *"Add slide about cobalt demand bounds"*, *"Switch layout of slide 1 to split"*). The chat handler parses the user request, calls Gemini, and replaces the local frontend state with the updated slides list or infographic structures.
*   **Interactive Hot-Chips:** One-click prompt pills (e.g., *"Translate to French"*, *"Add Cost Slides"*, *"Summarize Takeaways"*) allow users to issue complex prompts instantly.

---

## 5. Fail-Safe Local Simulation Mode

Ensures continuous, beautiful operation even if no Gemini API Key is configured.

*   **Fidelity Fallbacks:** If the connection to the server fails, the applet automatically detects the error and loads fallback mock datasets matching the loaded document.
*   **Responsive Banner Alerts:** Displays clean, subtle notice bars notifying users that demo mode is active.
*   **Fully Functional Canvas Editors:** All features (direct text editing, slide deletions, slides insertions, and theme switching) remain fully active in local mode.
