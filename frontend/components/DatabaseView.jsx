import React from 'react';
import { Database, Download, FileText, Globe, HardDrive, Lock, Menu, Search, Server, Trash2, Upload } from 'lucide-react';
import { CATEGORY_TAGS } from '../constants.js';

export default function DatabaseView({ app }) {
  const { t, lang, toggleLanguage, setSidebarOpen, currentRole, setShowUploadModal, visibleDocuments, storageInfo, searchQuery, setSearchQuery, pendingDocChanges, handleStageDocChange, handleDownloadFile, handleDeleteDoc, handleSaveAllDocChanges, isSavingDocs, handleDiscardDocChanges } = app;
  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden relative">
      <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={() => setSidebarOpen(true)} className="md:hidden p-1.5"><Menu className="w-5 h-5" /></button>
          <Database className="w-5 h-5 text-emerald-500" />
          <h2 className="font-semibold text-slate-800">{t.docTableTitle}</h2>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={toggleLanguage} className="flex items-center gap-1 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 py-1.5 px-3 rounded-md border border-slate-200 font-medium cursor-pointer uppercase">
            <Globe className="w-4 h-4" /> <span>{lang}</span>
          </button>
          {currentRole === 'admin' && (
            <button 
              onClick={() => setShowUploadModal(true)} 
              className="flex items-center gap-1.5 text-sm bg-indigo-600 hover:bg-indigo-700 text-white py-1.5 px-3 rounded-md shadow-sm font-medium transition-colors cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>{t.uploadBtn}</span>
            </button>
          )}
        </div>
      </header>

      <div className="flex-1 overflow-auto p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{t.statTotal}</div>
              <div className="text-2xl font-bold text-slate-800 mt-1">{visibleDocuments.length} <span className="text-sm font-normal text-slate-400">files</span></div>
            </div>
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><FileText className="w-6 h-6" /></div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{t.statIndexed}</div>
              <div className="text-2xl font-bold text-emerald-600 mt-1">100% <span className="text-sm font-normal text-slate-400">ready</span></div>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl"><Server className="w-6 h-6" /></div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{t.statStorage}</div>
              <div className="text-2xl font-bold text-slate-800 mt-1">
                {storageInfo.vector_db_size} <span className="text-xs font-normal text-slate-400">(Tổng: {storageInfo.total_storage_size})</span>
              </div>
            </div>
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl"><HardDrive className="w-6 h-6" /></div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-600">
              <thead className="text-xs text-slate-500 uppercase bg-slate-100/70 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3.5 font-semibold">{t.colName}</th>
                  <th className="px-6 py-3.5 font-semibold">{t.colType}</th>
                  <th className="px-6 py-3.5 font-semibold">{t.colTag}</th>
                  <th className="px-6 py-3.5 font-semibold">{t.colDate}</th>
                  <th className="px-6 py-3.5 font-semibold">{t.colAccess}</th>
                  <th className="px-6 py-3.5 font-semibold">Tải file gốc</th>
                  <th className="px-6 py-3.5 font-semibold">{t.colStatus}</th>
                  <th className="px-6 py-3.5 font-semibold text-right">{t.colAction}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleDocuments.map((doc) => {
                  const currentStagedTag = pendingDocChanges[doc.name]?.tag || doc.tag || 'Nội bộ';
                  const currentStagedAccess = pendingDocChanges[doc.name]?.access || doc.access || 'all';
                  const currentStagedAllowDownload = pendingDocChanges[doc.name]?.allow_download || doc.allow_download || 'role_based';

                  const canDownloadFile = currentRole === 'admin' || 
                    currentStagedAllowDownload === 'all' || 
                    (currentStagedAllowDownload === 'role_based' && (currentStagedAccess === 'all' || currentStagedAccess === currentRole));

                  return (
                    <tr key={doc.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-800">
                        <div className="flex items-center gap-2.5">
                          <FileText className="w-4 h-4 text-indigo-500 shrink-0" />
                          <span className="truncate max-w-xs">{doc.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">{doc.type}</td>
                      
                      <td className="px-6 py-4">
                        {currentRole === 'admin' ? (
                          <select
                            value={currentStagedTag}
                            onChange={(e) => handleStageDocChange(doc.name, doc.tag, doc.access, doc.allow_download, 'tag', e.target.value)}
                            className={`text-xs font-semibold px-2.5 py-1 rounded-full border focus:outline-none cursor-pointer ${
                              pendingDocChanges[doc.name]?.tag 
                                ? 'bg-amber-100 text-amber-800 border-amber-300 ring-2 ring-amber-400/30 font-bold' 
                                : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                            }`}
                          >
                            {CATEGORY_TAGS.map(tag => (
                              <option key={tag} value={tag}>🏷️ {tag}</option>
                            ))}
                          </select>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 border border-indigo-200">
                            🏷️ {doc.tag || 'Nội bộ'}
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4 font-mono text-xs text-slate-500">{doc.date}</td>
                      
                      <td className="px-6 py-4">
                        {currentRole === 'admin' ? (
                          <select
                            value={currentStagedAccess}
                            onChange={(e) => handleStageDocChange(doc.name, doc.tag, doc.access, doc.allow_download, 'access', e.target.value)}
                            className={`text-xs font-bold px-2.5 py-1 rounded-full border focus:outline-none cursor-pointer uppercase ${
                              pendingDocChanges[doc.name]?.access 
                                ? 'bg-amber-100 text-amber-800 border-amber-300 ring-2 ring-amber-400/30' 
                                : 'bg-slate-100 text-slate-700 border-slate-300'
                            }`}
                          >
                            <option value="all">ALL</option>
                            <option value="hr">HR</option>
                            <option value="it">IT</option>
                            <option value="sales">SALES</option>
                            <option value="admin">ADMIN</option>
                          </select>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200 uppercase">
                            {doc.access}
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4">
                        {currentRole === 'admin' ? (
                          <select
                            value={currentStagedAllowDownload}
                            onChange={(e) => handleStageDocChange(doc.name, doc.tag, doc.access, doc.allow_download, 'allow_download', e.target.value)}
                            className={`text-xs font-semibold px-2 py-1 rounded-full border focus:outline-none cursor-pointer ${
                              pendingDocChanges[doc.name]?.allow_download 
                                ? 'bg-amber-100 text-amber-800 border-amber-300 ring-2 ring-amber-400/30 font-bold' 
                                : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            }`}
                          >
                            <option value="role_based">🎯 Role Based</option>
                            <option value="all">🌐 All Users</option>
                            <option value="admin_only">🔒 Admin Only</option>
                          </select>
                        ) : (
                          <span className="text-xs font-medium text-slate-500">
                            {doc.allow_download === 'all' ? '🌐 Tất cả' : doc.allow_download === 'role_based' ? '🎯 Phòng ban' : '🔒 Khóa'}
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4 text-xs font-medium text-emerald-600">{doc.chunks}</td>
                      
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          {canDownloadFile ? (
                            <button 
                              onClick={() => handleDownloadFile(doc.name)} 
                              className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer" 
                              title="Tải file gốc"
                            >
                              <Download className="w-4 h-4" />
                            </button>
                          ) : (
                            <Lock className="w-3.5 h-3.5 text-slate-300 inline mr-1" title="Chỉ được hỏi AI, không được tải file" />
                          )}

                          {currentRole === 'admin' && (
                            <button 
                              onClick={() => handleDeleteDoc(doc.name)} 
                              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer ml-1" 
                              title="Gỡ tài liệu khỏi CSDL"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {Object.keys(pendingDocChanges).length > 0 && (
        <div className="fixed bottom-6 right-6 bg-slate-900 text-white px-6 py-3.5 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-4 z-50">
          <div className="flex items-center gap-2 text-sm font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping"></span>
            <span>{Object.keys(pendingDocChanges).length} unsaved changes</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSaveAllDocChanges}
              disabled={isSavingDocs}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-xl text-sm transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
            >
              <span>{isSavingDocs ? 'Saving...' : 'Save Changes'}</span>
            </button>

            <button
              onClick={handleDiscardDocChanges}
              className="bg-slate-700 hover:bg-slate-600 text-slate-200 font-medium px-3.5 py-2 rounded-xl text-sm transition-all cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
