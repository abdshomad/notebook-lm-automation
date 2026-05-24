/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { InfographicData, InfographicItem } from "../types";
import { ColorTheme } from "../data";
import * as Icons from "lucide-react";
import { Download, LayoutGrid, Layers, RefreshCw, BarChart2, Star, CheckSquare } from "lucide-react";

interface InfographicsPanelProps {
  data: InfographicData;
  selectedTheme: ColorTheme;
  onUpdateInfographic: (newData: InfographicData) => void;
}

// Dynamically reference Lucide icons by name
export function DynamicIcon({ name, className = "w-5 h-5" }: { name?: string; className?: string }) {
  if (!name) return <Icons.Activity className={className} />;
  const resolved = (Icons as any)[name];
  if (resolved) {
    return React.createElement(resolved, { className });
  }
  return <Icons.Activity className={className} />;
}

export function InfographicsPanel({ data, selectedTheme, onUpdateInfographic }: InfographicsPanelProps) {
  const [activeTab, setActiveTab] = useState<'visual' | 'data'>('visual');

  if (!data) {
    return (
      <div className="p-8 text-center bg-slate-50 border border-slate-200 rounded-2xl text-slate-400">
        No infographic data available. Generate an analysis from deep research.
      </div>
    );
  }

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `notebooklm_infographic_${data.type}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleUpdateItemDescription = (index: number, val: string) => {
    const updatedItems = [...data.items];
    updatedItems[index] = { ...updatedItems[index], description: val };
    onUpdateInfographic({ ...data, items: updatedItems });
  };

  const handleUpdateItemTitle = (index: number, val: string) => {
    const updatedItems = [...data.items];
    updatedItems[index] = { ...updatedItems[index], title: val };
    onUpdateInfographic({ ...data, items: updatedItems });
  };

  const handleUpdateItemValue = (index: number, val: string) => {
    const updatedItems = [...data.items];
    updatedItems[index] = { ...updatedItems[index], value: val };
    onUpdateInfographic({ ...data, items: updatedItems });
  };

  const statusColors = (status?: string) => {
    switch (status) {
      case "success": return "bg-emerald-500/10 text-emerald-500 border border-emerald-500/25";
      case "warning": return "bg-amber-500/10 text-amber-500 border border-amber-500/25";
      case "info": return "bg-sky-500/10 text-sky-500 border border-sky-500/25";
      default: return "bg-slate-500/10 text-slate-400 border border-slate-500/20";
    }
  };

  return (
    <div className="space-y-6" id="infographics-view">
      {/* Header controls */}
      <div className="flex flex-wrap justify-between items-center gap-3 bg-slate-900 text-white rounded-xl p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-violet-500 text-white font-bold text-xs px-2.5 py-1 rounded-md uppercase tracking-wider font-mono">
            Infographic
          </div>
          <span className="text-sm font-medium text-slate-300">
            Structure: {data.type.toUpperCase()} • Interactive Sandbox
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-slate-800 p-1 rounded-lg text-xs" id="sandbox-tabs">
            <button
              onClick={() => setActiveTab('visual')}
              className={`px-3 py-1 rounded-md transition-all font-semibold ${
                activeTab === 'visual' ? "bg-violet-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Visual Map
            </button>
            <button
              onClick={() => setActiveTab('data')}
              className={`px-3 py-1 rounded-md transition-all font-semibold ${
                activeTab === 'data' ? "bg-violet-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Data Content
            </button>
          </div>
          <button
            onClick={handleExportJSON}
            className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-xs text-violet-400 border border-slate-700 px-3 py-1.5 rounded-lg transition-all font-semibold"
          >
            <Download className="w-3.5 h-3.5" />
            Export Data
          </button>
        </div>
      </div>

      {activeTab === 'visual' ? (
        <div
          id="infographic-canvas"
          className={`rounded-2xl p-6 sm:p-10 slide-shadow transition-all selection:bg-amber-500/20 ${selectedTheme.bg} ${selectedTheme.cardBg}`}
        >
          {/* Main Visual metadata */}
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <h3 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight">
              {data.title}
            </h3>
            <p className="text-xs sm:text-sm opacity-75 font-sans leading-relaxed">
              {data.description}
            </p>
            <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-amber-500 mx-auto my-3 rounded-full" />
          </div>

          {/* Type-Specific High-Fidelity Layout Renders */}

          {/* 1. CHRONOLOGICAL TIMELINE */}
          {data.type === "timeline" && (
            <div className="relative space-y-8 max-w-3xl mx-auto py-4">
              {/* Connector tracking line */}
              <div className="absolute left-[27px] sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-600 via-amber-500 to-violet-900 opacity-30 transform sm:-translate-x-1/2" />

              {data.items.slice(0, 10).map((item, index) => {
                const isEven = index % 2 === 0;
                return (
                  <div
                    key={item.id}
                    className={`relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 w-full ${
                      isEven ? "sm:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Visual Bullet Connector Card */}
                    <div className="relative sm:w-[45%] bg-white/5 border border-white/10 hover:border-violet-500/40 p-5 rounded-2xl transition-all shadow-sm">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-lg bg-violet-600/10 text-violet-400 shrink-0">
                          <DynamicIcon name={item.iconName} className="w-5 h-5 text-amber-500" />
                        </div>
                        <div>
                          <input
                            type="text"
                            value={item.title}
                            onChange={(e) => handleUpdateItemTitle(index, e.target.value)}
                            className="font-display font-bold text-sm bg-transparent border-b border-transparent focus:border-amber-500 focus:outline-none w-full"
                          />
                          {item.value && (
                            <span className="text-[10px] font-mono bg-white/10 text-amber-400 px-1.5 py-0.5 rounded font-bold">
                              {item.value}
                            </span>
                          )}
                        </div>
                      </div>
                      <textarea
                        rows={2}
                        value={item.description}
                        onChange={(e) => handleUpdateItemDescription(index, e.target.value)}
                        className="text-xs opacity-80 leading-relaxed font-sans bg-transparent w-full resize-none focus:outline-none"
                      />
                    </div>

                    {/* Timeline Center Bullet Ring */}
                    <div className="absolute left-3.5 sm:left-1/2 w-8 h-8 rounded-full border-2 border-amber-500 bg-slate-900 z-10 flex items-center justify-center transform -translate-x-1/2">
                      <span className="text-[10px] font-mono font-bold text-amber-500">
                        {index + 1}
                      </span>
                    </div>

                    {/* Empty placeholder column to align timeline */}
                    <div className="sm:w-[45%] hidden sm:block" />
                  </div>
                );
              })}
            </div>
          )}

          {/* 2. KEY METRICS BENTO DASHBOARD */}
          {data.type === "metrics" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto pt-2">
              {data.items.map((item, index) => {
                const percent = item.percentage ?? 65;
                const circumference = 2 * Math.PI * 18;
                const strokeDashoffset = circumference - (percent / 100) * circumference;

                return (
                  <div
                    key={item.id}
                    className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500/30 transition-all flex flex-col justify-between space-y-4"
                  >
                    <div className="flex justify-between items-start">
                      <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/20">
                        <DynamicIcon name={item.iconName} className="w-5 h-5 text-amber-400" />
                      </div>
                      <div className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded ${statusColors(item.status)}`}>
                        {item.status || "active"}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-baseline gap-2">
                        <input
                          type="text"
                          value={item.value || "85%"}
                          onChange={(e) => handleUpdateItemValue(index, e.target.value)}
                          className="text-3xl sm:text-4xl font-display font-extrabold text-amber-500 bg-transparent focus:outline-none min-w-[50%] w-auto"
                        />
                        {item.metricLabel && (
                          <span className="text-[11px] text-slate-400 font-mono italic">
                            ({item.metricLabel})
                          </span>
                        )}
                      </div>
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => handleUpdateItemTitle(index, e.target.value)}
                        className="font-bold text-xs bg-transparent border-b border-transparent focus:border-amber-500 focus:outline-none w-full"
                      />
                    </div>

                    {/* Progress Visual component: SVG Ring or horizontal meter bar */}
                    <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-4">
                      <textarea
                        rows={3}
                        value={item.description}
                        onChange={(e) => handleUpdateItemDescription(index, e.target.value)}
                        className="text-[11px] opacity-75 leading-relaxed font-sans w-full bg-transparent resize-none focus:outline-none"
                      />

                      {/* circular meter progress */}
                      <div className="shrink-0 relative w-12 h-12 flex items-center justify-center">
                        <svg className="w-12 h-12 transform -rotate-90">
                          <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="3" className="text-white/10" fill="transparent" />
                          <circle
                            cx="24"
                            cy="24"
                            r="18"
                            stroke="currentColor"
                            strokeWidth="3"
                            className="text-amber-500"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap="round"
                            fill="transparent"
                          />
                        </svg>
                        <span className="absolute text-[8px] font-mono font-bold">{percent}%</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* 3. STEP BY STEP PROCESS MAP */}
          {data.type === "process" && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-5xl mx-auto pt-2">
              {data.items.slice(0, 4).map((item, index) => (
                <div key={item.id} className="relative flex flex-col h-full">
                  <div className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500/30 transition-all flex flex-col justify-between h-full space-y-4 relative">
                    {/* Badge stage index */}
                    <div className="absolute top-4 right-4 bg-violet-600/10 text-violet-400 font-mono text-xs px-2 py-0.5 rounded border border-violet-500/20 uppercase tracking-widest font-bold">
                      Stage 0{index + 1}
                    </div>

                    <div className="space-y-2">
                      <div className="p-2.5 rounded-xl bg-violet-600/10 text-violet-400 border border-violet-500/10 w-fit">
                        <DynamicIcon name={item.iconName} className="w-5 h-5 text-violet-400" />
                      </div>
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => handleUpdateItemTitle(index, e.target.value)}
                        className="font-display font-extrabold text-sm block bg-transparent border-b border-transparent focus:border-amber-500 focus:outline-none w-full"
                      />
                    </div>

                    <textarea
                      rows={4}
                      value={item.description}
                      onChange={(e) => handleUpdateItemDescription(index, e.target.value)}
                      className="text-xs opacity-80 leading-relaxed font-sans grow w-full bg-transparent resize-none focus:outline-none"
                    />

                    {item.value && (
                      <div className="text-[10px] font-mono text-amber-550 border-t border-white/5 pt-2 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        <span>Action Trigger: {item.value}</span>
                      </div>
                    )}
                  </div>

                  {/* Desktop Chevron connector pointers */}
                  {index < 3 && (
                    <div className="hidden md:absolute md:top-1/2 md:-right-3 md:-translate-y-1/2 md:z-10 text-amber-500/40 font-bold bg-slate-950 p-1 rounded-full border border-white/10 pointer-events-none">
                      <Icons.ChevronRight className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* 4. EVALUATION COMPARISON MATRIX */}
          {data.type === "comparison" && (
            <div className="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-2xl overflow-hidden pt-2">
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-xs text-amber-500 font-mono tracking-wider font-bold">
                      {(data.comparison?.headers || ["Criteria", "Industry Baseline", "Deep Research Target"]).map((head, i) => (
                        <th key={i} className="p-4 sm:p-5 uppercase">{head}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {(data.comparison?.rows || [
                      { label: "Execution Efficiency", values: ["Lagging", "Optimal Edge Execution"] },
                      { label: "Deployment Security Vector", values: ["Symmetrical Faulty", "End-to-End Cryptography Mode"] }
                    ]).map((row, rIndex) => (
                      <tr key={rIndex} className="hover:bg-whiteScale/5 transition-all">
                        <td className="p-4 sm:p-5 text-xs font-bold text-slate-100 font-display">{row.label}</td>
                        {row.values.map((val, vIndex) => (
                          <td key={vIndex} className="p-4 sm:p-5 text-xs font-sans opacity-85">
                            {val}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Data Sandbox list editing panel directly */
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="border-b border-slate-100 pb-2">
            <h4 className="font-display font-bold text-slate-800 text-sm">Sandbox Media Properties</h4>
            <p className="text-xs text-slate-400">Instantly refine values, icons, and status labels inside the infographic state.</p>
          </div>

          <div className="space-y-3" id="nodes-sandbox-list">
            {data.items.map((node, index) => (
              <div key={node.id} className="p-4 bg-slate-50 border border-slate-150 rounded-xl grid grid-cols-1 md:grid-cols-4 gap-3 items-center">
                <div>
                  <div className="text-[10px] font-mono text-slate-400 mb-1 font-bold">Node Name (Title)</div>
                  <input
                    type="text"
                    value={node.title}
                    id={`n-title-${index}`}
                    onChange={(e) => handleUpdateItemTitle(index, e.target.value)}
                    className="w-full text-xs font-semibold bg-white border border-slate-200 rounded p-1.5 focus:outline-none"
                  />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-400 mb-1 font-bold">Statistic Callout</div>
                  <input
                    type="text"
                    value={node.value || ""}
                    id={`n-val-${index}`}
                    onChange={(e) => handleUpdateItemValue(index, e.target.value)}
                    placeholder="e.g. 98.4% or Step 2"
                    className="w-full text-xs bg-white border border-slate-200 rounded p-1.5 focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <div className="text-[10px] font-mono text-slate-400 mb-1 font-bold">Narrative Description</div>
                  <input
                    type="text"
                    id={`n-desc-${index}`}
                    value={node.description}
                    onChange={(e) => handleUpdateItemDescription(index, e.target.value)}
                    className="w-full text-xs bg-white border border-slate-200 rounded p-1.5 focus:outline-none"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
