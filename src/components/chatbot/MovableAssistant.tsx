'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import {
  Bot,
  X,
  Send,
  Sparkles,
  AlertTriangle,
  MapPin,
  Shield,
  FileText,
  Phone,
  Maximize2,
  Minimize2,
  Trash2,
  Languages,
  Volume2,
  VolumeX,
} from 'lucide-react';

export default function MovableAssistant() {
  const router = useRouter();
  const {
    language,
    setLanguage,
    t,
    assistantMessages,
    sendAssistantMessage,
    isAssistantOpen,
    setIsAssistantOpen,
    assistantPosition,
    setAssistantPosition,
  } = useApp();

  const [inputText, setInputText] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hasMoved, setHasMoved] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  useEffect(() => {
    if (isAssistantOpen) {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [assistantMessages, isAssistantOpen]);

  // Handle Dragging
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    setHasMoved(false);
    setDragStart({
      x: e.clientX - assistantPosition.x,
      y: e.clientY - assistantPosition.y,
    });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      setHasMoved(true);
      const newX = Math.max(16, Math.min(window.innerWidth - 80, e.clientX - dragStart.x));
      const newY = Math.max(16, Math.min(window.innerHeight - 80, e.clientY - dragStart.y));
      setAssistantPosition({ x: newX, y: newY });
    };

    const handleMouseUp = () => {
      if (isDragging) {
        setIsDragging(false);
        const snapX = assistantPosition.x < window.innerWidth / 2 ? 24 : window.innerWidth - 88;
        setAssistantPosition({ x: snapX, y: assistantPosition.y });
      }
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragStart, assistantPosition, setAssistantPosition]);

  const handleBubbleClick = () => {
    if (!hasMoved) {
      setIsAssistantOpen(!isAssistantOpen);
    }
  };

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;
    sendAssistantMessage(inputText);
    setInputText('');
  };

  const handleActionButton = (action: string) => {
    if (action === 'EMERGENCY_SOS') {
      router.push('/emergency');
      setIsAssistantOpen(false);
    } else if (action === 'FIND_HOSPITALS') {
      router.push('/hospitals');
      setIsAssistantOpen(false);
    } else if (action === 'CHECK_SCHEMES') {
      router.push('/schemes');
      setIsAssistantOpen(false);
    } else if (action === 'VIEW_DIGITAL_CARD') {
      router.push('/portals/patient');
      setIsAssistantOpen(false);
    } else if (action === 'CALL_108') {
      window.open('tel:108', '_self');
    }
  };

  // Text-To-Speech (Web Speech API)
  const speakMessage = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        return;
      }

      const cleanText = text.replace(/[*_#`]/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);

      if (language === 'hi') utterance.lang = 'hi-IN';
      else if (language === 'te') utterance.lang = 'te-IN';
      else if (language === 'ta') utterance.lang = 'ta-IN';
      else utterance.lang = 'en-IN';

      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <>
      {/* Draggable Assistant Floating Bubble */}
      <div
        ref={bubbleRef}
        onMouseDown={handleMouseDown}
        style={{
          position: 'fixed',
          left: `${assistantPosition.x}px`,
          top: `${assistantPosition.y}px`,
          zIndex: 45,
          cursor: isDragging ? 'grabbing' : 'grab',
          touchAction: 'none',
        }}
        className={`select-none transition-transform active:scale-95 ${
          isDragging ? 'opacity-90 shadow-2xl scale-105' : 'hover:scale-105'
        }`}
      >
        <button
          onClick={handleBubbleClick}
          aria-label="Open AI Healthcare Assistant"
          className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-primary-700 via-primary-500 to-healing-500 text-white flex items-center justify-center shadow-2xl shadow-primary-600/40 border-2 border-white/80 ring-4 ring-primary-100/50 group"
        >
          <Bot className="w-7 h-7 text-white group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-healing-500 rounded-full border-2 border-white flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
          </span>
          <span className="absolute -bottom-5 bg-slate-900/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow whitespace-nowrap hidden sm:block">
            SwasthyaMitra AI
          </span>
        </button>
      </div>

      {/* Expanded Assistant Chat Window */}
      {isAssistantOpen && (
        <div className="fixed inset-0 sm:inset-auto sm:right-6 sm:bottom-24 sm:w-96 sm:h-[580px] bg-white sm:rounded-3xl shadow-2xl border border-slate-200/90 z-50 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-200">
          {/* Assistant Header */}
          <div className="bg-gradient-to-r from-primary-700 via-primary-600 to-healing-600 p-4 text-white flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-white/15 flex items-center justify-center backdrop-blur-md">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-sm leading-tight flex items-center gap-1.5">
                  <span>{t.assistant.title}</span>
                  <span className="text-[9px] bg-emerald-400 text-slate-950 font-bold px-1.5 py-0.2 rounded-full">
                    LIVE
                  </span>
                </h3>
                <p className="text-[10px] text-primary-100">
                  Multilingual National Health Guidance
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsAssistantOpen(false)}
                className="p-1.5 rounded-xl hover:bg-white/10 text-white transition-colors"
                aria-label="Close Assistant"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Clinical Guardrail Disclaimer */}
          <div className="bg-amber-50 border-b border-amber-200/70 px-3 py-1.5 text-[10px] text-amber-900 flex items-start gap-2">
            <Shield className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
            <p className="leading-tight">
              {t.assistant.disclaimer}
            </p>
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-50/60">
            {assistantMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl p-3 text-xs leading-relaxed shadow-sm relative group ${
                    msg.sender === 'user'
                      ? 'bg-primary-600 text-white rounded-br-none'
                      : msg.isEmergencyAlert
                      ? 'bg-emergency-50 border-2 border-emergency-500 text-emergency-950 font-medium rounded-bl-none'
                      : 'bg-white border border-slate-200/80 text-slate-800 rounded-bl-none'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.content}</p>

                  {/* Audio Read-Out Button for Accessibility */}
                  {msg.sender === 'assistant' && (
                    <button
                      onClick={() => speakMessage(msg.content)}
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px]"
                      title="Listen to message"
                    >
                      {isSpeaking ? <VolumeX className="w-3 h-3 text-red-600" /> : <Volume2 className="w-3 h-3" />}
                    </button>
                  )}
                </div>
                <span className="text-[9px] text-slate-400 mt-1 px-1">{msg.timestamp}</span>

                {/* Action Buttons */}
                {msg.actionButtons && msg.actionButtons.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2 max-w-[90%]">
                    {msg.actionButtons.map((btn, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleActionButton(btn.action)}
                        className={`text-[11px] font-semibold px-2.5 py-1.5 rounded-xl border transition-all shadow-xs ${
                          btn.action === 'EMERGENCY_SOS' || btn.action === 'CALL_108'
                            ? 'bg-emergency-600 hover:bg-emergency-700 text-white border-emergency-700'
                            : 'bg-white hover:bg-primary-50 text-primary-700 border-primary-200'
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={chatBottomRef} />
          </div>

          {/* Quick Starter Chips */}
          <div className="bg-white border-t border-slate-100 p-2 flex gap-1.5 overflow-x-auto no-scrollbar">
            <button
              onClick={() => sendAssistantMessage('Find nearest 24x7 ICU hospital')}
              className="shrink-0 text-[10px] font-medium px-2.5 py-1 rounded-full bg-slate-100 hover:bg-primary-50 text-slate-700 hover:text-primary-700 border border-slate-200 transition-colors"
            >
              🏥 Nearest ICU Hospital
            </button>
            <button
              onClick={() => sendAssistantMessage('Explain PM-JAY Ayushman Bharat eligibility')}
              className="shrink-0 text-[10px] font-medium px-2.5 py-1 rounded-full bg-slate-100 hover:bg-primary-50 text-slate-700 hover:text-primary-700 border border-slate-200 transition-colors"
            >
              📑 PM-JAY Eligibility
            </button>
            <button
              onClick={() => sendAssistantMessage('How to download my Digital Health Card?')}
              className="shrink-0 text-[10px] font-medium px-2.5 py-1 rounded-full bg-slate-100 hover:bg-primary-50 text-slate-700 hover:text-primary-700 border border-slate-200 transition-colors"
            >
              🪪 Health Card
            </button>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={t.assistant.askPlaceholder}
              className="flex-1 text-xs bg-slate-100 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500 text-slate-900"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="p-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white transition-colors"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
