# AI Coding Agent Guidelines - NotebookSynthesis Workspace

Welcome, agent! You are in absolute control of the NotebookSynthesis Automation Hub. To ensure continuous high-quality architecture alignment and maintain clean development logs, you MUST strictly adhere to the guidelines set below.

---

## 1. Documentation Alignment Mandate (CRITICAL)

Whenever you introduce a **new feature**, modify the **system architecture**, or update the visual **UI design theme specs**, you MUST immediately update the corresponding files under `/docs/` before completing your turn.

These documents are:
1.  **`/docs/features.md`** - Update when creating, deleting, or altering user-facing capabilities, menus, buttons, inputs, components, or simulation fallback mock files.
2.  **`/docs/architecture.md`** - Update when editing server endpoints, schemas, payload communication structures, database connections, or dev/build/start scripts.
3.  **`/docs/design.md`** - Update when modifying CSS classes, Tailwind style presets, spacing rules, theme objects/colors inside state databases, or visual layouts.

---

## 2. Core Workspace Context & Key Files

Before making changes, consult these files in our workspace first:
*   `/src/App.tsx` - Holds primary app view layout, theme definitions, tab state switches, and proxy API fetch dispatchers.
*   `/server.ts` - Hosts safe secure server routes (`/api/analyze` and `/api/chat`) proxying user prompts to Gemini.
*   `/src/types.ts` - Declares presentation structures (`ResearchReport`, `Slide`, `InfographicData`, `ChatMessage`).
*   `/src/data.ts` - Hosts sample research text collections and global theme declarations (`THEMES`).
*   `/src/mockData.ts` - Populates highly qualitative fallback mock data states for local sandbox simulation.

---

## 3. Strict Scope Engineering Guidelines

*   **Respect User Intent First:** Build precisely what was requested. Do not inject unrequested feature volume, telemetry dashboards, credit badges, or unrequested secondary databases.
*   **Keep Frontend Types Clean:** Ensure changes to layout formats match schemas in `types.ts` precisely and run `npm run lint` and `npm run build` using the provided validation tools after your edits.
*   **Secure API Secret Keys:** Keep all secret keys (like `GEMINI_API_KEY`) on the server. Never append user API forms or hardcode string secrets in the React tree. Use direct lazy checks for environment keys in `server.ts` routes.
*   **Bind to Hardcoded Port:** Ensure that local dev and production server configurations always listen exactly on host `0.0.0.0` on port `3000`.
