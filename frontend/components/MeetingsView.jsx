import React from 'react';
import { Building, Calendar as CalendarIcon, CheckSquare, Clock, Download, Globe, Menu, Plus, User, X } from 'lucide-react';

export default function MeetingsView({ app }) {
  const { getCalendarDays, currentCalendarDate, lang, t, setSidebarOpen, toggleLanguage, handlePrevMonth, handleToday, handleNextMonth, meetings, showCreateMeetingModal, setShowCreateMeetingModal, handleCreateMeetingSubmit, newMeetingForm, setNewMeetingForm, showMeetingModal, selectedMeeting, setShowMeetingModal, trackingAttendees, handleToggleAttendance, handleReasonChange, summaryInput, setSummaryInput, handleExportMeetingWord, isSavingAllTracking, handleSaveAllTrackingData } = app;
    const calendarDays = getCalendarDays();
    const currentMonthYearStr = currentCalendarDate.toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-US', { month: 'long', year: 'numeric' });

    return (
      <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden">
        <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="md:hidden p-1.5"><Menu className="w-5 h-5" /></button>
            <CalendarIcon className="w-5 h-5 text-purple-600" />
            <h2 className="font-semibold text-slate-800">{t.meetingTitle}</h2>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={toggleLanguage} className="flex items-center gap-1 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 py-1.5 px-3 rounded-md border border-slate-200 font-medium cursor-pointer uppercase">
              <Globe className="w-4 h-4" /> <span>{lang}</span>
            </button>
            <button
              onClick={() => setShowCreateMeetingModal(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm flex items-center gap-2 cursor-pointer transition-colors"
            >
              <Plus className="w-4 h-4" /> {t.btnNewMeeting}
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-6 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-bold text-slate-800 capitalize">{currentMonthYearStr}</h3>
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
                  <button onClick={handlePrevMonth} className="px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-white rounded-md transition-all cursor-pointer">{t.prevMonth}</button>
                  <button onClick={handleToday} className="px-2.5 py-1 text-xs font-bold text-indigo-600 hover:bg-white rounded-md transition-all cursor-pointer">{t.today}</button>
                  <button onClick={handleNextMonth} className="px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-white rounded-md transition-all cursor-pointer">{t.nextMonth}</button>
                </div>
              </div>

              <span className="text-xs font-semibold bg-purple-50 text-purple-700 px-3.5 py-1.5 rounded-full border border-purple-200">
                {meetings.length} {t.mtgSavedCount}
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              <div>{t.dayMon}</div><div>{t.dayTue}</div><div>{t.dayWed}</div><div>{t.dayThu}</div><div>{t.dayFri}</div><div className="text-rose-400">{t.daySat}</div><div className="text-rose-400">{t.daySun}</div>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {calendarDays.map((item, index) => {
                if (!item.day) {
                  return <div key={`empty-${index}`} className="min-h-[105px] bg-slate-100/30 rounded-xl border border-dashed border-slate-100"></div>;
                }

                const dayMeetings = meetings.filter(m => m.date === item.dateStr);

                return (
                  <div key={item.dateStr} className="min-h-[105px] bg-slate-50/70 border border-slate-200/80 rounded-xl p-2 flex flex-col justify-between hover:border-purple-400 transition-all hover:shadow-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-700 font-mono">{item.day}</span>
                      {dayMeetings.length > 0 && (
                        <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
                      )}
                    </div>

                    <div className="space-y-1 mt-1.5 flex-1 overflow-y-auto max-h-[80px]">
                      {dayMeetings.map(m => (
                        <button
                          key={m.id}
                          onClick={() => handleOpenTrackingModal(m)}
                          className="w-full text-left bg-purple-600 hover:bg-purple-700 text-white p-1.5 rounded-lg text-xs font-medium shadow-xs transition-all block cursor-pointer"
                        >
                          <div className="font-bold truncate">{m.title}</div>
                          <div className="text-[10px] opacity-85 mt-0.5">{m.start_time} - {m.location}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {showCreateMeetingModal && (
          <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl border border-slate-100">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5 text-purple-600" /> {t.modalMeetingTitle}
                </h3>
                <button onClick={() => setShowCreateMeetingModal(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleCreateMeetingSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.mtgTitleInput}</label>
                  <input 
                    type="text" 
                    value={newMeetingForm.title}
                    onChange={(e) => setNewMeetingForm({...newMeetingForm, title: e.target.value})}
                    placeholder="E.g. AI Project Evaluation Q4"
                    required
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.mtgDateInput}</label>
                    <input 
                      type="date" 
                      value={newMeetingForm.date}
                      onChange={(e) => setNewMeetingForm({...newMeetingForm, date: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.mtgLocationInput}</label>
                    <input 
                      type="text" 
                      value={newMeetingForm.location}
                      onChange={(e) => setNewMeetingForm({...newMeetingForm, location: e.target.value})}
                      placeholder="Meeting Room A - 3rd Floor"
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.mtgStartInput}</label>
                    <input 
                      type="time" 
                      value={newMeetingForm.start_time}
                      onChange={(e) => setNewMeetingForm({...newMeetingForm, start_time: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.mtgEndInput}</label>
                    <input 
                      type="time" 
                      value={newMeetingForm.end_time}
                      onChange={(e) => setNewMeetingForm({...newMeetingForm, end_time: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.mtgLeadInput}</label>
                    <input 
                      type="text" 
                      value={newMeetingForm.lead}
                      onChange={(e) => setNewMeetingForm({...newMeetingForm, lead: e.target.value})}
                      placeholder="Admin / PM"
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.mtgSecretaryInput}</label>
                    <input 
                      type="text" 
                      value={newMeetingForm.secretary_name}
                      onChange={(e) => setNewMeetingForm({...newMeetingForm, secretary_name: e.target.value})}
                      placeholder="Nguyễn Văn A"
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none"
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2.5 rounded-xl text-sm shadow-md transition-all mt-2 cursor-pointer"
                >
                  {t.btnConfirmMeeting}
                </button>
              </form>
            </div>
          </div>
        )}

        {showMeetingModal && selectedMeeting && (
          <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl p-6 max-w-4xl w-full shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-mono font-bold text-purple-600 bg-purple-50 px-2.5 py-1 rounded-md border border-purple-200">{selectedMeeting.id}</span>
                  <h3 className="font-bold text-slate-800 text-2xl mt-1.5">{selectedMeeting.title}</h3>
                  <div className="text-xs text-slate-500 mt-2 flex items-center gap-4 flex-wrap">
                    <span className="flex items-center gap-1 font-medium"><Clock className="w-4 h-4 text-purple-500" /> {selectedMeeting.start_time} - {selectedMeeting.end_time} ({selectedMeeting.date})</span>
                    <span className="flex items-center gap-1 font-medium"><Building className="w-4 h-4 text-purple-500" /> {selectedMeeting.location}</span>
                    <span className="flex items-center gap-1 font-medium"><User className="w-4 h-4 text-purple-500" /> {t.mtgLeadInput}: <strong>{selectedMeeting.lead || 'N/A'}</strong></span>
                  </div>
                </div>
                <button onClick={() => setShowMeetingModal(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer"><X className="w-6 h-6" /></button>
              </div>

              <div className="space-y-6 border-t border-slate-100 pt-5">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                      <CheckSquare className="w-4 h-4 text-indigo-600" /> {t.trackingTitle}
                    </h4>
                    <span className="text-xs text-slate-400">
                      {t.presentCount} <strong className="text-emerald-600">{trackingAttendees.filter(a => a.status === 'present').length}</strong> / {t.absentCount} <strong className="text-rose-600">{trackingAttendees.filter(a => a.status === 'absent').length}</strong>
                    </span>
                  </div>

                  <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-100 text-slate-600 uppercase font-semibold border-b border-slate-200">
                        <tr>
                          <th className="px-4 py-3 text-center">{t.colAttendance}</th>
                          <th className="px-4 py-3">{t.colUserId}</th>
                          <th className="px-4 py-3">{t.colFullName}</th>
                          <th className="px-4 py-3">{t.colStatusPresent}</th>
                          <th className="px-4 py-3">{t.colAbsentReason}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {trackingAttendees.map(att => (
                          <tr key={att.user_id} className="hover:bg-slate-100/50 transition-colors">
                            <td className="px-4 py-3 text-center">
                              <input 
                                type="checkbox"
                                checked={att.status === 'present'}
                                onChange={() => handleToggleAttendance(att.user_id)}
                                className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500 cursor-pointer"
                              />
                            </td>
                            <td className="px-4 py-3 font-mono font-bold text-slate-800">{att.user_id}</td>
                            <td className="px-4 py-3 font-semibold text-slate-800">{att.name}</td>
                            <td className="px-4 py-3">
                              {att.status === 'present' ? (
                                <span className="text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 inline-block">🟢 Present</span>
                              ) : (
                                <span className="text-rose-700 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200 inline-block">🔴 Absent</span>
                              )}
                            </td>
                            <td className="px-4 py-3">
                              {att.status === 'absent' ? (
                                <input 
                                  type="text"
                                  value={att.reason || ''}
                                  onChange={(e) => handleReasonChange(att.user_id, e.target.value)}
                                  placeholder="..."
                                  className="w-full px-2.5 py-1 bg-white border border-rose-200 rounded text-xs focus:outline-none focus:border-rose-400"
                                />
                              ) : (
                                <span className="text-slate-400 italic">-</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{t.mtgSummaryTitle}</h4>
                  <textarea 
                    value={summaryInput}
                    onChange={(e) => setSummaryInput(e.target.value)}
                    placeholder="..."
                    className="w-full p-3.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-purple-500/20 font-sans leading-relaxed"
                    rows={4}
                  />
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                  <button
                    onClick={() => handleExportMeetingWord(selectedMeeting.id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4" /> {t.btnExportWord}
                  </button>

                  <button
                    onClick={handleSaveAllTrackingData}
                    disabled={isSavingAllTracking}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2.5 px-6 rounded-xl text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <CheckSquare className="w-4 h-4" />
                    <span>{isSavingAllTracking ? t.btnSavingTracking : t.btnSaveAllTracking}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
}
