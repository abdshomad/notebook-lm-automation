/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ResearchReport, Slide, InfographicData, ChatMessage } from "./types";
import { SAMPLE_RESEARCH_DOCS, THEMES, ColorTheme } from "./data";
import { getFallbackReport } from "./mockData";
import { ResearchInput } from "./components/ResearchInput";
import { SlidesList } from "./components/SlidesList";
import { InfographicsPanel } from "./components/InfographicsPanel";
import { ChatAssistant } from "./components/ChatAssistant";
import { Sparkles, Sliders, Presentation, FileText, CheckCircle, Database, Layout, RefreshCw, AlertCircle, Info, BookOpen } from "lucide-react";

export default function App() {
  const [activeReport, setActiveReport] = useState<ResearchReport | null>(null);
  const [selectedThemeId, setSelectedThemeId] = useState("minimalism");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'slides' | 'infographic' | 'rawText'>('slides');
  const [loadingStep, setLoadingStep] = useState<string>("");

  // Chat Log States
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Auto-load renewable grid system study on initial load so the workspace is immediately beautiful!
  useEffect(() => {
    const fallback = getFallbackReport("renewable-grid", 8, "timeline");
    // Preserve the original sample text in state
    const originalText = SAMPLE_RESEARCH_DOCS.find(s => s.id === "renewable-grid")?.text || "";
    setActiveReport({
      ...fallback,
      rawText: originalText
    });

    // Seed default welcome message
    setChatMessages([
      {
        id: "sys_1",
        role: "assistant",
        text: "Greetings! I am your NotebookLM companion. I have reviewed the 'Net-Zero Renewable Grid Systems' deep research study. I can help translate slides, refine statistics, add context, or redesign layouts. What would you like to explore?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, []);

  const selectedTheme = THEMES.find((t) => t.id === selectedThemeId) || THEMES[0];

  // Dynamic status messages during slide creation process
  const showLoadingSteps = (step: number) => {
    const statuses = [
      "Securing connection with Gemini AI Core...",
      "Reading raw high-density deep research document...",
      "Mining primary key claims, empirical metrics, and findings...",
      "Structuring presentation story flow for selected audience...",
      "Designing responsive visual infographics datasets and layout styles...",
      "Polishing speaker notes and finalized slides blocks..."
    ];
    setLoadingStep(statuses[step] || "Finalizing publication results...");
  };

  const handleAnalyze = async (config: {
    documentText: string;
    slideCount: number;
    audience: string;
    infographicType: 'timeline' | 'metrics' | 'process' | 'comparison';
  }) => {
    setIsLoading(true);
    setErrorMessage(null);
    let step = 0;
    showLoadingSteps(0);

    const stepInterval = setInterval(() => {
      step++;
      if (step < 6) {
        showLoadingSteps(step);
      }
    }, 1100);

    try {
      // Fetch server API
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Server analytical model error.");
      }

      const analyzedReport: ResearchReport = await response.json();
      analyzedReport.rawText = config.documentText;
      setActiveReport(analyzedReport);
      setActiveTab('slides');

      // Seed fresh chat assistant state
      setChatMessages([
        {
          id: `welcome_${Date.now()}`,
          role: "assistant",
          text: `I have automated the creation of your slide and infographic pipeline! Based on the provided research, I populated **${analyzedReport.slides.length} slides** and set up a **${config.infographicType.toUpperCase()} infographic** summarizing key claims.\n\nType in your custom guidelines below to translate, re-design, or edit elements!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err: any) {
      console.warn("Server API error, attempting local high-fidelity generator fallback...", err);

      // Check if text matches one of our default sample documents, to provide fully realistic, seamless fallback data!
      const matchedSample = SAMPLE_RESEARCH_DOCS.find(s => config.documentText.includes(s.text.slice(0, 100)));
      const sampleId = matchedSample ? matchedSample.id : "renewable-grid";

      // Instantly generate the fully parsed mock representation of slides & timeline
      const fallbackReport = getFallbackReport(sampleId, config.slideCount, config.infographicType);
      fallbackReport.rawText = config.documentText;
      setActiveReport(fallbackReport);
      setActiveTab('slides');

      setErrorMessage(
        "AI connection offline or GEMINI_API_KEY unconfigured. The workspace has successfully generated a local high-fidelity report simulation so you can continue testing all features!"
      );

      setChatMessages([
        {
          id: `welcome_fallback_${Date.now()}`,
          role: "assistant",
          text: "Welcome to local simulation mode! All interactive layout editors, theme options, text modifications, and notes remain fully functional. Once you configure your GEMINI_API_KEY, the AI client will run live analysis.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      clearInterval(stepInterval);
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || !activeReport) return;

    const userMessage: ChatMessage = {
      id: `user_${Date.now()}`,
      role: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedHistory = [...chatMessages, userMessage];
    setChatMessages(updatedHistory);
    setIsChatLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedHistory,
          documentText: activeReport.rawText,
          currentSlides: activeReport.slides,
          currentInfographic: activeReport.infographic
        })
      });

      if (!response.ok) {
        throw new Error("Chat assistant failed to respond.");
      }

      const data = await response.json();

      const assistantMessage: ChatMessage = {
        id: `assistant_${Date.now()}`,
        role: "assistant",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages((prev) => [...prev, assistantMessage]);

      // If AI model returned dynamic modifications with instructions, update local react states immediately!
      if (data.updatedSlides && data.updatedSlides.length > 0) {
        setActiveReport((prev) => prev ? { ...prev, slides: data.updatedSlides } : null);
      }
      if (data.updatedInfographic && Object.keys(data.updatedInfographic).length > 0) {
        setActiveReport((prev) => prev ? { ...prev, infographic: data.updatedInfographic } : null);
      }
    } catch (err) {
      console.warn("Chat API error, rendering local guide assistance response...", err);

      // Local fallback chatbot rules if server is absent
      let reply = "I am operating in local sandbox mode. I can answer questions about the document manually. But the dynamic AI layout engine requires an active server-side API Key setup. Try selecting various themes, shifting layout cards, or changing slide titles directly!";
      
      const lower = text.toLowerCase();
      if (lower.includes("translate") || lower.includes("spanish") || lower.includes("french")) {
        reply = "Dynamic translation requires active Gemini API connection. In local demo mode, you can edit any text module directly on the card by clicking inside the fields and typing!";
      } else if (lower.includes("add") || lower.includes("slide")) {
        reply = "Sure! I can add a template slide for you in the local interface. Click the '+ Slide' button directly under the active widescreen card to draft customized slides.";
      }

      setChatMessages((prev) => [
        ...prev,
        {
          id: `assistant_fallback_${Date.now()}`,
          role: "assistant",
          text: reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleUpdateSlides = (newSlides: Slide[]) => {
    if (!activeReport) return;
    setActiveReport({ ...activeReport, slides: newSlides });
  };

  const handleUpdateInfographic = (newInfographic: InfographicData) => {
    if (!activeReport) return;
    setActiveReport({ ...activeReport, infographic: newInfographic });
  };

  const handleClearChat = () => {
    setChatMessages([
      {
        id: "sys_restart",
        role: "assistant",
        text: "Companion restarted. Ask me any question concerning the research documentation or provide specific layout redesign triggers.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900 flex flex-col font-sans transition-all selection:bg-indigo-500/10">
      {/* Top Premium Hub Banner / Navigation Bar */}
      <header className="border-b border-slate-100 bg-white/95 backdrop-blur sticky top-0 z-50 shadow-sm shadow-slate-100/40">
        <div className="max-w-7xl mx-auto px-4 py-3.5 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-extrabold text-sm tracking-tight shadow-md shadow-indigo-100 shrink-0">
              N
            </div>
            <div>
              <h1 className="font-display font-semibold text-lg tracking-tight text-slate-800 flex items-center gap-2">
                NotebookSynthesis <span className="text-slate-400 font-normal">/ Automator</span>
              </h1>
              <p className="text-[11px] text-slate-450 font-medium">
                Automated Slide Decks & Infographics from Deep Research
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200/80 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              AI Research Engine Active
            </div>
          </div>
        </div>
      </header>

      {/* Main Workspace Frame container */}
      <main className="grow max-w-7xl w-full mx-auto px-4 py-6 sm:px-6 lg:px-8 space-y-6">
        {/* Error notification or fallback warning banners */}
        {errorMessage && (
          <div className="p-4 bg-amber-50 border border-amber-250/70 text-amber-900 rounded-xl flex gap-3 text-xs items-center leading-relaxed">
            <Info className="w-5 h-5 text-amber-600 shrink-0" />
            <div className="grow">
              <span className="font-semibold block mb-0.5">Note: Interactive Demo Mode Active</span>
              {errorMessage}
            </div>
            <button
              onClick={() => setErrorMessage(null)}
              className="px-2.5 py-1 bg-amber-800 text-white font-semibold rounded hover:bg-amber-900 transition-all font-mono"
            >
              Okay
            </button>
          </div>
        )}

        {/* Global Loading screen */}
        {isLoading && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-6 text-center">
            <div className="p-8 bg-slate-900 border border-slate-800 rounded-3xl max-w-sm space-y-5 animate-in fade-in zoom-in duration-200 text-slate-100">
              <div className="relative w-12 h-12 mx-auto">
                <div className="absolute inset-0 border-4 border-violet-500/20 rounded-full" />
                <div className="absolute inset-0 border-4 border-violet-600 border-t-transparent rounded-full animate-spin" />
              </div>

              <div className="space-y-1">
                <h4 className="font-display font-bold text-lg text-white">Synthesizing Document</h4>
                <p className="text-xs text-slate-450 font-mono tracking-wide py-1.5 bg-slate-950/50 rounded-lg text-violet-400">
                  {loadingStep}
                </p>
                <p className="text-[10px] text-slate-500 pt-2 leading-relaxed">
                  Gemini is reading pages of deep research to structure your cohesive presenter decks and infographics dynamically.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Interactive Workspace Splitter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Creator sandbox space */}
          <div className="lg:col-span-8 space-y-6">
            {/* Input document board */}
            <ResearchInput onAnalyze={handleAnalyze} isLoading={isLoading} />

            {activeReport && (
              <div className="space-y-4" id="workspace-reports-panel">
                {/* Visual Workspace Tab selectors */}
                <div className="flex justify-between items-center bg-white border border-slate-200 p-2.5 rounded-xl shadow-sm">
                  <div className="flex bg-slate-100 p-1 rounded-lg text-xs" id="workspace-tabs-group">
                    <button
                      onClick={() => setActiveTab('slides')}
                      id="tab-slides"
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all font-semibold ${
                        activeTab === 'slides' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      <Presentation className="w-3.5 h-3.5" />
                      Slide Presentations
                    </button>
                    <button
                      onClick={() => setActiveTab('infographic')}
                      id="tab-infographic"
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all font-semibold ${
                        activeTab === 'infographic' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      <Layout className="w-3.5 h-3.5" />
                      Visual Infographics
                    </button>
                    <button
                      onClick={() => setActiveTab('rawText')}
                      id="tab-raw"
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all font-semibold ${
                        activeTab === 'rawText' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      Original Document
                    </button>
                  </div>

                  {/* Universal Dynamic Theme Selector Palette switcher */}
                  <div className="flex items-center gap-2 pr-1.5">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-semibold hidden sm:inline-block">Theme:</span>
                    <div className="flex gap-1">
                      {THEMES.map((theme) => (
                        <button
                          key={theme.id}
                          onClick={() => setSelectedThemeId(theme.id)}
                          className={`w-5 h-5 rounded-full border transition-all ${
                            theme.id === "minimalism" ? "bg-white border-slate-300" :
                            theme.id === "cosmic" ? "bg-slate-900 border-slate-800" :
                            theme.id === "slate" ? "bg-slate-200 border-slate-305" :
                            theme.id === "warm" ? "bg-[#faf6f0] border-orange-200" :
                            theme.id === "forest" ? "bg-[#f1faf3] border-emerald-200" :
                            "bg-neutral-800"
                          } ${
                            selectedThemeId === theme.id
                              ? `ring-1.5 ${theme.id === "minimalism" ? 'ring-indigo-600 border-indigo-500 shadow shadow-indigo-100/50' : 'ring-violet-500 border-violet-500 shadow shadow-violet-100/50'} scale-110`
                              : "hover:scale-110 border-slate-200"
                          }`}
                          title={theme.name}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Conditional Sandbox Render views */}
                {activeTab === 'slides' && (
                  <SlidesList
                    slides={activeReport.slides}
                    selectedTheme={selectedTheme}
                    onUpdateSlides={handleUpdateSlides}
                  />
                )}

                {activeTab === 'infographic' && (
                  <InfographicsPanel
                    data={activeReport.infographic}
                    selectedTheme={selectedTheme}
                    onUpdateInfographic={handleUpdateInfographic}
                  />
                )}

                {activeTab === 'rawText' && (
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                      <h3 className="font-display font-bold text-slate-800 text-sm">Source Document Text View</h3>
                      <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded uppercase">Full length</span>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-xl max-h-[440px] overflow-y-auto custom-scrollbar text-xs font-mono text-justify leading-relaxed whitespace-pre-wrap text-slate-650">
                      {activeReport.rawText || "No source code doc currently linked."}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Chat integration companion panel */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <ChatAssistant
              messages={chatMessages}
              documentText={activeReport ? activeReport.rawText : ""}
              currentSlides={activeReport ? activeReport.slides : []}
              currentInfographic={activeReport ? activeReport.infographic : { title: "", type: "timeline", description: "", items: [] }}
              onSendMessage={handleSendMessage}
              isLoading={isChatLoading}
              onClearChat={handleClearChat}
              selectedTheme={selectedTheme}
            />
          </div>
        </div>
      </main>

      {/* Footer credits and copyright markers */}
      <footer className="border-t border-slate-200 bg-white mt-12 py-6 text-center text-[11px] text-slate-400 font-mono">
        <div>NotebookLM automation engine is powered by Google Gemini 3.5 Flash Model capabilities.</div>
        <div className="mt-1">© 2026 AI Studio Build. Under Apache-2.0 License.</div>
      </footer>
    </div>
  );
}
