import React from 'react';
import { Building, Globe, Mail, Menu, Search, UserPlus } from 'lucide-react';

export default function ContactsView({ app }) {
  const { contacts, contactSearch, setContactSearch, t, lang, setSidebarOpen, toggleLanguage, currentRole, isEditingContact, selectedContact, setSelectedContact, setIsEditingContact, handleSaveContact, handleDeleteContact, isLoadingContacts, contactsError } = app;
    const filteredContacts = contacts.filter(c => 
      c.name.toLowerCase().includes(contactSearch.toLowerCase()) ||
      c.email.toLowerCase().includes(contactSearch.toLowerCase()) ||
      c.department.toLowerCase().includes(contactSearch.toLowerCase()) ||
      c.user_id.toLowerCase().includes(contactSearch.toLowerCase())
    );

    return (
      <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden">
        <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="md:hidden p-1.5"><Menu className="w-5 h-5" /></button>
            <Mail className="w-5 h-5 text-amber-500" />
            <h2 className="font-semibold text-slate-800">{t.contactsTitle}</h2>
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
          {currentRole === 'admin' && (
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-amber-600" />
                <span>{isEditingContact ? 'Edit Email Contact' : 'Add New Email Contact'}</span>
              </h3>
              <form onSubmit={handleSaveContact} className="grid grid-cols-1 md:grid-cols-6 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.colUserId}</label>
                  <input 
                    type="text" 
                    disabled={isEditingContact} 
                    value={selectedContact.user_id} 
                    onChange={(e) => setSelectedContact({...selectedContact, user_id: e.target.value})}
                    placeholder="NV003" 
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-amber-500/20 disabled:bg-slate-100" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.colFullName}</label>
                  <input 
                    type="text" 
                    value={selectedContact.name} 
                    onChange={(e) => setSelectedContact({...selectedContact, name: e.target.value})}
                    placeholder="Nguyễn Văn C" 
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.colEmail}</label>
                  <input 
                    type="email" 
                    value={selectedContact.email} 
                    onChange={(e) => setSelectedContact({...selectedContact, email: e.target.value})}
                    placeholder="nvc@corp.com" 
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.colDepartment}</label>
                  <select 
                    value={selectedContact.department} 
                    onChange={(e) => setSelectedContact({...selectedContact, department: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                  >
                    <option value="Ban Giám Đốc">Ban Giám Đốc</option>
                    <option value="Nhân sự (HR)">Nhân sự (HR)</option>
                    <option value="Kỹ thuật (IT)">Kỹ thuật (IT)</option>
                    <option value="Kinh doanh (Sales)">Kinh doanh (Sales)</option>
                    <option value="Tài chính (Finance)">Tài chính (Finance)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.colPosition}</label>
                  <input 
                    type="text" 
                    value={selectedContact.position} 
                    onChange={(e) => setSelectedContact({...selectedContact, position: e.target.value})}
                    placeholder="Senior Specialist" 
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20" 
                  />
                </div>

                <div className="flex items-end gap-2">
                  <button type="submit" className="flex-1 bg-amber-600 hover:bg-amber-700 text-white font-medium py-2 px-3 rounded-lg transition-colors text-sm shadow-sm cursor-pointer">
                    {isEditingContact ? 'Save' : 'Add Email'}
                  </button>
                  {isEditingContact && (
                    <button type="button" onClick={() => { setIsEditingContact(false); setSelectedContact({ user_id: '', name: '', email: '', department: 'Kỹ thuật (IT)', position: '' }); }} className="bg-slate-200 text-slate-700 py-2 px-2 rounded-lg text-sm cursor-pointer">
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input 
                  type="text"
                  value={contactSearch}
                  onChange={(e) => setContactSearch(e.target.value)}
                  placeholder={t.searchContactPlaceholder}
                  className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all shadow-sm"
                />
              </div>
              <div className="text-xs text-slate-500 font-medium">Found {filteredContacts.length} emails</div>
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
                    {currentRole === 'admin' && <th className="px-6 py-3.5 font-semibold text-right">{t.colAction}</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredContacts.map((item) => (
                    <tr key={item.user_id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4 font-mono font-bold text-slate-800">{item.user_id}</td>
                      <td className="px-6 py-4 font-semibold text-slate-800">{item.name}</td>
                      <td className="px-6 py-4">
                        <a href={`mailto:${item.email}`} className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800 font-medium bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
                          <Mail className="w-3.5 h-3.5" />
                          <span>{item.email}</span>
                        </a>
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        <span className="inline-flex items-center gap-1 text-xs font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full border border-slate-200">
                          <Building className="w-3 h-3 text-slate-400" /> {item.department}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-600 font-medium">{item.position}</td>
                      {currentRole === 'admin' && (
                        <td className="px-6 py-4 text-right space-x-2">
                          <button 
                            onClick={() => { setSelectedContact(item); setIsEditingContact(true); }}
                            className="text-xs font-medium bg-slate-100 hover:bg-amber-50 text-slate-700 hover:text-amber-600 px-2.5 py-1 rounded-md border border-slate-200 cursor-pointer"
                          >
                            Edit
                          </button>
                          <button 
                            onClick={() => handleDeleteContact(item.user_id)}
                            className="text-xs font-medium bg-rose-50 hover:bg-rose-100 text-rose-600 px-2.5 py-1 rounded-md border border-rose-200 cursor-pointer"
                          >
                            Delete
                          </button>
                        </td>
                      )}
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
