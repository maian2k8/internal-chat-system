import React from 'react';
import { Upload, X } from 'lucide-react';
import { CATEGORY_TAGS } from '../constants.js';

export default function UploadModal({
  isOpen,
  file,
  categoryTag,
  accessRole,
  allowDownload,
  isUploading,
  onClose,
  onSubmit,
  onFileChange,
  onCategoryChange,
  onAccessRoleChange,
  onAllowDownloadChange
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
            <Upload className="w-5 h-5 text-indigo-600" /> Upload & Config Access
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Select Document File</label>
            <input
              type="file"
              accept=".pdf,.docx,.doc"
              onChange={onFileChange}
              required
              className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Category Tag</label>
            <select
              value={categoryTag}
              onChange={(event) => onCategoryChange(event.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              {CATEGORY_TAGS.map(tag => (
                <option key={tag} value={tag}>🏷️ {tag}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Quyền Chat/Hỏi AI (RBAC)</label>
            <select
              value={accessRole}
              onChange={(event) => onAccessRoleChange(event.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="all">🌐 ALL (Tất cả nhân viên)</option>
              <option value="hr">👥 HR Dept</option>
              <option value="it">💻 IT Dept</option>
              <option value="sales">📈 SALES Dept</option>
              <option value="admin">🔒 ADMIN ONLY</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Quyền Tải File Gốc (Download Policy)</label>
            <select
              value={allowDownload}
              onChange={(event) => onAllowDownloadChange(event.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="role_based">🎯 Theo Phòng ban & Admin</option>
              <option value="all">🌐 Tất cả Nhân viên</option>
              <option value="admin_only">🔒 Chỉ Admin Tối cao</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={isUploading || !file}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-xl transition-all shadow-md text-sm mt-2 flex items-center justify-center gap-2 cursor-pointer"
          >
            {isUploading ? 'Vectorizing...' : 'Upload & Vectorize'}
          </button>
        </form>
      </div>
    </div>
  );
}
