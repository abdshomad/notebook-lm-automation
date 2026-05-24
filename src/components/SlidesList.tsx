/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Slide } from "../types";
import { ColorTheme } from "../data";
import { ChevronLeft, ChevronRight, Layout, Trash2, Plus, Download, Edit2, Check, Sparkles } from "lucide-react";

interface SlidesListProps {
  slides: Slide[];
  selectedTheme: ColorTheme;
  onUpdateSlides: (newSlides: Slide[]) => void;
}

export function SlidesList({ slides, selectedTheme, onUpdateSlides }: SlidesListProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isEditing, setIsEditing] = useState<string | null>(null); // track current field being edited [field-index] e.g. "title"

  if (!slides || slides.length === 0) {
    return (
      <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 text-slate-400">
        No slides generated yet. Provide deep research above.
      </div>
    );
  }

  const currentSlide = slides[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : slides.length - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev < slides.length - 1 ? prev + 1 : 0));
  };

  // Modify specific slide fields
  const handleUpdateField = (key: keyof Slide, value: any) => {
    const updated = slides.map((slide, idx) => {
      if (idx === activeIndex) {
        return { ...slide, [key]: value };
      }
      return slide;
    });
    onUpdateSlides(updated);
  };

  // Modify specific bullet
  const handleUpdateBullet = (bIndex: number, text: string) => {
    const updatedBullets = [...currentSlide.bullets];
    updatedBullets[bIndex] = text;
    handleUpdateField("bullets", updatedBullets);
  };

  const handleDeleteSlide = () => {
    if (slides.length <= 1) return;
    const updated = slides.filter((_, idx) => idx !== activeIndex);
    onUpdateSlides(updated);
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  const handleAddSlide = () => {
    const newSlide: Slide = {
      id: `slide_${Date.now()}`,
      title: "New Automated Insight",
      subtitle: "Additional concept analyzed from deep study context.",
      bullets: [
        "Synthesized research key takeaway 1.",
        "Synthesized research key takeaway 2.",
        "Add empirical metric benchmarks if applicable."
      ],
      layout: "split",
      speakerNotes: "Provide talking points guiding of this specific slide."
    };
    const updated = [...slides];
    updated.splice(activeIndex + 1, 0, newSlide);
    onUpdateSlides(updated);
    setActiveIndex(activeIndex + 1);
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(slides, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `notebooklm_presentation_deck.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Pre-defined layout switch labels
  const layouts: { id: Slide["layout"]; label: string }[] = [
    { id: "hero", label: "Hero Display" },
    { id: "split", label: "Split Columns" },
    { id: "grid", label: "Matrix Grid" },
    { id: "metric", label: "Metric Spotlight" }
  ];

  return (
    <div id="slides-workspace" className="space-y-6">
      <div className="flex justify-between items-center bg-slate-900 text-white rounded-xl p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-amber-500 text-slate-950 font-bold text-xs px-2.5 py-1 rounded-md uppercase tracking-wider font-mono">
            Deck Editor
          </div>
          <span className="text-sm font-medium text-slate-300">
            {slides.length} slides generated • Audience: Customized
          </span>
        </div>
        <button
          onClick={handleExportJSON}
          className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-xs text-amber-400 font-semibold border border-slate-700 px-3 py-1.5 rounded-lg transition-all"
        >
          <Download className="w-3.5 h-3.5" />
          Export JSON
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Hand: Thumbnail Navigation rail */}
        <div className="lg:col-span-3 space-y-2 max-h-[480px] overflow-y-auto custom-scrollbar pr-1 hidden lg:block" id="thumbnails-rail">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest pl-1 mb-2 flex items-center justify-between">
            <span>Slide Deck Index</span>
            <button
              onClick={handleAddSlide}
              className="text-violet-600 hover:text-violet-700 p-1 bg-violet-50 rounded"
              title="Add a slide"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => setActiveIndex(idx)}
              className={`w-full text-left p-3 rounded-xl border transition-all flex items-start gap-2.5 ${
                idx === activeIndex
                  ? "border-violet-600 bg-violet-50/70 shadow-sm"
                  : "border-slate-200 bg-white hover:bg-slate-50"
              }`}
            >
              <span className="text-xs font-mono font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                #{idx + 1}
              </span>
              <div className="truncate">
                <div className="text-xs font-semibold text-slate-800 truncate">{slide.title || "Untitled slide"}</div>
                <div className="text-[10px] text-slate-400 truncate mt-0.5 font-mono">{slide.layout} layout</div>
              </div>
            </button>
          ))}
        </div>

        {/* Center Canvas: 16:9 interactive slide card */}
        <div className="lg:col-span-9 space-y-4">
          <div className="relative">
            {/* The Actual Slide Sandbox bounded in nice widescreen style */}
            <div
              id="presentation-canvas"
              className={`aspect-[16/9] w-full rounded-2xl p-8 sm:p-12 flex flex-col justify-between slide-shadow transition-all duration-300 relative overflow-hidden ${selectedTheme.bg} ${selectedTheme.cardBg}`}
            >
              {/* Background ambient accents inside presentation frame */}
              <div className="absolute top-0 right-0 w-44 h-44 bg-violet-500/10 rounded-full filter blur-2xl pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-amber-500/10 rounded-full filter blur-2xl pointer-events-none" />

              {/* Upper Header: Navigation index */}
              <div className="flex justify-between items-center border-b border-white/10 pb-4 font-mono text-[11px] tracking-wider uppercase opacity-85">
                <span className="font-semibold text-amber-500">NotebookLM Slide Deck #0{activeIndex + 1}</span>
                <span className="px-2 py-0.5 rounded bg-white/10 font-mono text-xs">
                  {currentSlide.layout}
                </span>
              </div>

              {/* Central Content depending on Layout */}
              <div className="grow my-6 flex flex-col justify-center">
                {currentSlide.layout === "hero" && (
                  <div className="text-center space-y-4 max-w-2xl mx-auto">
                    <input
                      type="text"
                      value={currentSlide.title}
                      onChange={(e) => handleUpdateField("title", e.target.value)}
                      className="text-2xl sm:text-4xl font-display font-extrabold text-center block w-full bg-transparent focus:outline-none focus:border-b focus:border-amber-500 truncate"
                    />
                    <input
                      type="text"
                      className="text-sm sm:text-lg opacity-80 font-sans block w-full text-center bg-transparent focus:outline-none focus:border-b focus:border-amber-500 mt-2"
                      value={currentSlide.subtitle}
                      onChange={(e) => handleUpdateField("subtitle", e.target.value)}
                    />
                    <div className="w-16 h-1 bg-amber-500 mx-auto my-4 rounded-full" />
                    <div className="space-y-1.5 text-xs text-center opacity-90 leading-relaxed italic max-w-lg mx-auto">
                      {currentSlide.bullets.map((b, bIdx) => (
                        <input
                          key={bIdx}
                          type="text"
                          className="bg-transparent tracking-wide text-center block w-full focus:outline-none"
                          value={b}
                          onChange={(e) => handleUpdateBullet(bIdx, e.target.value)}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {currentSlide.layout === "split" && (
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center">
                    <div className="sm:col-span-5 space-y-3">
                      <input
                        type="text"
                        value={currentSlide.title}
                        onChange={(e) => handleUpdateField("title", e.target.value)}
                        className="text-xl sm:text-2xl font-display font-bold w-full bg-transparent focus:outline-none border-b border-transparent focus:border-amber-500"
                      />
                      <input
                        type="text"
                        value={currentSlide.subtitle}
                        onChange={(e) => handleUpdateField("subtitle", e.target.value)}
                        className="text-xs sm:text-sm text-slate-400 font-sans w-full bg-transparent focus:outline-none"
                      />
                      <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] sm:text-xs text-amber-500 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 shrink-0" />
                        <span>Empirical insight mapped directly from source literature context.</span>
                      </div>
                    </div>
                    <div className="sm:col-span-7 space-y-3">
                      <div className="text-xs uppercase font-mono tracking-wider text-amber-500 font-bold">Key Focus Takeaways</div>
                      <div className="space-y-2">
                        {currentSlide.bullets.map((b, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                            <textarea
                              rows={2}
                              className="bg-transparent w-full resize-none focus:outline-none leading-relaxed text-xs p-1 rounded hover:bg-white/5 focus:bg-white/10"
                              value={b}
                              onChange={(e) => handleUpdateBullet(bIdx, e.target.value)}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {currentSlide.layout === "grid" && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <div className="space-y-1 w-full">
                        <input
                          type="text"
                          value={currentSlide.title}
                          onChange={(e) => handleUpdateField("title", e.target.value)}
                          className="text-xl sm:text-2xl font-display font-bold block w-full bg-transparent focus:outline-none"
                        />
                        <input
                          type="text"
                          value={currentSlide.subtitle}
                          onChange={(e) => handleUpdateField("subtitle", e.target.value)}
                          className="text-xs sm:text-sm block text-slate-400 w-full bg-transparent focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                      {currentSlide.bullets.map((b, bIdx) => (
                        <div key={bIdx} className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-amber-500/40 transition-all flex flex-col justify-between min-h-[90px]">
                          <div className="text-[10px] font-mono tracking-wider " id={`cat-${bIdx}`}>Insight Point #{bIdx + 1}</div>
                          <textarea
                            rows={3}
                            className="bg-transparent text-[11px] sm:text-xs w-full resize-none focus:outline-none leading-relaxed mt-1"
                            value={b}
                            onChange={(e) => handleUpdateBullet(bIdx, e.target.value)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {currentSlide.layout === "metric" && (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    <div className="md:col-span-5 text-center p-4 bg-white/5 border border-white/10 rounded-2xl">
                      <input
                        type="text"
                        value={currentSlide.metric?.value || "84%"}
                        onChange={(e) => {
                          const met = currentSlide.metric || { value: "84%", label: "Satisfaction Level" };
                          handleUpdateField("metric", { ...met, value: e.target.value });
                        }}
                        className="text-4xl sm:text-6xl font-display font-extrabold text-amber-500 bg-transparent text-center focus:outline-none block w-full"
                      />
                      <input
                        type="text"
                        value={currentSlide.metric?.label || "Key Performance Metric"}
                        onChange={(e) => {
                          const met = currentSlide.metric || { value: "84%", label: "Satisfaction Level" };
                          handleUpdateField("metric", { ...met, label: e.target.value });
                        }}
                        className="text-xs tracking-wide uppercase font-mono text-slate-400 bg-transparent text-center focus:outline-none block w-full mt-2"
                      />
                    </div>
                    <div className="md:col-span-7 space-y-3">
                      <input
                        type="text"
                        value={currentSlide.title}
                        onChange={(e) => handleUpdateField("title", e.target.value)}
                        className="text-lg sm:text-2xl font-display font-bold w-full bg-transparent focus:outline-none"
                      />
                      <p className="text-xs sm:text-sm text-slate-400 font-sans">{currentSlide.subtitle}</p>
                      <div className="space-y-2 mt-4">
                        {currentSlide.bullets.map((b, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                            <input
                              type="text"
                              className="bg-transparent text-xs w-full focus:outline-none"
                              value={b}
                              onChange={(e) => handleUpdateBullet(bIdx, e.target.value)}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Lower footer: Slide counter pagination */}
              <div className="flex justify-between items-center text-[10px] sm:text-xs font-mono opacity-80 border-t border-white/10 pt-4">
                <span>Created with NotebookLM Workspace Automation</span>
                <span>Slide {activeIndex + 1} of {slides.length}</span>
              </div>
            </div>
          </div>

          {/* Quick Actions Panel directly under widescreen card */}
          <div className="flex flex-wrap justify-between items-center gap-3 bg-white border border-slate-100 p-3 rounded-xl shadow-sm">
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                id="btn-slide-prev"
                className="p-2 border border-slate-200 hover:border-slate-350 bg-white rounded-lg hover:bg-slate-50 transition-all text-slate-700 active:scale-[0.95]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-semibold text-slate-600 font-mono">
                {activeIndex + 1} / {slides.length}
              </span>
              <button
                onClick={handleNext}
                id="btn-slide-next"
                className="p-2 border border-slate-200 hover:border-slate-350 bg-white rounded-lg hover:bg-slate-50 transition-all text-slate-700 active:scale-[0.95]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                <Layout className="w-3.5 h-3.5" /> Layout:
              </span>
              <div className="flex bg-slate-100 p-1 rounded-lg">
                {layouts.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => handleUpdateField("layout", l.id)}
                    className={`text-[10px] font-semibold px-2 py-1 rounded-md transition-all ${
                      currentSlide.layout === l.id
                        ? "bg-white text-violet-700 shadow-sm"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handleAddSlide}
                id="btn-slide-add"
                className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-violet-50 hover:bg-violet-100 text-violet-700 rounded-lg transition-all"
              >
                <Plus className="w-3.5 h-3.5" /> Slide
              </button>
              <button
                onClick={handleDeleteSlide}
                disabled={slides.length <= 1}
                id="btn-slide-delete"
                className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-red-50 hover:bg-red-100 text-red-650 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                title="Delete this slide"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          </div>

          {/* Interactive Speaker Notes Panel */}
          <div className="bg-slate-50 border border-slate-250 p-4 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 uppercase tracking-widest border-b border-slate-150 pb-2">
              <span>Presenter Speaker Notes (Editable)</span>
              <span className="text-[10px] text-slate-400 lowercase font-normal italic">Double-check guidance before presenting</span>
            </div>
            <textarea
              id="speaker-notes-area"
              rows={3}
              value={currentSlide.speakerNotes || "Write dynamic speaker guidance to assist talking loops here..."}
              onChange={(e) => handleUpdateField("speakerNotes", e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs text-slate-700 text-justify focus:outline-none focus:ring-1 focus:ring-violet-500 placeholder-slate-400"
              placeholder="Provide speaker explanations..."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
