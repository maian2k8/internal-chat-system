import React from 'react';
import {
  Bot, Calendar as CalendarIcon, CheckSquare, Database, LogOut,
  Mail, MessageSquare, Plus, Shield, Users, X
} from 'lucide-react';

export default function Sidebar({
  t,
  view,
  sidebarOpen,
  currentRole,
  userInfo,
  chats,
  activeChatId,
  onClose,
  onCreateChat,
  onViewChange,
  onActiveChatChange,
  onLogout
}) {
  return (
    <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 text-slate-300 transform transition-transform duration-300 ease-in-out flex flex-col ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0`}>
      <div className="p-4 border-b border-slate-700/50 flex justify-between items-center">
        <div className="flex items-center gap-2 text-white font-semibold text-lg">
          <Bot className="w-6 h-6 text-indigo-400" />
          <span>{t.appTitle}</span>
        </div>
        <button onClick={onClose} className="md:hidden p-1 hover:text-white">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-4 space-y-2">
        <button onClick={onCreateChat} className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 px-4 rounded-lg transition-colors font-medium shadow-sm cursor-pointer">
          <Plus className="w-5 h-5" /> {t.newChat}
        </button>

        <button onClick={() => onViewChange('database')} className={`w-full flex items-center gap-3 py-2.5 px-4 rounded-lg transition-colors font-medium cursor-pointer ${view === 'database' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50'}`}>
          <Database className="w-5 h-5 text-emerald-400" /> {t.database}
        </button>
        <button onClick={() => onViewChange('tasks')} className={`w-full flex items-center gap-3 py-2.5 px-4 rounded-lg transition-colors font-medium cursor-pointer ${view === 'tasks' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50'}`}>
          <CheckSquare className="w-5 h-5 text-blue-400" /> {t.tasks}
        </button>
        <button onClick={() => onViewChange('meetings')} className={`w-full flex items-center gap-3 py-2.5 px-4 rounded-lg transition-colors font-medium cursor-pointer ${view === 'meetings' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50'}`}>
          <CalendarIcon className="w-5 h-5 text-purple-400" /> {t.meetings}
        </button>
        <button onClick={() => onViewChange('contacts')} className={`w-full flex items-center gap-3 py-2.5 px-4 rounded-lg transition-colors font-medium cursor-pointer ${view === 'contacts' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50'}`}>
          <Mail className="w-5 h-5 text-amber-400" /> {t.contacts}
        </button>

        {currentRole === 'admin' && (
          <>
            <button onClick={() => onViewChange('users')} className={`w-full flex items-center gap-3 py-2.5 px-4 rounded-lg transition-colors font-medium cursor-pointer ${view === 'users' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50'}`}>
              <Users className="w-5 h-5 text-indigo-400" /> {t.userMgmt}
            </button>
            <button onClick={() => onViewChange('admin-contacts')} className={`w-full flex items-center gap-3 py-2.5 px-4 rounded-lg transition-colors font-medium cursor-pointer ${view === 'admin-contacts' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50'}`}>
              <Shield className="w-5 h-5 text-rose-400" /> {t.adminContacts}
            </button>
          </>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 pt-2">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">{t.chatHistory}</div>
        <div className="space-y-1">
          {chats.map(chat => (
            <button key={chat.id} onClick={() => onActiveChatChange(chat.id)} className={`w-full flex items-center gap-3 py-2 px-3 rounded-md text-sm truncate transition-colors text-left cursor-pointer ${activeChatId === chat.id && view === 'chat' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50 text-slate-400 hover:text-slate-200'}`}>
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span className="truncate">{chat.title}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-slate-700/50 bg-slate-800/30 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs font-mono">
              {userInfo?.user_id || 'ID'}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-white truncate max-w-[120px]">{userInfo?.name}</span>
              <span className="text-xs text-indigo-300 font-mono uppercase">{currentRole}</span>
            </div>
          </div>
          <button onClick={onLogout} className="p-2 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer" title={t.logout}>
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
