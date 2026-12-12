import React, { useState, useEffect, useRef } from 'react';
import DatabaseView from './components/DatabaseView.jsx';
import TasksView from './components/TasksView.jsx';
import MeetingsView from './components/MeetingsView.jsx';
import ContactsView from './components/ContactsView.jsx';
import AdminContactsView from './components/AdminContactsView.jsx';
import UserManagementView from './components/UserManagementView.jsx';
import UploadModal from './components/UploadModal.jsx';

import LoginScreen from './components/LoginScreen.jsx';
import Sidebar from './components/Sidebar.jsx';
import ChatArea from './components/ChatArea.jsx';



const TRANSLATIONS = {
  vi: {
    appTitle: 'CorpAI Hub',
    subTitle: 'Hệ thống Trợ lý AI & Tri thức Nội bộ Doanh nghiệp',
    loginTitle: 'Đăng nhập Hệ thống',
    userIdLabel: 'Mã Nhân viên (User ID)',
    passwordLabel: 'Mật khẩu',
    loginBtn: 'Đăng nhập Hệ thống',
    ssoFooter: 'Xác thực an toàn nội bộ (Enterprise SSO)',
    newChat: 'Chat Mới',
    database: 'Cơ sở dữ liệu',
    userMgmt: 'Quản lý Nhân viên',
    contacts: 'Danh bạ Email',
    adminContacts: 'Giám sát Email (Admin)',
    meetings: 'Lịch Cuộc họp',
    tasks: 'Quản lý Công việc',
    chatHistory: 'Lịch sử trò chuyện',
    logout: 'Đăng xuất',
    uploadBtn: 'Upload Tài liệu',
    placeholder: 'Hỏi AI nội bộ (Nhấn Enter để gửi)...',
    securityFooter: 'Hệ thống mã hóa dữ liệu đầu-cuối. Cam kết Zero Data Retention (Không dùng dữ liệu để train AI).',
    airGapped: 'Local Mode: Air-Gapped',
    download: 'Tải file gốc',
    thinking: 'Đang xử lý dữ liệu...',
    page: 'Trang',
    docTableTitle: 'Quản lý Tri thức Vector DB',
    userTableTitle: 'Danh sách Tài khoản & Phân quyền User ID',
    searchPlaceholder: 'Tìm kiếm tài liệu...',
    colName: 'Tên tài liệu',
    colType: 'Định dạng / Size',
    colTag: 'Nhãn Nội dung',
    colDate: 'Ngày lập chỉ mục',
    colAccess: 'Phân quyền (RBAC)',
    colStatus: 'Trạng thái Vector',
    colAction: 'Thao tác',
    statTotal: 'Tổng số tài liệu',
    statIndexed: 'Đã Vectorize',
    statStorage: 'Dung lượng Vector DB',
    
    // TASK DASHBOARD
    taskTitle: 'Task Management Dashboard (Phân công & Tiến độ)',
    btnNewTask: '+ Phân công công việc mới',
    statTotalTasks: 'Tổng công việc',
    statInProgress: 'Đang thực hiện',
    statCompleted: 'Đã hoàn thành',
    statTodo: 'Chưa bắt đầu',
    filterDept: 'Lọc theo Phòng ban:',
    allDepts: 'Tất cả',
    taskAssignee: 'Người thực hiện:',
    taskTeam: 'Team phụ trách:',
    taskDeadline: 'Hạn chót (Deadline):',
    modalTaskTitle: 'Phân công Công việc Mới (Admin)',
    taskNameInput: 'Tên công việc',
    taskDescInput: 'Mô tả chi tiết công việc',
    taskDeptInput: 'Gán cho Team / Phòng ban',
    taskPriorityInput: 'Mức độ ưu tiên',
    taskAssigneeNameInput: 'Tên Người thực hiện',
    btnConfirmTask: 'Tạo & Phân công Công việc',
    
    // MEETINGS & CALENDAR
    meetingTitle: 'Quản lý Lịch Cuộc họp Doanh nghiệp',
    btnNewMeeting: 'Lên lịch cuộc họp mới',
    prevMonth: '◄ Tháng trước',
    today: 'Hôm nay',
    nextMonth: 'Tháng sau ►',
    mtgSavedCount: 'cuộc họp lưu trên CSDL',
    dayMon: 'Thứ 2', dayTue: 'Thứ 3', dayWed: 'Thứ 4', dayThu: 'Thứ 5', dayFri: 'Thứ 6', daySat: 'Thứ 7', daySun: 'CN',
    modalMeetingTitle: 'Lên Lịch Cuộc họp Mới',
    mtgTitleInput: 'Tiêu đề cuộc họp',
    mtgDateInput: 'Ngày diễn ra',
    mtgLocationInput: 'Địa điểm / Phòng họp',
    mtgStartInput: 'Giờ bắt đầu',
    mtgEndInput: 'Giờ kết thúc',
    mtgLeadInput: 'Người chủ trì (Lead)',
    mtgSecretaryInput: 'Thư ký biên bản',
    btnConfirmMeeting: 'Xác nhận Lên lịch Cuộc họp',
    trackingTitle: 'Bảng Điểm danh Nhân viên (Tích ô để chuyển trạng thái)',
    presentCount: 'Có mặt:',
    absentCount: 'Vắng mặt:',
    colAttendance: 'Tích điểm danh',
    colUserId: 'Mã NV',
    colFullName: 'Họ và Tên Nhân viên',
    colStatusPresent: 'Trạng thái',
    colAbsentReason: 'Lý do vắng mặt (nếu có)',
    mtgSummaryTitle: 'Tóm tắt Nội dung & Kết luận cuộc họp (Do Thư ký ghi nhận)',
    btnExportWord: 'Xuất Biên bản cuộc họp (.docx)',
    btnSaveAllTracking: 'Lưu Tất Cả Thông Tin',
    btnSavingTracking: 'Đang lưu CSDL...',

    // CONTACTS & EMAIL
    contactsTitle: 'Danh bạ Email Nội bộ Doanh nghiệp',
    adminContactsTitle: 'Trang Giám sát & Quản trị Email Hệ thống',
    searchContactPlaceholder: 'Tra cứu theo Tên, Email, Mã NV hoặc Phòng ban...',
    colEmail: 'Địa chỉ Email',
    colDepartment: 'Phòng ban',
    colPosition: 'Chức vụ'
  },
  en: {
    appTitle: 'CorpAI Hub',
    subTitle: 'Enterprise AI Assistant & Internal Knowledge System',
    loginTitle: 'System Login',
    userIdLabel: 'Employee ID (User ID)',
    passwordLabel: 'Password',
    loginBtn: 'Log In System',
    ssoFooter: 'Secure Internal SSO Authentication',
    newChat: 'New Chat',
    database: 'Knowledge Base',
    userMgmt: 'User Management',
    contacts: 'Email Contacts',
    adminContacts: 'Email Oversight (Admin)',
    meetings: 'Meeting Calendar',
    tasks: 'Task Dashboard',
    chatHistory: 'Chat History',
    logout: 'Logout',
    uploadBtn: 'Upload Doc',
    placeholder: 'Ask Internal AI (Press Enter)...',
    securityFooter: 'End-to-end data encryption. Zero Data Retention commitment (Data is never used to train AI models).',
    airGapped: 'Local Mode: Air-Gapped',
    download: 'Original File',
    thinking: 'Processing query...',
    page: 'Page',
    docTableTitle: 'Vector DB Knowledge Management',
    userTableTitle: 'User ID Access Control List',
    searchPlaceholder: 'Search documents...',
    colName: 'Document Name',
    colType: 'Format / Size',
    colTag: 'Category Tag',
    colDate: 'Indexed Date',
    colAccess: 'Access Control',
    colStatus: 'Vector Status',
    colAction: 'Actions',
    statTotal: 'Total Documents',
    statIndexed: 'Vectorized',
    statStorage: 'Vector Storage',

    // TASK DASHBOARD
    taskTitle: 'Task Management Dashboard (Assignment & Progress)',
    btnNewTask: 'Assign New Task',
    statTotalTasks: 'Total Tasks',
    statInProgress: 'In Progress',
    statCompleted: 'Completed',
    statTodo: 'To Do',
    filterDept: 'Filter by Dept:',
    allDepts: 'All',
    taskAssignee: 'Assignee:',
    taskTeam: 'Department:',
    taskDeadline: 'Deadline:',
    modalTaskTitle: 'Assign New Task (Admin)',
    taskNameInput: 'Task Title',
    taskDescInput: 'Detailed Description',
    taskDeptInput: 'Department / Team',
    taskPriorityInput: 'Priority Level',
    taskAssigneeNameInput: 'Assignee Name',
    btnConfirmTask: 'Create & Assign Task',

    // MEETINGS & CALENDAR
    meetingTitle: 'Enterprise Meeting Calendar Management',
    btnNewMeeting: 'Schedule New Meeting',
    prevMonth: '◄ Prev Month',
    today: 'Today',
    nextMonth: 'Next Month ►',
    mtgSavedCount: 'meetings saved in DB',
    dayMon: 'Mon', dayTue: 'Tue', dayWed: 'Wed', dayThu: 'Thu', dayFri: 'Fri', daySat: 'Sat', daySun: 'Sun',
    modalMeetingTitle: 'Schedule New Meeting',
    mtgTitleInput: 'Meeting Title',
    mtgDateInput: 'Meeting Date',
    mtgLocationInput: 'Location / Room',
    mtgStartInput: 'Start Time',
    mtgEndInput: 'End Time',
    mtgLeadInput: 'Meeting Lead',
    mtgSecretaryInput: 'Secretary',
    btnConfirmMeeting: 'Confirm Meeting Schedule',
    trackingTitle: 'Employee Attendance Roster (Toggle Checkbox)',
    presentCount: 'Present:',
    absentCount: 'Absent:',
    colAttendance: 'Attendance Check',
    colUserId: 'User ID',
    colFullName: 'Full Name',
    colStatusPresent: 'Status',
    colAbsentReason: 'Reason for Absence (if any)',
    mtgSummaryTitle: 'Meeting Minutes & Summary (Logged by Secretary)',
    btnExportWord: 'Export Meeting Minutes (.docx)',
    btnSaveAllTracking: 'Save All Information',
    btnSavingTracking: 'Saving DB...',

    // CONTACTS & EMAIL
    contactsTitle: 'Enterprise Internal Email Directory',
    adminContactsTitle: 'System Email Oversight & Management',
    searchContactPlaceholder: 'Search by Name, Email, User ID or Dept...',
    colEmail: 'Official Email',
    colDepartment: 'Department',
    colPosition: 'Position'
  },
  de: {
    appTitle: 'CorpAI Hub',
    subTitle: 'KI-Assistent & Internes Wissenssystem',
    loginTitle: 'System-Anmeldung',
    userIdLabel: 'Mitarbeiter-ID (User ID)',
    passwordLabel: 'Passwort',
    loginBtn: 'Anmelden',
    ssoFooter: 'Sichere interne SSO-Authentifizierung',
    newChat: 'Neuer Chat',
    database: 'Wissensdatenbank',
    userMgmt: 'Benutzerverwaltung',
    contacts: 'E-Mail-Kontakte',
    adminContacts: 'E-Mail-Überwachung',
    meetings: 'Besprechungskalender',
    tasks: 'Aufgaben-Dashboard',
    chatHistory: 'Chat-Verlauf',
    logout: 'Abmelden',
    uploadBtn: 'Dokument hochladen',
    placeholder: 'Fragen Sie die interne KI (Eingabetaste)...',
    securityFooter: 'Ende-zu-Ende-Datenverschlüsselung. Zero Data Retention Verpflichtung.',
    airGapped: 'Lokaler Modus: Air-Gapped',
    download: 'Originaldatei',
    thinking: 'Datenverarbeitung...',
    page: 'Seite',
    docTableTitle: 'Vektor-DB Wissensverwaltung',
    userTableTitle: 'Benutzer-Zugriffssteuerungsliste',
    searchPlaceholder: 'Dokumente suchen...',
    colName: 'Dokumentenname',
    colType: 'Format / Größe',
    colTag: 'Kategorie-Tag',
    colDate: 'Indiziertes Datum',
    colAccess: 'Zugriffskontrolle',
    colStatus: 'Vektor-Status',
    colAction: 'Aktionen',
    statTotal: 'Gesamte Dokumente',
    statIndexed: 'Vektorisiert',
    statStorage: 'Vektor-Speicher',

    // TASK DASHBOARD
    taskTitle: 'Aufgaben-Verwaltungs-Dashboard',
    btnNewTask: '+ Neue Aufgabe zuweisen',
    statTotalTasks: 'Gesamte Aufgaben',
    statInProgress: 'In Bearbeitung',
    statCompleted: 'Abgeschlossen',
    statTodo: 'Offen',
    filterDept: 'Nach Abteilung filtern:',
    allDepts: 'Alle',
    taskAssignee: 'Zugewiesen an:',
    taskTeam: 'Team:',
    taskDeadline: 'Frist:',
    modalTaskTitle: 'Neue Aufgabe zuweisen (Admin)',
    taskNameInput: 'Aufgabenname',
    taskDescInput: 'Detaillierte Beschreibung',
    taskDeptInput: 'Abteilung',
    taskPriorityInput: 'Priorität',
    taskAssigneeNameInput: 'Name des Bearbeiters',
    btnConfirmTask: 'Aufgabe erstellen',

    // MEETINGS & CALENDAR
    meetingTitle: 'Unternehmens-Besprechungskalender',
    btnNewMeeting: 'Neues Treffen planen',
    prevMonth: '◄ Vorheriger Monat',
    today: 'Heute',
    nextMonth: 'Nächster Monat ►',
    mtgSavedCount: 'Gespeicherte Meetings',
    dayMon: 'Mo', dayTue: 'Di', dayWed: 'Mi', dayThu: 'Do', dayFri: 'Fr', daySat: 'Sa', daySun: 'So',
    modalMeetingTitle: 'Neues Treffen planen',
    mtgTitleInput: 'Titel des Treffens',
    mtgDateInput: 'Datum',
    mtgLocationInput: 'Ort / Raum',
    mtgStartInput: 'Startzeit',
    mtgEndInput: 'Endzeit',
    mtgLeadInput: 'Leiter',
    mtgSecretaryInput: 'Schriftführer',
    btnConfirmMeeting: 'Termin bestätigen',
    trackingTitle: 'Anwesenheitsliste der Mitarbeiter',
    presentCount: 'Anwesend:',
    absentCount: 'Abwesend:',
    colAttendance: 'Anwesenheit',
    colUserId: 'Benutzer-ID',
    colFullName: 'Vollständiger Name',
    colStatusPresent: 'Status',
    colAbsentReason: 'Grund für Abwesenheit',
    mtgSummaryTitle: 'Zusammenfassung & Protokoll',
    btnExportWord: 'Protokoll exportieren (.docx)',
    btnSaveAllTracking: 'Alle Daten speichern',
    btnSavingTracking: 'Speichern...',

    // CONTACTS & EMAIL
    contactsTitle: 'Internes E-Mail-Verzeichnis',
    adminContactsTitle: 'System-E-Mail-Verwaltung',
    searchContactPlaceholder: 'Suche nach Name, E-Mail, ID...',
    colEmail: 'Offizielle E-Mail',
    colDepartment: 'Abteilung',
    colPosition: 'Position'
  }
};
const initialDocuments = [
  
  { id: 4, name: 'Demo_data', type: 'PDF', size: '5.6 MB', tag: 'Dự án', date: '2026-03-20', access: 'admin', allow_download: 'admin_only', chunks: 310, status: 'Ready' }
];

