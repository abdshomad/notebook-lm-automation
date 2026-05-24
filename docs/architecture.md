# Architecture Documentation - NotebookSynthesis Hub

This document details the software architecture, technical stack, environment contracts, and system APIs that power the NotebookSynthesis Automation application.

---

## 1. System Topology Overview

NotebookSynthesis Hub is built as a highly responsive full-stack web application combining a **client-side React SPA** with a **lightweight Node.js Express server**. 

```
                                  +-----------------------+
                                  |   Web Browser Client   |
                                  |     (React/Vite)      |
                                  +-----------+-----------+
                                              |
                          HTTP Request Proxy  |  REST / WebSocket
                                              v
                                  +-----------+-----------+
                                  |     Node.js Express   |
                                  |      Backend Server   |
                                  +-----------+-----------+
                                              |
                            Google GenAI SDK  |  Secured Server Calls
                                              v
                                  +-----------+-----------+
                                  |      Gemini Model     |
                                  |         Engine        |
                                  +-----------------------+
```

### Core Architecture Components:
1.  **Frontend Clients (React / Vite):** Handles user interactions, local states, theme transformations, interactive rendering of presentations and infographics, and handles fallback mock models smoothly if API keys are missing.
2.  **Proxy Server (Node.js/Express):** Serves compiled UI assets and establishes secured API routing handlers. It abstracts critical API endpoints, processes incoming research packets, secures parameters, and connects directly with Google Gemini models.
3.  **Model Layer (Gemini-3.5-Flash):** Receives raw research document text alongside structured layout requests. It performs advanced reasoning, summaries, and outputs strict JSON objects adhering to runtime schemas.

---

## 2. Technology Stack & Key Dependencies

All main packages, utilities, and compiler systems configured in the workspace include:

*   **UI Library:** `React 18` & `TypeScript`
*   **Build Tool & HMR Core:** `Vite` (Dev runs on local port `3000`)
*   **Style Framework:** `Tailwind CSS v4`
*   **Server Runtime:** `Node.js` with `Express`
*   **TypeScript Utility Engine:** `tsx` for high speed server boots in dev mode, and `esbuild` for production bundling.
*   **Icon Library:** `lucide-react` (Provides standard, high-quality vector indicator badges)
*   **AI Engine SDK:** `@google/genai` (Official modern Google GenAI library utilizing `gemini-3.5-flash`)

---

## 3. Server Endpoints & Payload Contracts

The Express backend strictly separates public routing assets from secure analytical models:

### 3.1. Synthesis Synthesis Engine (`POST /api/analyze`)
Takes a deep research text block and generates comprehensive, cohesive presentation slides and companion infographic maps.

*   **Payload Request Schema:**
    ```ts
    interface AnalyzeRequest {
      documentText: string;
      slideCount?: number;             // Default: 8
      audience?: string;               // Default: "General Keynote"
      theme?: string;                  // Default: "modern"
      infographicType?: 'timeline' | 'metrics' | 'process' | 'comparison';
    }
    ```
*   **Success Response Payload Schema:**
    ```ts
    interface AnalyzeResponse {
      summary: string;
      slides: Slide[];
      infographic: InfographicData;
    }
    ```

### 3.2. Dialogue & Presentation Mutator (`POST /api/chat`)
Engages in a companion conversation context. Provides detailed document Q&A alongside immediate dynamic mutations of layout states (titles, list items, layouts, etc.) returned directly to the UI.

*   **Payload Request Schema:**
    ```ts
    interface ChatRequest {
      messages: ChatMessage[];
      documentText: string;
      currentSlides: Slide[];
      currentInfographic: InfographicData;
    }
    ```
*   **Success Response Payload Schema:**
    ```ts
    interface ChatResponse {
      text: string;                     // Conversational reply in markdown format.
      updatedSlides?: Slide[];          // Populate ONLY to perform direct card changes.
      updatedInfographic?: InfographicData; // Populate ONLY to perform visual layout mutations.
    }
    ```

---

## 4. Environment Configuration & Hosting Contracts

As defined by container infrastructure limitations:
*   **Port Ingress:** The backend binds strictly to port `3000` on host `0.0.0.0` to route external traffic via web-proxies correctly.
*   **Dev Mode (`npm run dev`):** Runs the TypeScript server using `tsx server.ts`, enabling real-time hot-reloading code transformations.
*   **Build Mode (`npm run build`):** Configured as a dual build:
    1.  Compiles the React frontend SPA into static client files inside `/dist/`.
    2.  Compiles and bundles the Express `server.ts` file using `esbuild` to output a unified, self-contained CommonJS single-dist file at `/dist/server.cjs` with sourcemaps. This completely avoids runtime EsModule path import errors.
*   **Start Mode (`npm run start`):** Launches Node directly via `node dist/server.cjs`.
