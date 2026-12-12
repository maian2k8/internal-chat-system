import React from 'react';
import { Globe, Menu, UserPlus, Users } from 'lucide-react';
import { ROLES } from '../constants.js';

export default function UserManagementView({ app }) {
  const { t, setSidebarOpen, toggleLanguage, isEditingUser, handleSaveUser, selectedUser, setSelectedUser, lang, setIsEditingUser, userList, handleToggleUserStatus, isLoadingUsers, userListError } = app;
  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden">
      <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={() => setSidebarOpen(true)} className="md:hidden p-1.5"><Menu className="w-5 h-5" /></button>
          <Users className="w-5 h-5 text-indigo-500" />
          <h2 className="font-semibold text-slate-800">{t.userTableTitle}</h2>
        </div>

        <button onClick={toggleLanguage} className="flex items-center gap-1 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 py-1.5 px-3 rounded-md border border-slate-200 font-medium cursor-pointer uppercase">
          <Globe className="w-4 h-4" /> <span>{lang}</span>
        </button>
      </header>

      <div className="flex-1 overflow-auto p-6 space-y-6">
        {isLoadingUsers && <p className="text-sm text-slate-500">Đang tải danh sách nhân viên...</p>}
        {userListError && (
          <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
            Không thể tải danh sách nhân viên từ API: {userListError}
          </p>
        )}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-indigo-600" />
            <span>{isEditingUser ? 'Edit Employee Details' : 'Add New User ID'}</span>
          </h3>
          <form onSubmit={handleSaveUser} className="grid grid-cols-1 md:grid-cols-6 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.colUserId}</label>
              <input 
                type="text" 
                disabled={isEditingUser} 
                value={selectedUser.user_id} 
                onChange={(e) => setSelectedUser({...selectedUser, user_id: e.target.value})}
                placeholder="NV003" 
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-100 font-mono" 
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.colFullName}</label>
              <input 
                type="text" 
                value={selectedUser.name} 
                onChange={(e) => setSelectedUser({...selectedUser, name: e.target.value})}
                placeholder="Nguyễn Văn C" 
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" 
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Role (RBAC)</label>
              <select 
                value={selectedUser.role} 
                onChange={(e) => setSelectedUser({...selectedUser, role: e.target.value})}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 bg-white"
              >
                {ROLES.map(r => (
                  <option key={r.id} value={r.id}>{lang === 'vi' ? r.labelVi : r.labelEn}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.passwordLabel}</label>
              <input 
                type="password" 
                value={selectedUser.password || ''} 
                onChange={(e) => setSelectedUser({...selectedUser, password: e.target.value})}
                placeholder="••••••••" 
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" 
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Status</label>
              <select 
                value={selectedUser.is_active ? 'active' : 'inactive'} 
                onChange={(e) => setSelectedUser({...selectedUser, is_active: e.target.value === 'active'})}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium"
              >
                <option value="active">🟢 Active</option>
                <option value="inactive">🔴 Inactive</option>
              </select>
            </div>

            <div className="flex items-end gap-2">
              <button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-3 rounded-lg transition-colors text-sm shadow-sm cursor-pointer">
                {isEditingUser ? 'Save' : 'Add'}
              </button>
              {isEditingUser && (
                <button type="button" onClick={() => { setIsEditingUser(false); setSelectedUser({ user_id: '', name: '', role: 'hr', password: '', is_active: true }); }} className="bg-slate-200 text-slate-700 py-2 px-2 rounded-lg text-sm cursor-pointer">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-600">
              <thead className="text-xs text-slate-500 uppercase bg-slate-100/70 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3.5 font-semibold">{t.colUserId}</th>
                  <th className="px-6 py-3.5 font-semibold">{t.colFullName}</th>
                  <th className="px-6 py-3.5 font-semibold">{t.colAccess}</th>
                  <th className="px-6 py-3.5 font-semibold">{t.colStatusPresent}</th>
                  <th className="px-6 py-3.5 font-semibold text-right">{t.colAction}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {userList.map((u) => (
                  <tr key={u.user_id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-800 font-mono">{u.user_id}</td>
                    <td className="px-6 py-4 font-medium text-slate-700">{u.name}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 border border-indigo-200 uppercase">
                        {u.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleToggleUserStatus(u)}
                        title="Toggle Status"
                        className="focus:outline-none cursor-pointer"
                      >
                        {u.is_active ? (
                          <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-medium bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-200 transition-colors">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Active
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs text-rose-700 font-medium bg-rose-50 hover:bg-rose-100 px-2.5 py-1 rounded-full border border-rose-200 transition-colors">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span> Inactive
                          </span>
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => { setSelectedUser({...u, password: ''}); setIsEditingUser(true); }}
                        className="text-xs font-medium bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-600 px-3 py-1.5 rounded-md border border-slate-200 transition-colors cursor-pointer"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