export default function InternalChatbotApp() {
  const [lang, setLang] = useState('vi'); // 'vi' | 'en' | 'de'
  const t = TRANSLATIONS[lang] || TRANSLATIONS.vi;

  // STATE ĐO LƯỜNG DUNG LƯỢNG LƯU TRỮ THỰC TẾ
  const [storageInfo, setStorageInfo] = useState({
    vector_db_size: '0 B',
    uploaded_files_size: '0 B',
    total_storage_size: '0 B'
  });

  // STATE ĐĂNG NHẬP
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [loginUserId, setLoginUserId] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [currentRole, setCurrentRole] = useState('hr');
  const [view, setView] = useState('chat'); // 'chat' | 'database' | 'users' | 'contacts' | 'admin-contacts' | 'meetings' | 'tasks'
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  // STATE METADATA PENDING CHANGES
  const [pendingDocChanges, setPendingDocChanges] = useState({});
  const [isSavingDocs, setIsSavingDocs] = useState(false);

  // STATE MODAL UPLOAD TÀI LIỆU
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadFileObj, setUploadFileObj] = useState(null);
  const [uploadCategoryTag, setUploadCategoryTag] = useState('Nội bộ');
  const [uploadAccessRole, setUploadAccessRole] = useState('all');
  const [uploadAllowDownload, setUploadAllowDownload] = useState('role_based'); // 'role_based' | 'all' | 'admin_only'

  // STATE DANH SÁCH DỮ LIỆU
  const [documents, setDocuments] = useState(initialDocuments);
  const [userList, setUserList] = useState([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [userListError, setUserListError] = useState('');
  const [contacts, setContacts] = useState([]);
  const [isLoadingContacts, setIsLoadingContacts] = useState(false);
  const [contactsError, setContactsError] = useState('');
  const [contactSearch, setContactSearch] = useState('');

  // STATE CUỘC HỌP & LỊCH ĐỘNG
  const [meetings, setMeetings] = useState([]);
  const [selectedMeeting, setSelectedMeeting] = useState(null);
  const [showMeetingModal, setShowMeetingModal] = useState(false);
  const [summaryInput, setSummaryInput] = useState('');
  const [trackingAttendees, setTrackingAttendees] = useState([]);
  const [isSavingAllTracking, setIsSavingAllTracking] = useState(false);

  const [currentCalendarDate, setCurrentCalendarDate] = useState(new Date(2026, 9, 1));
  const [showCreateMeetingModal, setShowCreateMeetingModal] = useState(false);
  const [newMeetingForm, setNewMeetingForm] = useState({
    title: '',
    date: '2026-10-15',
    start_time: '09:00',
    end_time: '10:30',
    location: 'Phòng Họp A - Tầng 3',
    lead: 'Quản trị viên Hệ thống',
    secretary: 'NV001',
    secretary_name: 'Nguyễn Văn A'
  });

  // STATE TASK DASHBOARD
  const [tasks, setTasks] = useState([]);
  const [showCreateTaskModal, setShowCreateTaskModal] = useState(false);
  const [taskFilterDept, setTaskFilterDept] = useState('all');
  const [newTaskForm, setNewTaskForm] = useState({
    title: '',
    description: '',
    department: 'it',
    assignee_id: 'NV002',
    assignee_name: 'Trần Thị B',
    priority: 'Trung bình',
    deadline: '2026-10-25'
  });

  // STATE FORM USER & CONTACT
  const [selectedUser, setSelectedUser] = useState({ user_id: '', name: '', role: 'hr', password: '', is_active: true });
  const [isEditingUser, setIsEditingUser] = useState(false);
  const [selectedContact, setSelectedContact] = useState({ user_id: '', name: '', email: '', department: 'Kỹ thuật (IT)', position: '' });
  const [isEditingContact, setIsEditingContact] = useState(false);

  // STATE CHAT RAG
  const [chats, setChats] = useState([
    {
      id: 'chat-1',
      title: lang === 'vi' ? 'Trò chuyện' : 'Conversation',
      messages: []
    }
  ]);
  const [activeChatId, setActiveChatId] = useState('chat-1');
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);
  const activeChat = chats.find(c => c.id === activeChatId) || { messages: [] };

  useEffect(() => {
    const savedUser = localStorage.getItem('corpai_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        setUserInfo(parsed);
        setCurrentRole(parsed.role);
        setIsLoggedIn(true);
      } catch (e) {
        localStorage.removeItem('corpai_user');
      }
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChat.messages, isTyping]);

  // HÀM ĐỔI NGÔN NGỮ CÓ XOAY VÒNG (VI -> EN -> DE -> VI)
  const toggleLanguage = () => {
    if (lang === 'vi') setLang('en');
    else if (lang === 'en') setLang('de');
    else setLang('vi');
  };

  // HÀM ĐĂNG NHẬP
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');

    if (!loginUserId.trim() || !loginPassword.trim()) {
      setLoginError(lang === 'vi' ? 'Vui lòng nhập đầy đủ Mã nhân viên và Mật khẩu!' : 'Please enter Employee ID and Password!');
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: loginUserId.trim(),
          password: loginPassword.trim()
        })
      });

      const data = await response.json();

      if (response.ok) {
        setUserInfo(data.user);
        setCurrentRole(data.user.role);
        setIsLoggedIn(true);
        localStorage.setItem('corpai_user', JSON.stringify(data.user));
        setLoginPassword('');
      } else {
        setLoginError(data.detail || 'Login failed!');
      }
    } catch (error) {
      setLoginError(lang === 'vi' ? 'Không thể kết nối tới Máy chủ Backend!' : 'Cannot connect to Backend Server!');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('corpai_user');
    setIsLoggedIn(false);
    setUserInfo(null);
    setView('chat');
  };

  // FETCH DỮ LIỆU TỪ BACKEND
  const fetchUserList = async () => {
    if (currentRole !== 'admin') return;
    setIsLoadingUsers(true);
    setUserListError('');
    try {
      const response = await fetch(`http://localhost:8000/api/admin/users?admin_role=${currentRole}`);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || 'Không thể tải danh sách nhân viên.');
      }
      setUserList(Array.isArray(data.users) ? data.users : []);
    } catch (error) {
      console.error("Lỗi lấy danh sách User:", error);
      setUserListError(error instanceof Error ? error.message : 'Không thể kết nối API quản lý nhân viên.');
    } finally {
      setIsLoadingUsers(false);
    }
  };

  const fetchDocuments = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/documents');
      if (response.ok) {
        const data = await response.json();
        if (data.documents && data.documents.length > 0) {
          setDocuments(data.documents);
        }
        if (data.storage_info) {
          setStorageInfo(data.storage_info); // Cập nhật dung lượng thực từ server
        }
      }
    } catch (error) {
      console.error("Lỗi khi tải danh sách tài liệu:", error);
    }
  };

  const fetchContacts = async () => {
    setIsLoadingContacts(true);
    setContactsError('');
    try {
      const response = await fetch('http://localhost:8000/api/contacts');
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || 'Không thể tải danh bạ nhân viên.');
      }
      setContacts(Array.isArray(data.contacts) ? data.contacts : []);
    } catch (error) {
      console.error("Lỗi lấy danh bạ email:", error);
      setContactsError(error instanceof Error ? error.message : 'Không thể kết nối API danh bạ.');
    } finally {
      setIsLoadingContacts(false);
    }
  };

  const fetchMeetings = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/meetings');
      if (response.ok) {
        const data = await response.json();
        setMeetings(data.meetings || []);
      }
    } catch (error) {
      console.error("Lỗi lấy danh sách cuộc họp:", error);
    }
  };

  const fetchTasks = async () => {
    try {
      const response = await fetch(`http://localhost:8000/api/tasks?user_role=${currentRole}&user_id=${userInfo?.user_id}`);
      if (response.ok) {
        const data = await response.json();
        setTasks(data.tasks || []);
      }
    } catch (error) {
      console.error("Lỗi lấy danh sách task:", error);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      if (view === 'database') fetchDocuments();
      if (view === 'users') fetchUserList();
      if (view === 'contacts' || view === 'admin-contacts') fetchContacts();
      if (view === 'meetings') fetchMeetings();
      if (view === 'tasks') fetchTasks();
    }
  }, [view, currentRole, isLoggedIn]);

  // HÀM XÓA / GỠ TÀI LIỆU KHỎI HỆ THỐNG
  const handleDeleteDoc = async (fileName) => {
    if (currentRole !== 'admin') {
      alert("⚠️ Chỉ Admin mới có quyền gỡ tài liệu khỏi CSDL!");
      return;
    }

    if (!window.confirm(`XÁC NHẬN GỠ TÀI LIỆU:\n\nBạn có chắc chắn muốn gỡ vĩnh viễn tài liệu '${fileName}'?\nThao tác này sẽ xóa File gốc và toàn bộ Vector Chunks.`)) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:8000/api/documents/${fileName}?admin_role=${currentRole}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (response.ok) {
        alert(`✓ ${data.message}`);
        fetchDocuments();
      } else {
        alert(`x Lỗi: ${data.detail}`);
      }
    } catch (error) {
      alert("x Lỗi kết nối tới máy chủ Backend!");
    }
  };

  // HÀM QUẢN LÝ USER
  const handleSaveUser = async (e) => {
    e.preventDefault();
    if (!selectedUser.user_id || !selectedUser.name) {
      alert("Vui lòng điền đầy đủ Mã nhân viên và Họ tên!");
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/api/admin/manage-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          admin_role: currentRole,
          user_id: selectedUser.user_id,
          name: selectedUser.name,
          role: selectedUser.role,
          password: selectedUser.password,
          is_active: selectedUser.is_active
        })
      });

      const data = await response.json();

      if (response.ok) {
        alert(`✓ ${data.message}`);
        setSelectedUser({ user_id: '', name: '', role: 'hr', password: '', is_active: true });
        setIsEditingUser(false);
        fetchUserList();
      } else {
        alert(`x Lỗi: ${data.detail}`);
      }
    } catch (error) {
      alert("x Lỗi kết nối máy chủ Backend!");
    }
  };

  const handleToggleUserStatus = async (user) => {
    if (user.user_id === 'ADMIN01') {
      alert("Không thể vô hiệu hóa tài khoản Admin tối cao!");
      return;
    }

    const newStatus = !user.is_active;
    const statusText = newStatus ? "KÍCH HOẠT LẠI" : "DỪNG HOẠT ĐỘNG";

    if (!window.confirm(`Bạn có chắc muốn ${statusText} tài khoản ${user.user_id} (${user.name})?`)) return;

    try {
      const response = await fetch('http://localhost:8000/api/admin/manage-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          admin_role: currentRole,
          user_id: user.user_id,
          name: user.name,
          role: user.role,
          is_active: newStatus
        })
      });

      if (response.ok) {
        fetchUserList();
      } else {
        alert("x Lỗi khi cập nhật trạng thái!");
      }
    } catch (error) {
      alert("Lỗi kết nối máy chủ!");
    }
  };

  // HÀM METADATA TÀI LIỆU
  const handleStageDocChange = (fileName, currentTag, currentAccess, currentAllowDownload, field, newValue) => {
    if (currentRole !== 'admin') {
      alert("Chỉ Admin mới có quyền chỉnh sửa!");
      return;
    }

    setPendingDocChanges(prev => {
      const existing = prev[fileName] || { 
        tag: currentTag, 
        access: currentAccess, 
        allow_download: currentAllowDownload || 'role_based' 
      };
      return {
        ...prev,
        [fileName]: {
          ...existing,
          [field]: newValue
        }
      };
    });
  };

  const handleSaveAllDocChanges = async () => {
    const fileNames = Object.keys(pendingDocChanges);
    if (fileNames.length === 0) return;

    setIsSavingDocs(true);
    try {
      for (const fileName of fileNames) {
        const change = pendingDocChanges[fileName];
        await fetch('http://localhost:8000/api/documents/update-meta', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            filename: fileName,
            category_tag: change.tag,
            access_role: change.access,
            allow_download: change.allow_download,
            admin_role: currentRole
          })
        });
      }

      setPendingDocChanges({});
      alert("✓ Đã lưu toàn bộ thay đổi vào CSDL thành công!");
      fetchDocuments();
    } catch (error) {
      alert("x Lỗi khi lưu thay đổi!");
    } finally {
      setIsSavingDocs(false);
    }
  };

  const handleDiscardDocChanges = () => {
    setPendingDocChanges({});
  };

  // LOGIC ĐỘNG CHO QUẢN LÝ LỊCH CUỘC HỌP
  const handlePrevMonth = () => {
    setCurrentCalendarDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentCalendarDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const handleToday = () => {
    setCurrentCalendarDate(new Date());
  };

  const getCalendarDays = () => {
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();

    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const startingDayIndex = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

    const days = [];
    for (let i = 0; i < startingDayIndex; i++) {
      days.push({ day: null, dateStr: null });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const monthStr = (month + 1) < 10 ? `0${month + 1}` : `${month + 1}`;
      const dayStr = d < 10 ? `0${d}` : `${d}`;
      days.push({
        day: d,
        dateStr: `${year}-${monthStr}-${dayStr}`
      });
    }

    return days;
  };

  const handleOpenTrackingModal = (meeting) => {
    setSelectedMeeting(meeting);
    setSummaryInput(meeting.summary || '');
    setTrackingAttendees(meeting.attendees || []);
    setShowMeetingModal(true);
  };

  const handleToggleAttendance = (userId) => {
    setTrackingAttendees(prev => prev.map(att => {
      if (att.user_id === userId) {
        const isCurrentlyPresent = att.status === 'present';
        return {
          ...att,
          status: isCurrentlyPresent ? 'absent' : 'present',
          reason: isCurrentlyPresent ? att.reason || (lang === 'vi' ? 'Chưa nhập lý do' : 'No reason') : ''
        };
      }
      return att;
    }));
  };

  const handleReasonChange = (userId, newReason) => {
    setTrackingAttendees(prev => prev.map(att => {
      if (att.user_id === userId) {
        return { ...att, reason: newReason };
      }
      return att;
    }));
  };

  const handleSaveAllTrackingData = async () => {
    if (!selectedMeeting) return;
    setIsSavingAllTracking(true);

    try {
      const response = await fetch('http://localhost:8000/api/meetings/manage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...selectedMeeting,
          summary: summaryInput,
          attendees: trackingAttendees,
          user_id: userInfo?.user_id,
          user_role: currentRole
        })
      });

      const data = await response.json();
      if (response.ok) {
        alert("✓ " + (lang === 'vi' ? "Đã lưu tất cả thông tin điểm danh & tóm tắt cuộc họp!" : "Saved all attendance and summary details!"));
        setShowMeetingModal(false);
        fetchMeetings();
      } else {
        alert(`x Lỗi: ${data.detail}`);
      }
    } catch (error) {
      alert("Lỗi kết nối máy chủ!");
    } finally {
      setIsSavingAllTracking(false);
    }
  };

  const handleCreateMeetingSubmit = async (e) => {
    e.preventDefault();
    if (!newMeetingForm.title.trim()) {
      alert("Vui lòng nhập tiêu đề cuộc họp!");
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/api/meetings/manage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newMeetingForm,
          user_id: userInfo?.user_id,
          user_role: currentRole
        })
      });

      const data = await response.json();
      if (response.ok) {
        alert("✓ " + (lang === 'vi' ? "Đã lên lịch cuộc họp thành công!" : "Meeting scheduled successfully!"));
        setShowCreateMeetingModal(false);
        setNewMeetingForm({
          title: '',
          date: '2026-10-15',
          start_time: '09:00',
          end_time: '10:30',
          location: 'Phòng Họp A - Tầng 3',
          lead: 'Quản trị viên Hệ thống',
          secretary: 'NV001',
          secretary_name: 'Nguyễn Văn A'
        });
        fetchMeetings();
      } else {
        alert(`x Lỗi: ${data.detail}`);
      }
    } catch (error) {
      alert("Lỗi kết nối máy chủ!");
    }
  };

  const handleExportMeetingWord = async (meetingId) => {
    try {
      const response = await fetch(`http://localhost:8000/api/meetings/${meetingId}/export-word`);
      if (!response.ok) throw new Error("Lỗi khi xuất file Word!");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Bien_Ban_Hop_${meetingId}.docx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (error) {
      alert(`x Lỗi xuất file Word: ${error.message}`);
    }
  };

  // LOGIC TASK DASHBOARD
  const handleCreateTaskSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8000/api/tasks/manage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newTaskForm,
          user_role: currentRole
        })
      });
      if (response.ok) {
        alert("✓ " + (lang === 'vi' ? "Đã phân công công việc mới thành công!" : "New task assigned successfully!"));
        setShowCreateTaskModal(false);
        setNewTaskForm({ title: '', description: '', department: 'it', assignee_id: 'NV002', assignee_name: 'Trần Thị B', priority: 'Trung bình', deadline: '2026-10-25' });
        fetchTasks();
      }
    } catch (e) {
      alert("Lỗi kết nối máy chủ!");
    }
  };

  const handleUpdateTaskStatus = async (taskId, newStatus) => {
    try {
      const response = await fetch('http://localhost:8000/api/tasks/update-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          task_id: taskId,
          status: newStatus,
          user_id: userInfo?.user_id
        })
      });
      if (response.ok) {
        fetchTasks();
      }
    } catch (e) {
      alert("Lỗi cập nhật!");
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm(`Bạn có chắc muốn xóa công việc ${taskId}?`)) return;
    try {
      const response = await fetch(`http://localhost:8000/api/tasks/${taskId}?admin_role=${currentRole}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        fetchTasks();
      }
    } catch (e) {
      alert("Lỗi xóa công việc!");
    }
  };

  // HÀM QUẢN LÝ CONTACT EMAIL
  const handleSaveContact = async (e) => {
    e.preventDefault();
    if (!selectedContact.user_id || !selectedContact.email) {
      alert("Vui lòng điền đầy đủ Mã nhân viên và Email!");
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/api/contacts/manage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...selectedContact,
          admin_role: currentRole
        })
      });

      const data = await response.json();
      if (response.ok) {
        alert(`✓ ${data.message}`);
        setSelectedContact({ user_id: '', name: '', email: '', department: 'Kỹ thuật (IT)', position: '' });
        setIsEditingContact(false);
        fetchContacts();
      } else {
        alert(`x Lỗi: ${data.detail}`);
      }
    } catch (error) {
      alert("Không thể kết nối máy chủ!");
    }
  };

  const handleDeleteContact = async (userId) => {
    if (!window.confirm(`Bạn có chắc chắn muốn xóa nhân viên ${userId} khỏi danh bạ email không?`)) return;

    try {
      const response = await fetch(`http://localhost:8000/api/contacts/${userId}?admin_role=${currentRole}`, {
        method: 'DELETE'
      });

      const data = await response.json();
      if (response.ok) {
        alert(`✓ ${data.message}`);
        fetchContacts();
      } else {
        alert(`x Lỗi: ${data.detail}`);
      }
    } catch (error) {
      alert("Lỗi kết nối máy chủ!");
    }
  };

  // HÀM UPLOAD FILE DÙNG CẢ ACCESS_ROLE VÀ ALLOW_DOWNLOAD
  const handleConfirmUpload = async (e) => {
    e.preventDefault();
    if (!uploadFileObj) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', uploadFileObj);
    formData.append('category_tag', uploadCategoryTag);
    formData.append('access_role', uploadAccessRole);
    formData.append('allow_download', uploadAllowDownload);

    try {
      const response = await fetch('http://localhost:8000/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      if (response.ok) {
        alert(`✓ ${data.message}`);
        setShowUploadModal(false);
        setUploadFileObj(null);
        fetchDocuments();
      } else {
        alert(`x Lỗi upload: ${data.detail}`);
      }
    } catch (error) {
      alert("x Không thể kết nối tới server Backend!");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDownloadFile = async (fileName) => {
    try {
      const response = await fetch(`http://localhost:8000/api/download/${fileName}?user_role=${currentRole}`);
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.detail || "Lỗi tải file!");
      }
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (error) {
      alert(`x ${error.message}`);
    }
  };

  // HÀM CHAT RAG
  const handleSendMessage = async (e) => {
    e?.preventDefault();
    if (!inputValue.trim() || isTyping) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    setIsTyping(true);

    const updatedMessages = [...activeChat.messages, { role: 'user', content: userMessage }];
    updateActiveChat(updatedMessages);

    try {
      const response = await fetch('http://localhost:8000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages.map(msg => ({
            role: msg.role === 'model' ? 'assistant' : 'user',
            content: msg.content
          })),
          user_role: currentRole,
          language: lang
        })
      });

      if (!response.ok) throw new Error('Lỗi máy chủ backend');

      const data = await response.json();
      updateActiveChat([...updatedMessages, { 
        role: 'model', 
        content: data.response, 
        citations: data.citations || [] 
      }]);
    } catch (error) {
      updateActiveChat([...updatedMessages, { 
        role: 'model', 
        content: lang === 'vi' ? 'Lỗi: Không thể kết nối với máy chủ Ollama/FastAPI nội bộ.' : 'Error: Cannot connect to local Ollama/FastAPI server.'
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const updateActiveChat = (newMessages) => {
    setChats(prevChats => prevChats.map(chat => {
      if (chat.id === activeChatId) {
        let title = chat.title;
        if (newMessages.length === 1 && !title.includes('Hỏi')) {
            title = newMessages[0].content.substring(0, 25) + '...';
        }
        return { ...chat, messages: newMessages, title };
      }
      return chat;
    }));
  };

  const handleCreateNewChat = () => {
    const newChat = { id: `chat-${Date.now()}`, title: t.newChat, messages: [] };
    setChats([newChat, ...chats]);
    setActiveChatId(newChat.id);
    setView('chat');
  };

  const visibleDocuments = documents.filter(doc => {
    const activeAccess = pendingDocChanges[doc.name]?.access || doc.access;
    const hasRoleAccess = currentRole === 'admin' || activeAccess === 'all' || activeAccess === currentRole;
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (doc.tag && doc.tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return hasRoleAccess && matchesSearch;
  });

  // MÀN HÌNH ĐĂNG NHẬP
  if (!isLoggedIn) {
    return (
      <LoginScreen
        lang={lang}
        t={t}
        loginError={loginError}
        loginUserId={loginUserId}
        loginPassword={loginPassword}
        onToggleLanguage={toggleLanguage}
        onUserIdChange={setLoginUserId}
        onPasswordChange={setLoginPassword}
        onSubmit={handleLoginSubmit}
      />
    );
  }

  // GIAO DIỆN CHÍNH
  const featureProps = {
    t, lang, toggleLanguage, setSidebarOpen, currentRole, setShowUploadModal,
    visibleDocuments, storageInfo, searchQuery, setSearchQuery, pendingDocChanges,
    handleStageDocChange, handleDownloadFile, handleDeleteDoc, handleSaveAllDocChanges,
    isSavingDocs, handleDiscardDocChanges, tasks, taskFilterDept, setTaskFilterDept,
    setShowCreateTaskModal, handleUpdateTaskStatus, handleDeleteTask, showCreateTaskModal,
    handleCreateTaskSubmit, newTaskForm, setNewTaskForm, getCalendarDays, currentCalendarDate,
    handlePrevMonth, handleToday, handleNextMonth, meetings, showCreateMeetingModal,
    setShowCreateMeetingModal, handleCreateMeetingSubmit, newMeetingForm, setNewMeetingForm,
    showMeetingModal, selectedMeeting, setShowMeetingModal, trackingAttendees,
    handleToggleAttendance, handleReasonChange, summaryInput, setSummaryInput,
    handleExportMeetingWord, isSavingAllTracking, handleSaveAllTrackingData, contacts,
    isLoadingUsers, userListError, isLoadingContacts, contactsError,
    contactSearch, setContactSearch, isEditingContact, selectedContact, setSelectedContact,
    setIsEditingContact, handleSaveContact, handleDeleteContact, setView, isEditingUser,
    handleSaveUser, selectedUser, setSelectedUser, setIsEditingUser, userList,
    handleToggleUserStatus
  };

  return (
    <div className="flex h-screen w-full bg-slate-100 font-sans overflow-hidden">
      {sidebarOpen && <div className="fixed inset-0 bg-slate-900/50 z-40 md:hidden" onClick={() => setSidebarOpen(false)} />}
      <Sidebar
        t={t}
        view={view}
        sidebarOpen={sidebarOpen}
        currentRole={currentRole}
        userInfo={userInfo}
        chats={chats}
        activeChatId={activeChatId}
        onClose={() => setSidebarOpen(false)}
        onCreateChat={handleCreateNewChat}
        onViewChange={setView}
        onActiveChatChange={(chatId) => {
          setActiveChatId(chatId);
          setView('chat');
        }}
        onLogout={handleLogout}
      />
      
      <main className="flex-1 flex min-w-0">
        {view === 'chat' && (
          <ChatArea
            t={t}
            lang={lang}
            activeChat={activeChat}
            currentRole={currentRole}
            inputValue={inputValue}
            isTyping={isTyping}
            messagesEndRef={messagesEndRef}
            onToggleLanguage={toggleLanguage}
            onOpenUpload={() => setShowUploadModal(true)}
            onOpenSidebar={() => setSidebarOpen(true)}
            onInputChange={setInputValue}
            onSendMessage={handleSendMessage}
            onDownloadFile={handleDownloadFile}
          />
        )}
        {view === 'database' && <DatabaseView app={featureProps} />}
        {view === 'users' && <UserManagementView app={featureProps} />}
        {view === 'contacts' && <ContactsView app={featureProps} />}
        {view === 'admin-contacts' && <AdminContactsView app={featureProps} />}
        {view === 'meetings' && <MeetingsView app={featureProps} />}
        {view === 'tasks' && <TasksView app={featureProps} />}
      </main>

      <UploadModal
        isOpen={showUploadModal}
        file={uploadFileObj}
        categoryTag={uploadCategoryTag}
        accessRole={uploadAccessRole}
        allowDownload={uploadAllowDownload}
        isUploading={isUploading}
        onClose={() => setShowUploadModal(false)}
        onSubmit={handleConfirmUpload}
        onFileChange={(event) => setUploadFileObj(event.target.files[0])}
        onCategoryChange={setUploadCategoryTag}
        onAccessRoleChange={setUploadAccessRole}
        onAllowDownloadChange={setUploadAllowDownload}
      />
    </div>
  );
}