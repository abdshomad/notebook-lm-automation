/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { SAMPLE_RESEARCH_DOCS, SampleResearch } from "../data";
import { FileText, Sparkles, Sliders, Play, TrendingUp, Compass, BookOpen, Clock } from "lucide-react";

interface ResearchInputProps {
  onAnalyze: (config: {
    documentText: string;
    slideCount: number;
    audience: string;
    infographicType: 'timeline' | 'metrics' | 'process' | 'comparison';
  }) => void;
  isLoading: boolean;
}

export function ResearchInput({ onAnalyze, isLoading }: ResearchInputProps) {
  const [documentText, setDocumentText] = useState("");
  const [selectedSampleId, setSelectedSampleId] = useState("");
  const [slideCount, setSlideCount] = useState(8);
  const [audience, setAudience] = useState("General Keynote");
  const [infographicType, setInfographicType] = useState<'timeline' | 'metrics' | 'process' | 'comparison'>("timeline");
  const [isDragOver, setIsDragOver] = useState(false);

  const handleSelectSample = (sampleId: string) => {
    setSelectedSampleId(sampleId);
    if (sampleId) {
      const sample = SAMPLE_RESEARCH_DOCS.find(s => s.id === sampleId);
      if (sample) {
        setDocumentText(sample.text);
      }
    } else {
      setDocumentText("");
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setDocumentText(event.target.result as string);
          setSelectedSampleId(""); // reset sample select
        }
      };
      reader.readAsText(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setDocumentText(event.target.result as string);
          setSelectedSampleId("");
        }
      };
      reader.readAsText(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!documentText.trim()) return;
    onAnalyze({
      documentText,
      slideCount,
      audience,
      infographicType
    });
  };

  return (
    <div id="research-input-container" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-violet-100 rounded-lg text-violet-700">
          <Sparkles className="w-5 h-5" id="sparkle-icon" />
        </div>
        <div>
          <h2 className="font-display font-semibold text-lg text-slate-800" id="input-title">
            Source Research Document
          </h2>
          <p className="text-xs text-slate-500" id="input-subtitle">
            Provide the Deep Research text to power slide and infographic structures
          </p>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-xs font-medium text-slate-700 mb-2" id="sample-label">
          Quick Start with Sample Deep Research:
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" id="grid-samples">
          {SAMPLE_RESEARCH_DOCS.map((sample) => (
            <button
              key={sample.id}
              onClick={() => handleSelectSample(sample.id)}
              type="button"
              id={`btn-sample-${sample.id}`}
              className={`p-3 text-left rounded-xl border transition-all text-xs flex flex-col justify-between h-24 ${
                selectedSampleId === sample.id
                  ? "border-violet-600 bg-violet-50/50 text-violet-900 shadow-sm"
                  : "border-slate-200 hover:border-slate-300 bg-slate-50 text-slate-700"
              }`}
            >
              <div className="font-semibold line-clamp-1">{sample.title}</div>
              <div className="text-[10px] text-slate-400 font-mono mt-1 uppercase tracking-wider">{sample.category}</div>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" id="analysis-form">
        <div className="relative">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`transition-all rounded-xl border-2 border-dashed p-4 ${
              isDragOver
                ? "border-violet-500 bg-violet-50/20"
                : "border-slate-200 hover:border-slate-300"
            }`}
          >
            <textarea
              className="w-full h-44 text-sm font-sans focus:outline-none bg-transparent placeholder-slate-400 custom-scrollbar resize-none"
              placeholder="Paste your deep research study, clinical trials summary, technology audit, or project transcripts here..."
              value={documentText}
              id="raw-text-area"
              required
              onChange={(e) => {
                setDocumentText(e.target.value);
                setSelectedSampleId(""); // reset sample selector
              }}
            />
            <div className="flex justify-between items-center mt-2 border-t border-slate-100 pt-2 text-xs text-slate-500">
              <span id="char-counter">{documentText.length.toLocaleString()} characters</span>
              <label className="cursor-pointer text-violet-600 hover:text-violet-700 font-medium flex items-center gap-1">
                <FileText className="w-3.5 h-3.5" />
                Upload .txt / .md
                <input
                  type="file"
                  accept=".txt,.md"
                  id="file-upload-input"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Configuration sliders */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-4" id="sliders-panel">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
              <Sliders className="w-3.5 h-3.5 text-slate-500" /> Slides Count
            </label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="4"
                max="12"
                id="slide-count-slider"
                value={slideCount}
                onChange={(e) => setSlideCount(Number(e.target.value))}
                className="w-full accent-violet-600 cursor-pointer"
              />
              <span className="text-xs font-semibold bg-white border border-slate-200 px-2.5 py-1 rounded-md min-w-[32px] text-center text-slate-800">
                {slideCount}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">Recommended size: 5 to 10 slides</p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-slate-500" /> Target Audience
            </label>
            <select
              value={audience}
              id="audience-selector"
              onChange={(e) => setAudience(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-violet-500"
            >
              <option value="Executive C-Suite">Executive C-Suite (High level)</option>
              <option value="Technical/R&D Team">Technical / R-D Team (Technical detail)</option>
              <option value="General Keynote">General Keynote (Engaging & broad)</option>
              <option value="Board Directors">Board Directors (Governance/Strategic)</option>
              <option value="Sales & Customer Pitch">Sales & Client Pitch</option>
            </select>
            <p className="text-[10px] text-slate-400 mt-1">Tailors tone & bullet complexity</p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-slate-500" /> Infographic Visual
            </label>
            <select
              value={infographicType}
              id="infographic-type-selector"
              onChange={(e) => setInfographicType(e.target.value as any)}
              className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-violet-500"
            >
              <option value="timeline">Chronological Timeline & Milestones</option>
              <option value="metrics">Key Metrics Dashboard / Bento</option>
              <option value="process">Step-by-Step Action Process Map</option>
              <option value="comparison">Evaluation Comparison Matrix</option>
            </select>
            <p className="text-[10px] text-slate-400 mt-1">Select best layout to represent data</p>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading || !documentText.trim()}
          id="btn-analyze-submit"
          className="w-full bg-violet-600 hover:bg-violet-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-sm font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm shadow-violet-200 active:scale-[0.99]"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Automating Creation with Gemini AI...
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-white" />
              Generate Automation Deck & Infographics
            </>
          )}
        </button>
      </form>
    </div>
  );
}
