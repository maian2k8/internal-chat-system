import React from 'react';
import { Globe, Mail, Menu, Shield } from 'lucide-react';

export default function AdminContactsView({ app }) {
  const { contacts, t, lang, setSidebarOpen, toggleLanguage, setSelectedContact, setIsEditingContact, setView, handleDeleteContact, isLoadingContacts, contactsError } = app;
    const deptStats = contacts.reduce((acc, c) => {
      acc[c.department] = (acc[c.department] || 0) + 1;
      return acc;
    }, {});

    return (
      <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden">
        <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="md:hidden p-1.5"><Menu className="w-5 h-5" /></button>
            <Shield className="w-5 h-5 text-rose-500" />
            <h2 className="font-semibold text-slate-800">{t.adminContactsTitle}</h2>
          </div>

          <button onClick={toggleLanguage} className="flex items-center gap-1 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 py-1.5 px-3 rounded-md border border-slate-200 font-medium cursor-pointer uppercase">
            <Globe className="w-4 h-4" /> <span>{lang}</span>
          </button>
        </header>

        <div className="flex-1 overflow-auto p-6 space-y-6">
          {isLoadingContacts && <p className="text-sm text-slate-500">Đang tải danh bạ...</p>}
          {contactsError && (
            <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
              Không thể tải danh bạ từ API: {contactsError}
            </p>
          )}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Emails</div>
              <div className="text-2xl font-bold text-slate-800 mt-1">{contacts.length} <span className="text-sm font-normal text-slate-400">accounts</span></div>
            </div>

            {Object.entries(deptStats).map(([dept, count]) => (
              <div key={dept} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{dept}</div>
                <div className="text-2xl font-bold text-indigo-600 mt-1">{count} <span className="text-sm font-normal text-slate-400">emails</span></div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
              <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-600" /> CSDL Email All Employees
              </h3>
              <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                ● 100% Encrypted Engine
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-slate-600">
                <thead className="text-xs text-slate-500 uppercase bg-slate-100/70 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-3.5 font-semibold">{t.colUserId}</th>
                    <th className="px-6 py-3.5 font-semibold">{t.colFullName}</th>
                    <th className="px-6 py-3.5 font-semibold">{t.colEmail}</th>
                    <th className="px-6 py-3.5 font-semibold">{t.colDepartment}</th>
                    <th className="px-6 py-3.5 font-semibold">{t.colPosition}</th>
                    <th className="px-6 py-3.5 font-semibold text-right">{t.colAction}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {contacts.map((item) => (
                    <tr key={item.user_id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4 font-mono font-bold text-slate-800">{item.user_id}</td>
                      <td className="px-6 py-4 font-semibold text-slate-800">{item.name}</td>
                      <td className="px-6 py-4 font-mono text-indigo-600 font-medium">{item.email}</td>
                      <td className="px-6 py-4">{item.department}</td>
                      <td className="px-6 py-4">{item.position}</td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <button 
                          onClick={() => { setSelectedContact(item); setIsEditingContact(true); setView('contacts'); }}
                          className="text-xs font-medium bg-slate-100 hover:bg-amber-50 text-slate-700 hover:text-amber-600 px-3 py-1.5 rounded-md border border-slate-200 cursor-pointer"
                        >
                          Update
                        </button>
                        <button 
                          onClick={() => handleDeleteContact(item.user_id)}
                          className="text-xs font-medium bg-rose-50 hover:bg-rose-100 text-rose-600 px-3 py-1.5 rounded-md border border-rose-200 cursor-pointer"
                        >
                          Delete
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
