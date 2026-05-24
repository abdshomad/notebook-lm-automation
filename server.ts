import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Initialize environment variables mapping
dotenv.config();

const app = express();
const PORT = 3000;

// Body parser
app.use(express.json({ limit: "20mb" }));

// Initialize Google GenAI client
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.warn("WARNING: GEMINI_API_KEY environment variable is not set. API calls will fail.");
}

const ai = new GoogleGenAI({
  apiKey: apiKey || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Presentation / Infographics Analysis prompt
app.post("/api/analyze", async (req, res) => {
  try {
    const { documentText, slideCount = 8, audience = "General Keynote", theme = "modern", infographicType = "timeline" } = req.body;

    if (!documentText || documentText.trim().length === 0) {
      return res.status(400).json({ error: "Document text to analyze cannot be empty." });
    }

    const systemInstruction = `You are an elite presentation designer and expert data visualization architect.
Your task is to take a piece of deep research document, analyze its core arguments, key findings, and statistics, and output:
1. A structured slide presentation with exactly ${slideCount} slides appropriate for a ${audience} audience.
2. A single high-fidelity infographic structure of type '${infographicType}' (could be timeline, metrics, process, or comparison) designed to summarize the data.

Rules for Slide Layout Planning:
- Avoid plain bullet lists on every slide! Use a variety of layout styles strictly matching:
  * 'hero': Focused on a single large title and powerful dramatic quote or statement.
  * 'split': Divided into two distinct columns (e.g. problem vs solution, before vs after, concept vs detail).
  * 'grid': Divides into a matrix of cards or multi-column highlights (good for lists or 3-4 distinct categories).
  * 'metric': Dedicated layout that spots a massive visual number/metric with a label and bullet explanations.
- Each slide MUST have 2-4 bite-sized, punchy bullet points. No long sentences!
- Include detailed 'speakerNotes' for a presenter looking to present the slide.

Rules for Infographic Layout:
- Choose the requested type '${infographicType}' and populate its items.
- If type is 'timeline', the items should represent historical, procedural, or milestones in order.
- If type is 'metrics', items should contain robust visual values (like "84%", "$12M", "10x") and icon names.
- If type is 'process', items represent consecutive stages/steps with high-value actions (Step 1, Step 2, etc.).
- If type is 'comparison', populate BOTH standard items (as quick highlights) AND the 'comparison' object containing headers and comparison rows.
- Select accurate Lucide React icon names (e.g. Activity, TrendingUp, Cpu, Server, Earth, DollarSign, Users, Award, Shield, Compass, BookOpen, Clock, AlertTriangle, CheckCircle) to represent each item.

Return ONLY structured JSON conforming to the responseSchema. Do not wrap in markdown blocks, just raw JSON.`;

    const prompt = `Deep Research Document:
"""
${documentText}
"""

Generate the presentation slides and '${infographicType}' infographic representing this research.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.STRING,
              description: "High-level summary of the research document."
            },
            slides: {
              type: Type.ARRAY,
              description: `Exactly ${slideCount} slides structured for presentation.`,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING, description: "Unique slide identifier, e.g. slide_1" },
                  title: { type: Type.STRING, description: "Main slide header." },
                  subtitle: { type: Type.STRING, description: "Sub-heading or core theme description." },
                  bullets: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "3 to 4 short, highly impact-focused points."
                  },
                  layout: {
                    type: Type.STRING,
                    description: "Select from: 'split', 'hero', 'grid', 'metric'"
                  },
                  metric: {
                    type: Type.OBJECT,
                    properties: {
                      value: { type: Type.STRING, description: "e.g., 94.2%, 1.2B, $450K, 4.2x" },
                      label: { type: Type.STRING, description: "Brief label of what this metric represents." },
                      trend: { type: Type.STRING, description: "Select from: 'up', 'down', 'neutral'" }
                    },
                    required: ["value", "label"]
                  },
                  speakerNotes: {
                    type: Type.STRING,
                    description: "Guidance for a presentation speaker."
                  }
                },
                required: ["id", "title", "subtitle", "bullets", "layout", "speakerNotes"]
              }
            },
            infographic: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING, description: "Primary visual title of the infographic map" },
                type: {
                  type: Type.STRING,
                  description: "Must be exactly one of: 'timeline', 'metrics', 'process', 'comparison'"
                },
                description: { type: Type.STRING, description: "Brief subtitle guiding the visual breakdown" },
                items: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      title: { type: Type.STRING },
                      value: { type: Type.STRING, description: "Value or metrics callout if applicable" },
                      metricLabel: { type: Type.STRING, description: "Label if there is a percentage/unit count" },
                      percentage: { type: Type.NUMBER, description: "Numeric percentage between 0 and 100 for bar/pie previews" },
                      description: { type: Type.STRING, description: "Short descriptive detail" },
                      status: { type: Type.STRING, description: "One of: 'success', 'warning', 'info', 'neutral'" },
                      iconName: { type: Type.STRING, description: "Lucide icon name in PascalCase. Choose fitting representation." }
                    },
                    required: ["id", "title", "description"]
                  }
                },
                comparison: {
                  type: Type.OBJECT,
                  description: "Populate strictly if type is 'comparison'. Contains a table-like comparison grid.",
                  properties: {
                    headers: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description: "e.g., ['Feature', 'Legacy Standard', 'Deep Research Solution']"
                    },
                    rows: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          label: { type: Type.STRING },
                          values: { type: Type.ARRAY, items: { type: Type.STRING } }
                        },
                        required: ["label", "values"]
                      }
                    }
                  },
                  required: ["headers", "rows"]
                }
              },
              required: ["title", "type", "description", "items"]
            }
          },
          required: ["summary", "slides", "infographic"]
        }
      }
    });

    const parsedData = JSON.parse(response.text?.trim() || "{}");
    res.json(parsedData);
  } catch (error: any) {
    console.error("Analysis API failed:", error);
    res.status(500).json({ error: error.message || "Failed to process research document." });
  }
});

// Chat Assistant with Dynamic UI Mutator functionality
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, documentText, currentSlides, currentInfographic } = req.body;

    if (!messages || messages.length === 0) {
      return res.status(400).json({ error: "Chat messages are required." });
    }

    const systemInstruction = `You are 'NotebookLM Automation Assistant' - a brilliant, helpful companion.
You have absolute access to:
1. The user's deep research document.
2. The CURRENT generated presentation slides.
3. The CURRENT generated infographic.

Your core superpower is standard conversational Q&A plus direct presentation editing capabilities!
- If the user asks for layout tweaks, edits, content additions, translations, summaries, tone changes, or specific redesigns (e.g. "change slide 2 title to X", "add a new slide about cost", "turn slide 3 into split layout", "make bullet 1 in slide 4 emphasize solar energy"), you MUST execute the requested modification and return the complete, updated slides or infographic in the JSON response payload.
- Always provide a conversational, encouraging, and friendly markdown text response in the "text" field, summarizing what you changed or explaining your reasoning concisely.
- Keep the exact schema types of 'slides' and 'infographic' identical to the originals. Ensure slide IDs remain stable unless a new slide is added. Avoid deleting slide structures unless the user explicitly requested to remove a slide.
- If the user is just asking a question (e.g. "What is the key takeaway of this research?"), reply naturally in the "text" field, and return the unmodified currentSlides and currentInfographic.

Maintain clean, professional, and elegant business copy for both slides and infographics. Take premium design pride in details!`;

    const recentConversation = messages.map((m: any) => `${m.role === "user" ? "User" : "Assistant"}: ${m.text}`).join("\n");

    const prompt = `Current Project Context:
Deep Research Document Text:
"""
${documentText || "(No document uploaded yet)"}
"""

CURRENT SLIDES:
${JSON.stringify(currentSlides, null, 2)}

CURRENT INFOGRAPHIC:
${JSON.stringify(currentInfographic, null, 2)}

Conversation History:
${recentConversation}

User's Latest Directive: "${messages[messages.length - 1].text}"

Respond in JSON format complying with the schema below. Actively update slides or infographic if requested.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: {
              type: Type.STRING,
              description: "Your human-like conversational response, formatted with rich, markdown bullet points and nice structural layout where needed. Be clear, professional, and concise."
            },
            updatedSlides: {
              type: Type.ARRAY,
              description: "Complete list of slides (including any modified, added, or re-ordered items). Leave empty or match currentSlides exactly if no modification to slides was requested.",
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  subtitle: { type: Type.STRING },
                  bullets: { type: Type.ARRAY, items: { type: Type.STRING } },
                  layout: { type: Type.STRING, description: "'split', 'hero', 'grid', or 'metric'" },
                  metric: {
                    type: Type.OBJECT,
                    properties: {
                      value: { type: Type.STRING },
                      label: { type: Type.STRING },
                      trend: { type: Type.STRING }
                    },
                    required: ["value", "label"]
                  },
                  speakerNotes: { type: Type.STRING }
                },
                required: ["id", "title", "subtitle", "bullets", "layout", "speakerNotes"]
              }
            },
            updatedInfographic: {
              type: Type.OBJECT,
              description: "Complete infographic structure (modified if requested, otherwise match currentInfographic exactly).",
              properties: {
                title: { type: Type.STRING },
                type: { type: Type.STRING, description: "'timeline', 'metrics', 'process', or 'comparison'" },
                description: { type: Type.STRING },
                items: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      title: { type: Type.STRING },
                      value: { type: Type.STRING },
                      metricLabel: { type: Type.STRING },
                      percentage: { type: Type.NUMBER },
                      description: { type: Type.STRING },
                      status: { type: Type.STRING },
                      iconName: { type: Type.STRING }
                    },
                    required: ["id", "title", "description"]
                  }
                },
                comparison: {
                  type: Type.OBJECT,
                  properties: {
                    headers: { type: Type.ARRAY, items: { type: Type.STRING } },
                    rows: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          label: { type: Type.STRING },
                          values: { type: Type.ARRAY, items: { type: Type.STRING } }
                        },
                        required: ["label", "values"]
                      }
                    }
                  }
                }
              }
            }
          },
          required: ["text"]
        }
      }
    });

    const parsedData = JSON.parse(response.text?.trim() || "{}");
    res.json(parsedData);
  } catch (error: any) {
    console.error("Chat API failed:", error);
    res.status(500).json({ error: error.message || "Failed to process chat response." });
  }
});

// Serve frontend assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on Code Container port http://localhost:${PORT}`);
  });
}

startServer();
