import React from 'react';
import { CheckSquare, Clock, Globe, Menu, Plus, X } from 'lucide-react';

export default function TasksView({ app }) {
  const { tasks, taskFilterDept, setTaskFilterDept, t, setSidebarOpen, toggleLanguage, lang, currentRole, setShowCreateTaskModal, handleUpdateTaskStatus, handleDeleteTask, showCreateTaskModal, handleCreateTaskSubmit, newTaskForm, setNewTaskForm } = app;
    const filteredTasks = tasks.filter(t => taskFilterDept === 'all' || t.department === taskFilterDept);

    return (
      <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden">
        <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="md:hidden p-1.5"><Menu className="w-5 h-5" /></button>
            <CheckSquare className="w-5 h-5 text-blue-600" />
            <h2 className="font-semibold text-slate-800">{t.taskTitle}</h2>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={toggleLanguage} className="flex items-center gap-1 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 py-1.5 px-3 rounded-md border border-slate-200 font-medium cursor-pointer uppercase">
              <Globe className="w-4 h-4" /> <span>{lang}</span>
            </button>
            {currentRole === 'admin' && (
              <button
                onClick={() => setShowCreateTaskModal(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Plus className="w-4 h-4" /> {t.btnNewTask}
              </button>
            )}
          </div>
        </header>

        <div className="flex-1 overflow-auto p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t.statTotalTasks}</div>
              <div className="text-2xl font-bold text-slate-800 mt-1">{filteredTasks.length} <span className="text-sm font-normal text-slate-400">tasks</span></div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="text-xs font-semibold text-amber-500 uppercase tracking-wider">{t.statInProgress}</div>
              <div className="text-2xl font-bold text-amber-600 mt-1">{filteredTasks.filter(t => t.status === 'in_progress').length}</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="text-xs font-semibold text-emerald-500 uppercase tracking-wider">{t.statCompleted}</div>
              <div className="text-2xl font-bold text-emerald-600 mt-1">{filteredTasks.filter(t => t.status === 'completed').length}</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="text-xs font-semibold text-indigo-500 uppercase tracking-wider">{t.statTodo}</div>
              <div className="text-2xl font-bold text-indigo-600 mt-1">{filteredTasks.filter(t => t.status === 'todo').length}</div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500 uppercase">{t.filterDept}</span>
              <button onClick={() => setTaskFilterDept('all')} className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${taskFilterDept === 'all' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>{t.allDepts}</button>
              <button onClick={() => setTaskFilterDept('it')} className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${taskFilterDept === 'it' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>💻 IT Team</button>
              <button onClick={() => setTaskFilterDept('hr')} className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${taskFilterDept === 'hr' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>👥 HR Team</button>
              <button onClick={() => setTaskFilterDept('sales')} className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${taskFilterDept === 'sales' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>📈 Sales Team</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredTasks.map(task => (
              <div key={task.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between hover:border-blue-300 transition-all">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200">{task.id}</span>
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                      task.priority === 'Gấp' || task.priority === 'Urgent' ? 'bg-rose-100 text-rose-700' :
                      task.priority === 'Cao' || task.priority === 'High' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      🔥 {task.priority}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-800 text-base mb-1.5">{task.title}</h3>
                  <p className="text-xs text-slate-500 mb-4 line-clamp-2">{task.description}</p>

                  <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span className="text-slate-400">{t.taskTeam}</span>
                      <span className="font-semibold uppercase text-indigo-600">{task.department}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span className="text-slate-400">{t.taskAssignee}</span>
                      <span className="font-semibold">{task.assignee_name} ({task.assignee_id})</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span className="text-slate-400">{t.taskDeadline}</span>
                      <span className="font-bold text-rose-600 flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {task.deadline}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <select
                    value={task.status}
                    onChange={(e) => handleUpdateTaskStatus(task.id, e.target.value)}
                    className="text-xs font-bold px-2.5 py-1.5 rounded-lg border bg-slate-50 focus:outline-none cursor-pointer"
                  >
                    <option value="todo">⚪ {t.statTodo}</option>
                    <option value="in_progress">🟡 {t.statInProgress}</option>
                    <option value="completed">🟢 {t.statCompleted}</option>
                    <option value="on_hold">🔴 Hold</option>
                  </select>

                  {currentRole === 'admin' && (
                    <button onClick={() => handleDeleteTask(task.id)} className="text-xs text-rose-500 hover:text-rose-700 font-medium cursor-pointer">
                      Delete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {showCreateTaskModal && (
          <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl border border-slate-100">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                  <CheckSquare className="w-5 h-5 text-blue-600" /> {t.modalTaskTitle}
                </h3>
                <button onClick={() => setShowCreateTaskModal(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleCreateTaskSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.taskNameInput}</label>
                  <input 
                    type="text" 
                    value={newTaskForm.title}
                    onChange={(e) => setNewTaskForm({...newTaskForm, title: e.target.value})}
                    placeholder="E.g. Upgrade CSDL Server Q4"
                    required
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.taskDescInput}</label>
                  <textarea 
                    value={newTaskForm.description}
                    onChange={(e) => setNewTaskForm({...newTaskForm, description: e.target.value})}
                    placeholder="..."
                    rows={3}
                    className="w-full p-3 border border-slate-200 rounded-xl text-xs focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.taskDeptInput}</label>
                    <select 
                      value={newTaskForm.department}
                      onChange={(e) => setNewTaskForm({...newTaskForm, department: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none"
                    >
                      <option value="it">💻 IT Team</option>
                      <option value="hr">👥 HR Team</option>
                      <option value="sales">📈 Sales Team</option>
                      <option value="all">🌐 All Company</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.taskPriorityInput}</label>
                    <select 
                      value={newTaskForm.priority}
                      onChange={(e) => setNewTaskForm({...newTaskForm, priority: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none"
                    >
                      <option value="Gấp">🔥 Urgent</option>
                      <option value="Cao">⚡ High</option>
                      <option value="Trung bình">📘 Medium</option>
                      <option value="Thấp">🟢 Low</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.taskAssigneeNameInput}</label>
                    <input 
                      type="text" 
                      value={newTaskForm.assignee_name}
                      onChange={(e) => setNewTaskForm({...newTaskForm, assignee_name: e.target.value})}
                      placeholder="Trần Thị B"
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">{t.taskDeadline}</label>
                    <input 
                      type="date" 
                      value={newTaskForm.deadline}
                      onChange={(e) => setNewTaskForm({...newTaskForm, deadline: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none"
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-xl text-sm shadow-md transition-all mt-2 cursor-pointer"
                >
                  {t.btnConfirmTask}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    );
}
