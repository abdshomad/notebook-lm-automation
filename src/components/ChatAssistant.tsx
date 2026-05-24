/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { ChatMessage, Slide, InfographicData } from "../types";
import { ColorTheme } from "../data";
import { Send, Sparkles, RefreshCw, MessageSquare, BookOpen, RotateCcw } from "lucide-react";

interface ChatAssistantProps {
  messages: ChatMessage[];
  documentText: string;
  currentSlides: Slide[];
  currentInfographic: InfographicData;
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  onClearChat: () => void;
  selectedTheme: ColorTheme;
}

export function ChatAssistant({
  messages,
  documentText,
  currentSlides,
  currentInfographic,
  onSendMessage,
  isLoading,
  onClearChat,
  selectedTheme
}: ChatAssistantProps) {
  const [inputText, setInputText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText);
    setInputText("");
  };

  const PROMPT_SUGGESTIONS = [
    { text: "Translate the slide deck to Spanish", label: "Translate to Spanish" },
    { text: "Add a new slide about security compliance", label: "Add slide" },
    { text: "Rewrite slide 1 with a high-impact technical tone", label: "Scientific Tone" },
    { text: "Regenerate the infographic to have 2 more key metric indicators", label: "Expand Infographic" }
  ];

  const isMinimalism = selectedTheme.id === "minimalism";
  const isDarkTheme = selectedTheme.id === "cosmic" || selectedTheme.id === "tech";

  // Class variations mapping Clean Minimalism and classic styles
  const containerClass = isMinimalism
    ? "bg-white text-slate-800 border-slate-200 shadow-xl shadow-slate-100/50 flex flex-col h-[600px]"
    : isDarkTheme
    ? "bg-slate-900 text-slate-100 border-slate-800 rounded-2xl flex flex-col h-[600px] shadow-lg"
    : "bg-white text-slate-800 border-slate-200 rounded-2xl flex flex-col h-[600px] shadow-md shadow-slate-100";

  const headerBorderClass = isMinimalism ? "border-slate-100" : isDarkTheme ? "border-slate-800" : "border-slate-100";
  const headerTextClass = isMinimalism ? "text-slate-800" : isDarkTheme ? "text-white" : "text-slate-800";
  const headerSubtitleClass = isMinimalism ? "text-slate-400" : isDarkTheme ? "text-slate-400" : "text-slate-500";
  
  const threadBgClass = isMinimalism ? "bg-[#fafafa]/40" : isDarkTheme ? "bg-slate-900" : "bg-white";
  const bubbleUserClass = isMinimalism ? "bg-indigo-600 text-white rounded-tr-none" : "bg-violet-600 text-white rounded-tr-none";
  const bubbleAssistantClass = isMinimalism
    ? "bg-white border border-slate-200/70 text-slate-700 rounded-tl-none font-sans shadow-sm"
    : isDarkTheme
    ? "bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-none font-sans"
    : "bg-slate-50 border border-slate-200 text-slate-700 rounded-tl-none font-sans";

  const chipsContainerClass = isMinimalism ? "bg-slate-50/40 border-slate-100" : isDarkTheme ? "bg-slate-950/40 border-slate-800/50" : "bg-slate-100/50 border-slate-200/50";
  const chipClass = isMinimalism
    ? "bg-white hover:bg-slate-50 border-slate-250 text-slate-600 hover:text-indigo-600 hover:border-indigo-200"
    : isDarkTheme
    ? "bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300"
    : "bg-white hover:bg-slate-50 border-slate-200 text-slate-650";

  const inputContainerClass = isMinimalism ? "bg-white border-slate-200/85" : isDarkTheme ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200";
  const inputClass = isMinimalism
    ? "bg-white border-slate-200 text-slate-800 placeholder-slate-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
    : isDarkTheme
    ? "bg-slate-900 border-slate-800 text-slate-200 placeholder-slate-500 focus:ring-1 focus:ring-violet-500"
    : "bg-white border-slate-200 text-slate-850 placeholder-slate-400 focus:ring-1 focus:ring-violet-500";

  const buttonClass = isMinimalism
    ? "bg-indigo-600 hover:bg-indigo-700 text-white"
    : "bg-violet-600 hover:bg-violet-700 text-white";

  const accentColorClass = isMinimalism ? "text-indigo-600" : "text-violet-400";
  const pulseDotClass = isMinimalism ? "bg-indigo-500" : "bg-violet-500";

  return (
    <div id="notebooklm-chat-sidebar" className={`${containerClass} border rounded-2xl`}>
      {/* Sidebar Header */}
      <div className={`p-4 border-b ${headerBorderClass} flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${pulseDotClass} animate-pulse`} />
          <div>
            <h3 className={`font-display font-semibold text-sm tracking-wide ${headerTextClass} flex items-center gap-1.5`}>
              <MessageSquare className={`w-4 h-4 ${isMinimalism ? "text-indigo-600" : isDarkTheme ? "text-violet-400" : "text-violet-600"}`} />
              NotebookLM Companion
            </h3>
            <p className={`text-[10px] ${headerSubtitleClass}`}>Collaborate & refine media via AI chat</p>
          </div>
        </div>

        <button
          onClick={onClearChat}
          title="Reset chat logs"
          id="btn-clear-chat"
          className={`${isMinimalism || !isDarkTheme ? "text-slate-400 hover:text-slate-700 hover:bg-slate-100" : "text-slate-400 hover:text-white hover:bg-slate-800"} p-1.5 rounded-lg transition-all`}
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Chat Thread Messages Box */}
      <div className={`grow overflow-y-auto custom-scrollbar p-4 space-y-4 text-xs ${threadBgClass}`} ref={scrollRef}>
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
            <div className={`p-3 ${isMinimalism ? "bg-indigo-50/50 border-indigo-100/50" : "bg-slate-800 border-slate-700"} rounded-full border`}>
              <Sparkles className={`w-6 h-6 ${isMinimalism ? "text-indigo-650" : "text-violet-400"} animate-pulse`} id="empty-sparkle" />
            </div>
            <div id="empty-chat-instructions">
              <p className={`font-semibold ${isMinimalism ? "text-slate-800" : "text-slate-300"}`}>Your NotebookLM Assistant is online</p>
              <p className="text-[11px] text-slate-450 mt-1 max-w-xs justify-center text-center leading-relaxed">
                Ask questions about your research source, or type layout redesign instructions like:
              </p>
              <div className={`mt-3 p-2.5 ${isMinimalism ? "bg-slate-50 border-slate-150" : "bg-slate-950 border-slate-800/80"} border rounded-xl text-[10px] font-mono text-left space-y-1 ${isMinimalism ? "text-indigo-650" : "text-violet-300"}`}>
                <div>• "Translate slide 2 to German"</div>
                <div>• "Update slide layout 1 to Spotlight Metric"</div>
                <div>• "Turn step 3 of index into an inspection metric"</div>
              </div>
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col max-w-[85%] ${
                msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
              }`}
            >
              <div className="text-[9px] text-slate-400 font-mono mb-1">
                {msg.role === "user" ? "You" : "LM Assistant"} • {msg.timestamp}
              </div>
              <div
                className={`p-3 rounded-2xl leading-relaxed text-justify whitespace-pre-wrap ${
                  msg.role === "user"
                    ? bubbleUserClass
                    : bubbleAssistantClass
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))
        )}

        {isLoading && (
          <div className="flex flex-col items-start max-w-[85%]">
            <div className="text-[9px] text-slate-400 font-mono mb-1">LM Assistant is thinking...</div>
            <div className={`p-3.5 ${isMinimalism ? "bg-slate-50 border-slate-200" : "bg-slate-800 border-slate-700"} border rounded-2xl rounded-tl-none flex items-center gap-2`}>
              <div className={`w-1.5 h-1.5 ${isMinimalism ? "bg-indigo-505 bg-indigo-500" : "bg-violet-400"} rounded-full animate-bounce`} style={{ animationDelay: "0ms" }} />
              <div className={`w-1.5 h-1.5 ${isMinimalism ? "bg-indigo-505 bg-indigo-500" : "bg-violet-400"} rounded-full animate-bounce`} style={{ animationDelay: "150ms" }} />
              <div className={`w-1.5 h-1.5 ${isMinimalism ? "bg-indigo-505 bg-indigo-500" : "bg-violet-400"} rounded-full animate-bounce`} style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        )}
      </div>

      {/* Quick Suggestion Chips */}
      <div className={`px-4 py-2 border-t ${chipsContainerClass} flex gap-2 overflow-x-auto custom-scrollbar whitespace-nowrap`}>
        {PROMPT_SUGGESTIONS.map((sug, sIdx) => (
          <button
            key={sIdx}
            disabled={isLoading || !documentText}
            onClick={() => onSendMessage(sug.text)}
            id={`chip-${sIdx}`}
            className={`text-[10px] font-semibold py-1 px-2.5 rounded-full transition-all border disabled:opacity-40 disabled:cursor-not-allowed ${chipClass}`}
          >
            {sug.label}
          </button>
        ))}
      </div>

      {/* Input panel block */}
      <div className={`p-4 border-t ${isMinimalism ? "border-slate-100 bg-white rounded-b-2xl" : isDarkTheme ? "border-slate-800 bg-slate-950 rounded-b-2xl" : "border-slate-150 bg-[#fafafa] rounded-b-2xl"}`}>
        <form onSubmit={handleSubmit} className="flex gap-2" id="chat-form">
          <input
            type="text"
            className={`grow border text-xs rounded-xl py-2.5 px-3.5 focus:outline-none ${inputClass}`}
            placeholder={
              documentText ? "Refine slides or ask research questions..." : "Upload research materials to start chat..."
            }
            value={inputText}
            id="chat-input-text"
            disabled={isLoading || !documentText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <button
            type="submit"
            id="chat-send-submit"
            disabled={isLoading || !inputText.trim() || !documentText}
            className={`p-2.5 rounded-xl transition-all shadow-sm active:scale-[0.96] disabled:opacity-50 disabled:cursor-not-allowed ${buttonClass}`}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
