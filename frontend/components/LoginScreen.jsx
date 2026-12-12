import React from 'react';
import { AlertCircle, Bot, Lock, Shield, User } from 'lucide-react';

export default function LoginScreen({
  lang,
  t,
  loginError,
  loginUserId,
  loginPassword,
  onToggleLanguage,
  onUserIdChange,
  onPasswordChange,
  onSubmit
}) {
  return (
    <div className="min-h-screen w-full bg-slate-900 flex items-center justify-center p-4 font-sans">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden border border-slate-100">
        <div className="bg-indigo-600 p-8 text-center text-white relative">
          <button
            onClick={onToggleLanguage}
            className="absolute top-4 right-4 text-xs bg-white/20 hover:bg-white/30 text-white font-bold py-1 px-2.5 rounded-lg backdrop-blur-sm transition-all uppercase"
          >
            🌐 {lang}
          </button>

          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-3 backdrop-blur-sm">
            <Bot className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{t.appTitle}</h1>
          <p className="text-indigo-200 text-xs mt-1 font-medium">{t.subTitle}</p>
        </div>

        <form onSubmit={onSubmit} className="p-8 space-y-5">
          {loginError && (
            <div className="bg-rose-50 border border-rose-200 text-rose-600 text-xs p-3 rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
              <span>{loginError}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">{t.userIdLabel}</label>
            <div className="relative">
              <User className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={loginUserId}
                onChange={(event) => onUserIdChange(event.target.value)}
                placeholder="Ví dụ: NV001 hoặc ADMIN01"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-mono font-medium"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">{t.passwordLabel}</label>
            <div className="relative">
              <Lock className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={loginPassword}
                onChange={(event) => onPasswordChange(event.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-xl transition-all shadow-md hover:shadow-indigo-500/20 text-sm mt-2 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{t.loginBtn}</span>
          </button>

          <div className="text-center text-xs text-slate-400 pt-2 flex items-center justify-center gap-1">
            <Shield className="w-3.5 h-3.5 text-emerald-500" />
            <span>{t.ssoFooter}</span>
          </div>
        </form>
      </div>
    </div>
  );
}
