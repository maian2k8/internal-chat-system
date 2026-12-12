import React from 'react';
import { Bot, Download, FileText, Globe, Lock, Menu, Send, Upload, User } from 'lucide-react';

export default function ChatArea({
  t,
  lang,
  activeChat,
  currentRole,
  inputValue,
  isTyping,
  messagesEndRef,
  onToggleLanguage,
  onOpenUpload,
  onOpenSidebar,
  onInputChange,
  onSendMessage,
  onDownloadFile
}) {
  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50">
      <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 shadow-sm z-10">
        <div className="flex items-center gap-3">
          <button onClick={onOpenSidebar} className="md:hidden p-1.5 hover:bg-slate-100 rounded-md text-slate-600">
            <Menu className="w-5 h-5" />
          </button>
          <h2 className="font-semibold text-slate-800 hidden sm:block">{activeChat?.title}</h2>
          <div className="ml-2 flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-xs font-medium text-slate-600 font-mono tracking-tight">{t.airGapped}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={onToggleLanguage} className="flex items-center gap-1 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 py-1.5 px-3 rounded-md transition-colors border border-slate-200 font-medium cursor-pointer uppercase">
            <Globe className="w-4 h-4" /> <span>{lang}</span>
          </button>
          {currentRole === 'admin' && (
            <button onClick={onOpenUpload} className="flex items-center gap-1.5 text-sm bg-indigo-50 hover:bg-indigo-100 text-indigo-700 py-1.5 px-3 rounded-md border border-indigo-200 font-medium transition-colors cursor-pointer">
              <Upload className="w-4 h-4" />
              <span>{t.uploadBtn}</span>
            </button>
          )}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
        {activeChat.messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-4 max-w-4xl mx-auto ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-indigo-100 text-indigo-600' : 'bg-emerald-100 text-emerald-600'}`}>
              {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
            </div>
            <div className={`px-4 py-3 rounded-2xl max-w-[85%] text-[15px] leading-relaxed shadow-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-sm' : 'bg-white text-slate-700 border border-slate-100 rounded-tl-sm'}`}>
              {msg.content}
              {msg.citations && msg.citations.length > 0 && (
                <div className="mt-3 pt-3 border-t border-slate-100/20 flex items-center gap-2 flex-wrap">
                  {msg.citations.map((cite, i) => {
                    const canDownload = currentRole === 'admin' || cite.allow_download === 'all' || (cite.allow_download === 'role_based' && (cite.access === 'all' || cite.access === currentRole));
                    return (
                      <div key={i} className="flex items-center gap-2 bg-slate-100/50 border border-slate-200/60 rounded-lg px-2.5 py-1 text-xs text-slate-600">
                        <FileText className="w-3.5 h-3.5 text-indigo-400" />
                        <span className="font-mono bg-white px-1.5 rounded border border-slate-100 font-medium">{cite.file}</span>
                        <span className="text-slate-400">{t.page} {cite.page}</span>
                        {canDownload ? (
                          <button onClick={() => onDownloadFile(cite.file)} className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-2 py-0.5 rounded border border-indigo-100 ml-1 cursor-pointer" title={t.download}>
                            <Download className="w-3 h-3" /> {t.download}
                          </button>
                        ) : (
                          <span className="text-[10px] text-slate-400 font-mono italic flex items-center gap-0.5 ml-1">
                            <Lock className="w-2.5 h-2.5 text-slate-300" /> Chỉ Xem
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-4 max-w-4xl mx-auto">
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center"><Bot className="w-5 h-5" /></div>
            <div className="px-5 py-4 bg-white border border-slate-100 rounded-2xl shadow-sm text-slate-500 text-sm">{t.thinking}</div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t border-slate-200">
        <form onSubmit={onSendMessage} className="max-w-4xl mx-auto relative flex items-end gap-2 bg-slate-50 border border-slate-200 rounded-xl p-2 focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-400 transition-all shadow-sm">
          <textarea
            value={inputValue}
            onChange={(event) => onInputChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                onSendMessage(event);
              }
            }}
            placeholder={t.placeholder}
            className="flex-1 max-h-32 min-h-[44px] bg-transparent border-none focus:outline-none resize-none py-2.5 px-2 text-slate-700 placeholder:text-slate-400"
            rows={1}
          />
          <button type="submit" disabled={!inputValue.trim() || isTyping} className={`p-2.5 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${inputValue.trim() && !isTyping ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}>
            <Send className="w-5 h-5" />
          </button>
        </form>
        <div className="text-center text-xs text-slate-400 mt-3 font-medium flex items-center justify-center gap-1.5">
          <Lock className="w-3 h-3 text-emerald-500" /> {t.securityFooter}
        </div>
      </div>
    </div>
  );
}
