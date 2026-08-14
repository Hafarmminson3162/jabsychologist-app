import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, X, Trash2, Sparkles, MessageSquare, HeartHandshake, RefreshCw, Settings, Key } from 'lucide-react';
import Markdown from 'react-markdown';
import { useLanguage } from '../context/LanguageContext';
import { ChatMessage } from '../types';

const STORAGE_KEY = 'jabsychologist_ai_chat_history';
const API_KEY_STORAGE = 'jabsy_custom_gemini_api_key';

export const AiChatWidget: React.FC = () => {
  const { language, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [customKey, setCustomKey] = useState(() => localStorage.getItem(API_KEY_STORAGE) || '');
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initialGreeting: ChatMessage = {
    id: 'welcome-msg',
    sender: 'ai',
    text: language === 'vi'
      ? 'Xin chào bạn! Tôi là Trợ lý Tâm lý AI Jabsy. Rất vui được đồng hành cùng bạn. Bạn đang có suy nghĩ, cảm xúc hay biểu hiện lo âu/mệt mỏi nào muốn tâm sự cùng tôi không?'
      : 'Hello! I am Jabsy, your AI Psychological Assistant. I am here to listen and offer support. How are you feeling today?',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error("Error loading chat history:", e);
    }
    return [initialGreeting];
  });

  // Sync initial welcome message when language changes
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome-msg') {
        return [
          {
            ...prev[0],
            text:
              language === 'vi'
                ? 'Xin chào bạn! Tôi là Trợ lý Tâm lý AI Jabsy. Rất vui được đồng hành cùng bạn. Bạn đang có suy nghĩ, cảm xúc hay biểu hiện lo âu/mệt mỏi nào muốn tâm sự cùng tôi không?'
                : 'Hello! I am Jabsy, your AI Psychological Assistant. I am here to listen and offer support. How are you feeling today?',
          },
        ];
      }
      return prev;
    });
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch (e) {
      console.error("Error saving chat history:", e);
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSaveApiKey = (keyVal: string) => {
    setCustomKey(keyVal);
    localStorage.setItem(API_KEY_STORAGE, keyVal);
    setIsSettingsOpen(false);
  };

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputMessage;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    if (!customText) setInputMessage('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.slice(-8), // Send recent context
          userPrompt: userMsg.text,
          language,
          customApiKey: customKey || undefined,
        }),
      });

      const data = await response.json();
      if (!response.ok && !data.text) {
        throw new Error(data.details || data.error || 'Server response error');
      }

      if (data.isQuotaExhausted || data.isFallback) {
        setIsSettingsOpen(true);
      }

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: data.text || (language === 'vi' ? 'Tôi luôn ở đây lắng nghe bạn.' : 'I am here listening to you.'),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      console.error("Chat error:", err);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: language === 'vi'
          ? `Xin lỗi, kết nối AI tạm thời gián đoạn (${err?.message || 'Lỗi hệ thống'}). Bạn hãy thử lại sau giây lát!`
          : `Sorry, AI connection issue (${err?.message || 'System error'}). Please try again shortly!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const handleClearHistory = () => {
    const resetMsgs = [initialGreeting];
    setMessages(resetMsgs);
    setShowClearConfirm(false);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resetMsgs));
    } catch (e) {
      console.error("Error clearing chat history:", e);
    }
  };

  const quickPrompts = [
    t('chat.quickPrompt1'),
    t('chat.quickPrompt2'),
    t('chat.quickPrompt3'),
    t('chat.quickPrompt4'),
  ];

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 bg-[#2E7D32] hover:bg-[#246328] text-white p-3.5 sm:px-4 sm:py-3.5 rounded-full shadow-2xl border-2 border-[#FFE8B8] flex items-center gap-2.5 group transition-all duration-300 hover:scale-105 active:scale-95"
          title={t('chat.buttonText')}
          aria-label={t('chat.buttonText')}
        >
          <div className="relative">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#E3F5DE] text-[#20301F] rounded-full flex items-center justify-center font-black shadow-xs">
              🤖
            </div>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#4CAF50] border-2 border-white rounded-full animate-pulse" />
          </div>
          <span className="hidden sm:inline font-bold text-sm text-[#FFE8B8] group-hover:text-white">
            {t('chat.buttonText')}
          </span>
        </button>
      )}

      {/* Floating Chat Box / Window */}
      {isOpen && (
        <div className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-24px)] sm:w-[380px] md:w-[420px] h-[540px] max-h-[85vh] bg-white rounded-2xl shadow-2xl border-2 border-[#2E7D32] flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          
          {/* Header */}
          <div className="bg-[#2E7D32] text-white p-3.5 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-[#E3F5DE] text-[#20301F] rounded-full flex items-center justify-center text-lg shadow-xs border border-[#FFB238]">
                🐸
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-sm sm:text-base text-[#FFE8B8] leading-tight">
                  {t('chat.title')}
                </h3>
                <p className="text-[11px] text-white/80 leading-none">
                  {t('chat.subtitle')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                title={language === 'vi' ? 'Cấu hình Gemini API Key' : 'Configure Gemini API Key'}
              >
                <Settings className="w-4 h-4" />
              </button>
              {showClearConfirm ? (
                <div className="flex items-center gap-1 text-[11px] bg-[#B71C1C] text-white px-2 py-0.5 rounded-lg animate-in fade-in duration-150">
                  <span className="font-bold">{language === 'vi' ? 'Xóa chat?' : 'Clear?'}</span>
                  <button
                    onClick={handleClearHistory}
                    className="bg-white text-red-700 hover:bg-gray-100 font-extrabold px-1.5 py-0.5 rounded text-[10px]"
                  >
                    {language === 'vi' ? 'Có' : 'Yes'}
                  </button>
                  <button
                    onClick={() => setShowClearConfirm(false)}
                    className="bg-white/20 hover:bg-white/30 text-white font-bold px-1.5 py-0.5 rounded text-[10px]"
                  >
                    {language === 'vi' ? 'Hủy' : 'No'}
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowClearConfirm(true)}
                  className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                  title={t('chat.clearHistory')}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                title={language === 'vi' ? 'Đóng' : 'Close'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* API Key Settings Overlay */}
          {isSettingsOpen && (
            <div className="bg-[#E8F5E9] border-b border-[#C8E6C9] p-3 text-xs space-y-2 animate-in fade-in duration-150">
              <div className="flex items-center justify-between font-bold text-[#1B5E20]">
                <span className="flex items-center gap-1.5">
                  <Key className="w-3.5 h-3.5 text-[#2E7D32]" />
                  <span>
                    {language === 'vi' ? 'Kích hoạt AI Gemini 3.6 trực tiếp' : 'Direct Gemini 3.6 AI Access'}
                  </span>
                </span>
                <button
                  onClick={() => setIsSettingsOpen(false)}
                  className="text-gray-500 hover:text-gray-800"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[11px] text-[#2E7D32]">
                {language === 'vi' ? (
                  <>
                    Nhập Gemini API Key của bạn để trò chuyện trực tiếp cùng AI Gemini 3.6 (Lấy key miễn phí trong 5 giây tại{' '}
                    <a
                      href="https://aistudio.google.com/app/apikey"
                      target="_blank"
                      rel="noreferrer"
                      className="underline font-bold text-[#1B5E20] hover:text-black"
                    >
                      aistudio.google.com
                    </a>
                    ):
                  </>
                ) : (
                  <>
                    Enter your Gemini API Key to chat directly with Gemini 3.6 AI (Get free key in 5s at{' '}
                    <a
                      href="https://aistudio.google.com/app/apikey"
                      target="_blank"
                      rel="noreferrer"
                      className="underline font-bold text-[#1B5E20] hover:text-black"
                    >
                      aistudio.google.com
                    </a>
                    ):
                  </>
                )}
              </p>
              <div className="flex gap-1.5">
                <input
                  type="password"
                  placeholder={language === 'vi' ? 'AIzaSy... hoặc AQ.Ab...' : 'AIzaSy... or AQ.Ab...'}
                  value={customKey}
                  onChange={(e) => setCustomKey(e.target.value)}
                  className="flex-1 bg-white border border-[#A5D6A7] rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-[#2E7D32]"
                />
                <button
                  onClick={() => handleSaveApiKey(customKey)}
                  className="bg-[#2E7D32] hover:bg-[#246328] text-white px-3 py-1 rounded-lg font-bold text-xs"
                >
                  {language === 'vi' ? 'Lưu Key' : 'Save Key'}
                </button>
              </div>
            </div>
          )}

          {/* Sub-header Disclaimer */}
          <div className="bg-[#FFF8E1] border-b border-[#FFE082] px-3 py-1.5 text-[11px] text-[#5D4037] flex items-center gap-1.5 font-medium">
            <HeartHandshake className="w-3.5 h-3.5 flex-shrink-0 text-[#D84315]" />
            <span className="truncate">{t('chat.disclaimer')}</span>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#F9FBF8]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-7 h-7 bg-[#E3F5DE] border border-[#2E7D32] rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5 shadow-xs">
                    💚
                  </div>
                )}

                <div
                  className={`max-w-[85%] p-3 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#2E7D32] text-white rounded-br-none shadow-xs'
                      : 'bg-white text-[#20301F] border border-[#E0E0E0] rounded-bl-none shadow-xs'
                  }`}
                >
                  {msg.sender === 'ai' ? (
                    <div className="prose prose-xs max-w-none text-[#20301F] space-y-1">
                      <Markdown>{msg.text}</Markdown>
                    </div>
                  ) : (
                    <p className="whitespace-pre-line">{msg.text}</p>
                  )}
                  <span
                    className={`block text-[10px] mt-1 text-right ${
                      msg.sender === 'user' ? 'text-white/70' : 'text-gray-400'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-2 justify-start items-center">
                <div className="w-7 h-7 bg-[#E3F5DE] border border-[#2E7D32] rounded-full flex items-center justify-center text-xs flex-shrink-0">
                  💚
                </div>
                <div className="bg-white border border-[#E0E0E0] p-3 rounded-2xl rounded-bl-none text-xs text-gray-500 flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#2E7D32]" />
                  <span>
                    {language === 'vi'
                      ? 'Jabsy đang suy nghĩ & lắng nghe...'
                      : 'Jabsy is thinking & listening...'}
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Chips */}
          <div className="p-2 bg-[#F1F8E9] border-t border-[#DCEDC8] overflow-x-auto whitespace-nowrap flex gap-1.5 no-scrollbar scroll-smooth">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                disabled={loading}
                className="bg-white hover:bg-[#E8F5E9] text-[#2E7D32] border border-[#C8E6C9] px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all flex-shrink-0 shadow-2xs hover:border-[#2E7D32] active:scale-95 disabled:opacity-50"
              >
                💬 {prompt}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-2.5 bg-white border-t border-gray-200 flex items-center gap-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={t('chat.inputPlaceholder')}
              disabled={loading}
              className="flex-1 bg-[#F5F5F5] border border-gray-300 rounded-xl px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#2E7D32] focus:bg-white text-[#20301F]"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputMessage.trim() || loading}
              className="bg-[#2E7D32] hover:bg-[#246328] disabled:bg-gray-300 text-white p-2.5 rounded-xl transition-transform active:scale-95 flex items-center justify-center flex-shrink-0 shadow-xs"
              title={t('chat.sendBtn')}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
