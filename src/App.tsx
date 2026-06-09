/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  LogOut, Plus, LayoutDashboard, Database, Lock, Mail, 
  User, Check, Settings, AlertCircle, Briefcase, Calendar, 
  UserPlus, Menu, X, CheckSquare 
} from 'lucide-react';

import { Task, UserProfile, TaskStatus } from './types';
import { SEED_USERS, SEED_TASKS } from './data';
import TaskCard from './components/TaskCard';
import TaskFormModal from './components/TaskFormModal';
import AdminPanel from './components/AdminPanel';
import SupabaseSetupGuides from './components/SupabaseSetupGuides';

export default function App() {
  // --- Global State ---
  const [tasks, setTasks] = useState<Task[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);

  // --- UI Layout State ---
  const [activeTab, setActiveTab] = useState<'tasks' | 'admin' | 'supabase'>('tasks');
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // --- Authentication Form State ---
  const [authFormType, setAuthFormType] = useState<'login' | 'register'>('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  // --- Task Filter criteria for Normal User view ---
  const [userStatusFilter, setUserStatusFilter] = useState<'all' | TaskStatus>('all');
  const [userDateFilter, setUserDateFilter] = useState('');

  // --- Initialize data on load ---
  useEffect(() => {
    // 1. Load or seed tasks
    const storedTasks = localStorage.getItem('system_tasks');
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    } else {
      setTasks(SEED_TASKS);
      localStorage.setItem('system_tasks', JSON.stringify(SEED_TASKS));
    }

    // 2. Load or seed users
    const storedUsers = localStorage.getItem('system_users');
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    } else {
      setUsers(SEED_USERS);
      localStorage.setItem('system_users', JSON.stringify(SEED_USERS));
    }

    // 3. Load active session
    const storedSession = localStorage.getItem('system_current_user');
    if (storedSession) {
      const parsedUser = JSON.parse(storedSession) as UserProfile;
      setCurrentUser(parsedUser);
      // If admin logging back in, default him to admin tab
      if (parsedUser.role === 'admin') {
        setActiveTab('admin');
      }
    }
  }, []);

  // --- Helper to save state changes ---
  const saveTasksToLocalStorage = (newTasks: Task[]) => {
    setTasks(newTasks);
    localStorage.setItem('system_tasks', JSON.stringify(newTasks));
  };

  const saveUsersToLocalStorage = (newUsers: UserProfile[]) => {
    setUsers(newUsers);
    localStorage.setItem('system_users', JSON.stringify(newUsers));
  };

  // --- Authenticate user ---
  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setAuthError('يرجى ملء جميع حقول تسجيل الدخول المطلوبة.');
      return;
    }

    // Find user in local catalog
    const user = users.find(u => u.email.toLowerCase() === loginEmail.trim().toLowerCase());
    if (!user) {
      setAuthError('بيانات الدخول خاطئة أو البريد غير متواجد بسجلاتنا السحابية.');
      return;
    }

    // Accept any password since it is a demonstration of Supabase Auth
    const updatedUser: UserProfile = { ...user };
    setCurrentUser(updatedUser);
    localStorage.setItem('system_current_user', JSON.stringify(updatedUser));
    
    // Default Tab Routing based on roles
    if (updatedUser.role === 'admin') {
      setActiveTab('admin');
    } else {
      setActiveTab('tasks');
    }

    // Reset forms
    setLoginEmail('');
    setLoginPassword('');
  };

  // --- Fast Autofill and login for tests ---
  const handleDemoAutofill = (email: string) => {
    setLoginEmail(email);
    setLoginPassword('password123');
    
    // Small timeout for visual feel before automated submit
    setTimeout(() => {
      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (user) {
        setCurrentUser(user);
        localStorage.setItem('system_current_user', JSON.stringify(user));
        if (user.role === 'admin') {
          setActiveTab('admin');
        } else {
          setActiveTab('tasks');
        }
        setLoginEmail('');
        setLoginPassword('');
      }
    }, 100);
  };

  // --- Sign Up a new user ---
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (!registerName.trim() || !registerEmail.trim() || !registerPassword.trim()) {
      setAuthError('يرجى ملء بيانات التسجيل كاملة للموظف.');
      return;
    }

    if (registerPassword.length < 6) {
      setAuthError('كلمة السر يجب أن تكون من 6 خانات على الأقل.');
      return;
    }

    const emailExists = users.some(u => u.email.toLowerCase() === registerEmail.trim().toLowerCase());
    if (emailExists) {
      setAuthError('هذا البريد الإلكتروني مسجل مسبقاً في المنظومة.');
      return;
    }

    // Create profile
    const newUser: UserProfile = {
      id: 'usr-' + Math.random().toString(36).substring(2, 11),
      email: registerEmail.trim().toLowerCase(),
      fullName: registerName.trim(),
      role: registerEmail.trim().toLowerCase() === 'control.mogma@gmail.com' ? 'admin' : 'user'
    };

    const updatedUsers = [...users, newUser];
    saveUsersToLocalStorage(updatedUsers);

    setAuthSuccess('تم تسجيل حساب الموظف بنجاح! يمكنك الآن تسجيل الدخول.');
    setAuthFormType('login');
    setLoginEmail(newUser.email);
    
    // Clear registration fields
    setRegisterName('');
    setRegisterEmail('');
    setRegisterPassword('');
  };

  // --- Sign Out ---
  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('system_current_user');
    setActiveTab('tasks');
    setIsMobileMenuOpen(false);
  };

  // --- User-specific Filtered Tasks calculation ---
  const userFilteredTasks = useMemo(() => {
    if (!currentUser) return [];
    
    let list = tasks;

    // Normal users see ONLY their own tasks
    if (currentUser.role !== 'admin') {
      list = tasks.filter(t => t.userId === currentUser.id || t.userEmail.toLowerCase() === currentUser.email.toLowerCase());
    }

    // Status Filter
    if (userStatusFilter !== 'all') {
      list = list.filter(t => t.status === userStatusFilter);
    }

    // Date Filter
    if (userDateFilter) {
      list = list.filter(t => t.date === userDateFilter);
    }

    // Sorted by date descending
    return list.slice().sort((a, b) => b.date.localeCompare(a.date));
  }, [tasks, currentUser, userStatusFilter, userDateFilter]);

  // --- Quick Counter statistics for current user ---
  const userStats = useMemo(() => {
    const userTasks = tasks.filter(t => currentUser && (t.userId === currentUser.id || t.userEmail.toLowerCase() === currentUser.email.toLowerCase()));
    const total = userTasks.length;
    const completed = userTasks.filter(t => t.status === 'Completed').length;
    const pending = userTasks.filter(t => t.status === 'Pending').length;
    const inProgress = userTasks.filter(t => t.status === 'InProgress').length;
    return { total, completed, pending, inProgress };
  }, [tasks, currentUser]);

  // --- Task Operation: Create or Edit task ---
  const handleSaveTask = (taskData: Omit<Task, 'id' | 'userId' | 'userEmail' | 'createdAt'>) => {
    if (!currentUser) return;

    if (taskToEdit) {
      // Edit mode
      const updatedTasks = tasks.map(t => {
        if (t.id === taskToEdit.id) {
          return {
            ...t,
            ...taskData
          };
        }
        return t;
      });
      saveTasksToLocalStorage(updatedTasks);
      setTaskToEdit(null);
    } else {
      // Create mode
      const newTask: Task = {
        id: 'task-' + Math.random().toString(36).substring(2, 11),
        title: taskData.title,
        description: taskData.description,
        date: taskData.date,
        status: taskData.status,
        notes: taskData.notes,
        userId: currentUser.id,
        userEmail: currentUser.email,
        createdAt: new Date().toISOString()
      };
      saveTasksToLocalStorage([newTask, ...tasks]);
    }
  };

  // --- Task Operation: Change/Toggle Status ---
  const handleToggleTaskStatus = (taskId: string) => {
    const updatedTasks = tasks.map(t => {
      if (t.id === taskId) {
        const nextStatus: Task['status'] = t.status === 'Completed' ? 'Pending' : 'Completed';
        return {
          ...t,
          status: nextStatus
        };
      }
      return t;
    });
    saveTasksToLocalStorage(updatedTasks);
  };

  // --- Task Operation: Status Updater Dropdown on Admin/Board ---
  const handleUpdateTaskStatusDirectly = (taskId: string, status: Task['status']) => {
    const updatedTasks = tasks.map(t => {
      if (t.id === taskId) {
        return { ...t, status };
      }
      return t;
    });
    saveTasksToLocalStorage(updatedTasks);
  };

  // --- Task Operation: Delete Task ---
  const handleDeleteTask = (taskId: string) => {
    const updated = tasks.filter(t => t.id !== taskId);
    saveTasksToLocalStorage(updated);
  };

  // --- Open Task Modal for Edit mode ---
  const handleOpenEditModal = (task: Task) => {
    setTaskToEdit(task);
    setIsTaskModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans" dir="rtl">
      
      {/* 1. Header Notification Banner */}
      <div className="bg-slate-900 border-b border-slate-800 text-slate-100 py-3 px-4 text-center text-xs font-semibold shadow-md print:hidden relative z-50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2.5">
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse inline-block"></span> بيئة محاكاة سحابة <strong>Supabase CLI & Auth</strong> متكاملة ونشطة بالكامل.</span>
          <span className="opacity-50 hidden sm:inline">|</span>
          <span className="text-slate-300">جرّب الدخول السريع كمدير بالنقر على البريد: <button onClick={() => handleDemoAutofill('control.mogma@gmail.com')} className="underline text-emerald-400 hover:text-emerald-300 font-bold transition-colors cursor-pointer">control.mogma@gmail.com</button> أو حسابات الموظفين بالأسفل.</span>
        </div>
      </div>

      {/* --- NOT LOGGED IN VIEWS --- */}
      {!currentUser ? (
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-12 bg-gradient-to-tr from-slate-100 via-slate-50 to-indigo-50/30">
          
          {/* Logo Brand Card */}
          <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200/60 shadow-[0_10px_40px_rgba(15,23,42,0.04)] overflow-hidden">
            
            {/* Form Banner Header */}
            <div className="p-8 bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 text-white text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="mx-auto h-12 w-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center shadow-lg border border-white/15 mb-4 transition-transform hover:rotate-6 duration-300">
                <CheckSquare className="w-6 h-6 text-emerald-300" />
              </div>

              <h1 className="text-xl font-extrabold tracking-tight font-sans">منظومة المهام اليومية المتكاملة</h1>
              <p className="text-xs text-indigo-200/90 mt-2 font-medium">بوابة خدمات الموظفين والتحكم الإداري بالتوافق مع Supabase</p>
            </div>

            {/* Error & Success Alert Bars */}
            {authError && (
              <div className="p-4 mx-6 mt-6 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-2 text-rose-700 text-xs font-medium animate-fade-in">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}
            {authSuccess && (
              <div className="p-4 mx-6 mt-6 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-2 text-emerald-700 text-xs font-medium animate-fade-in">
                <Check className="w-4 h-4 shrink-0 font-extrabold" />
                <span>{authSuccess}</span>
              </div>
            )}

            {/* Form Content */}
            <div className="p-8">
              {authFormType === 'login' ? (
                /* Login Form */
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block mb-1">البريد الإلكتروني للعمل:</label>
                    <div className="relative">
                      <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="email"
                        placeholder="yourname@system.com"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        className="w-full pr-10 pl-3 py-2.5 border border-slate-200 rounded-xl text-xs sm:text-sm focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 outline-none bg-white font-medium transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-bold text-slate-700 block">كلمة السر المخصصة:</label>
                      <span className="text-[11px] text-slate-400">تلقائية للمحاكاة</span>
                    </div>
                    <div className="relative">
                      <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="w-full pr-10 pl-3 py-2.5 border border-slate-200 rounded-xl text-xs sm:text-sm focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 outline-none bg-white transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-md transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  >
                    تسجيل الدخول الآمن للأنظمة
                  </button>

                  <div className="text-center text-xs mt-3">
                    <span className="text-slate-500">ليس لديك حساب موظف مسجل؟</span>{' '}
                    <button
                      type="button"
                      onClick={() => setAuthFormType('register')}
                      className="text-indigo-600 hover:text-indigo-800 font-bold transition-colors cursor-pointer"
                    >
                      تسجيل حساب جديد
                    </button>
                  </div>
                </form>
              ) : (
                /* Register Form */
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block mb-1">الاسم الكامل للموظف:</label>
                    <div className="relative">
                      <User className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="الاسم الثلاثي أو الثنائي"
                        value={registerName}
                        onChange={(e) => setRegisterName(e.target.value)}
                        className="w-full pr-10 pl-3 py-2.5 border border-slate-200 rounded-xl text-xs sm:text-sm focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 outline-none bg-white font-medium transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block mb-1">البريد الإلكتروني للعمل:</label>
                    <div className="relative">
                      <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="email"
                        placeholder="employee@system.com"
                        value={registerEmail}
                        onChange={(e) => setRegisterEmail(e.target.value)}
                        className="w-full pr-10 pl-3 py-2.5 border border-slate-200 rounded-xl text-xs sm:text-sm focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 outline-none bg-white font-medium transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block mb-1">كلمة المرور المقترحة <span className="text-slate-400 text-[10px]">(6 أحرف فأكثر)</span>:</label>
                    <div className="relative">
                      <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={registerPassword}
                        onChange={(e) => setRegisterPassword(e.target.value)}
                        className="w-full pr-10 pl-3 py-2.5 border border-slate-200 rounded-xl text-xs sm:text-sm focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 outline-none bg-white transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-md transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  >
                    إنشاء حساب الموظف والانضمام
                  </button>

                  <div className="text-center text-xs mt-3">
                    <span className="text-slate-500 font-medium">تمتلك حساباً مسبقاً؟</span>{' '}
                    <button
                      type="button"
                      onClick={() => setAuthFormType('login')}
                      className="text-indigo-600 hover:text-indigo-800 font-bold transition-colors cursor-pointer"
                    >
                      تسجيل الدخول فوراً
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Quick Demo Accounts Selection Catalog */}
          <div className="w-full max-w-md mt-6 bg-slate-100/80 p-5 rounded-2xl border border-slate-200/50">
            <h4 className="text-xs font-bold text-slate-600 mb-3 text-center">أدوات الفحص السريع والدخول بلمسة واحدة:</h4>
            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => handleDemoAutofill('control.mogma@gmail.com')}
                className="flex items-center justify-between p-2.5 bg-white hover:bg-indigo-50 border border-slate-200 rounded-xl text-xs transition-all text-right group"
              >
                <div>
                  <span className="font-extrabold text-indigo-700 block">١. حساب المدير العام (التقارير ولوحة التحكم)</span>
                  <span className="text-[10px] text-slate-500 block mt-0.5">البريد: control.mogma@gmail.com</span>
                </div>
                <div className="h-6 px-2 rounded-md bg-indigo-50 text-indigo-700 font-bold text-[10px] flex items-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">دخول</div>
              </button>

              <button
                onClick={() => handleDemoAutofill('ahmed@system.com')}
                className="flex items-center justify-between p-2.5 bg-white hover:bg-emerald-50 border border-slate-200 rounded-xl text-xs transition-all text-right group"
              >
                <div>
                  <span className="font-bold text-emerald-800 block">٢. حساب الموظف: أحمد خالد (المهام الفردية)</span>
                  <span className="text-[10px] text-slate-500 block mt-0.5">البريد: ahmed@system.com</span>
                </div>
                <div className="h-6 px-2 rounded-md bg-emerald-50 text-emerald-700 font-bold text-[10px] flex items-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">دخول</div>
              </button>

              <button
                onClick={() => handleDemoAutofill('sara@system.com')}
                className="flex items-center justify-between p-2.5 bg-white hover:bg-sky-50 border border-slate-200 rounded-xl text-xs transition-all text-right group"
              >
                <div>
                  <span className="font-bold text-sky-800 block">٣. حساب الموظفة: سارة علي (تصميم الواجهات)</span>
                  <span className="text-[10px] text-slate-500 block mt-0.5">البريد: sara@system.com</span>
                </div>
                <div className="h-6 px-2 rounded-md bg-sky-50 text-sky-700 font-bold text-[10px] flex items-center group-hover:bg-sky-600 group-hover:text-white transition-colors">دخول</div>
              </button>
            </div>
          </div>

        </div>
      ) : (
        /* --- LOGGED IN APPLICATION WRAPPER --- */
        <>
          {/* Main Navigation Bar */}
          <nav className="bg-white border-b border-slate-100 shadow-3xs sticky top-0 z-40 print:hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between h-16">
                
                {/* Brand Logo Section */}
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-xs">
                    <CheckSquare className="w-5 h-5 text-emerald-300" />
                  </div>
                  <div>
                    <span className="font-extrabold text-slate-800 text-sm md:text-base block">مـنـظـومـة الـمـهـام اليـوميـة</span>
                    <span className="text-[10px] text-slate-400 block -mt-0.5">لوحة تخطيط ومراقبة الأداء</span>
                  </div>
                </div>

                {/* Desktop Tabs */}
                <div className="hidden md:flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab('tasks')}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      activeTab === 'tasks' 
                        ? 'bg-slate-100 text-slate-800' 
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Briefcase className="w-4 h-4 text-indigo-500" />
                    المهام الذاتية الخاصة بي
                  </button>

                  {currentUser.role === 'admin' ? (
                    <button
                      onClick={() => setActiveTab('admin')}
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        activeTab === 'admin' 
                          ? 'bg-slate-100 text-slate-800' 
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <LayoutDashboard className="w-4 h-4 text-emerald-500" />
                      لوحة المدير العام والتقارير
                    </button>
                  ) : (
                    <div className="relative group">
                      <button
                        disabled
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-slate-400 cursor-not-allowed opacity-60"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        اللوحة الإدارية (مغلقة)
                      </button>
                      <div className="absolute top-full right-1/2 translate-x-1/2 mt-1 hidden group-hover:block bg-slate-800 text-white text-[10px] p-2 rounded-lg w-40 text-center shadow-md">
                        يتطلب حساب مدير فني للمشاهدة
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => setActiveTab('supabase')}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      activeTab === 'supabase' 
                        ? 'bg-slate-100 text-slate-800' 
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Database className="w-4 h-4 text-sky-500" />
                    دليل ربط Supabase & SQL
                  </button>
                </div>

                {/* Profile Widget and Logout */}
                <div className="hidden md:flex items-center gap-4">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-full bg-slate-100 border border-slate-200/80 flex items-center justify-center font-bold text-indigo-700 text-sm">
                      {currentUser.fullName.charAt(0)}
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-xs text-slate-800 block leading-tight">{currentUser.fullName}</span>
                      <span className={`inline-block text-[9px] font-extrabold px-1.5 py-0.2 rounded mt-0.5 ${
                        currentUser.role === 'admin' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {currentUser.role === 'admin' ? 'مدير الإدارة' : 'عضو فريق'}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                    title="تسجيل الخروج الآمن"
                  >
                    <LogOut className="w-4.5 h-4.5" />
                  </button>
                </div>

                {/* Mobile Hamburger menu */}
                <div className="md:hidden flex items-center">
                  <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"
                  >
                    {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                  </button>
                </div>

              </div>
            </div>

            {/* Mobile Nav Links drawer */}
            {isMobileMenuOpen && (
              <div className="md:hidden border-t border-slate-100 bg-white p-4 space-y-2">
                <button
                  onClick={() => { setActiveTab('tasks'); setIsMobileMenuOpen(false); }}
                  className="w-full text-right flex items-center gap-2 p-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  <Briefcase className="w-4.5 h-4.5 text-indigo-500" />
                  مهامي الخاصة
                </button>
                {currentUser.role === 'admin' && (
                  <button
                    onClick={() => { setActiveTab('admin'); setIsMobileMenuOpen(false); }}
                    className="w-full text-right flex items-center gap-2 p-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    <LayoutDashboard className="w-4.5 h-4.5 text-emerald-500" />
                    لوحة المدير العام والتقارير
                  </button>
                )}
                <button
                  onClick={() => { setActiveTab('supabase'); setIsMobileMenuOpen(false); }}
                  className="w-full text-right flex items-center gap-2 p-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  <Database className="w-4.5 h-4.5 text-sky-500" />
                  دليل بروتوكول Supabase & SQL
                </button>

                <div className="border-t border-slate-100 pt-3 mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-indigo-700 text-xs">
                      {currentUser.fullName.charAt(0)}
                    </div>
                    <div>
                      <span className="font-bold text-xs text-slate-800 block">{currentUser.fullName}</span>
                      <span className="text-[10px] text-slate-400 block">{currentUser.email}</span>
                    </div>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg text-xs font-bold flex items-center gap-1"
                  >
                    <LogOut className="w-4 h-4" />
                    خروج
                  </button>
                </div>
              </div>
            )}
          </nav>

          {/* MAIN CONTAINER PLATFORM */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
            
            {/* TAB: DAILY TASKS MODULE (USER VIEW) */}
            {activeTab === 'tasks' && (
              <div className="space-y-6">
                
                {/* Module title/header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-3xs print:hidden">
                  <div>
                    <h2 className="text-lg md:text-xl font-extrabold text-slate-800 font-sans">جدول المهام والأعمال اليومية الخاصة بي</h2>
                    <p className="text-xs text-slate-500 mt-1">تتبع، فرز، وتقرير المهام الموكلة إليك بالكامل بشكل فوري</p>
                  </div>

                  <button
                    onClick={() => { setTaskToEdit(null); setIsTaskModalOpen(true); }}
                    className="flex items-center gap-1.5 px-4.5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm transform hover:-translate-y-0.5"
                  >
                    <Plus className="w-4 h-4" />
                    تسجيل مهمة جديدة
                  </button>
                </div>

                {/* User Tasks Bento Stats Summary */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 print:hidden">
                  <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-3xs">
                    <span className="text-slate-400 text-[10px] font-bold block">إجمالي الأعمال الخاصة بي</span>
                    <span className="text-slate-800 text-lg sm:text-2xl font-extrabold block mt-1">{userStats.total}</span>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-emerald-100 bg-emerald-50/5">
                    <span className="text-emerald-500 text-[10px] font-bold block">المهام المكتملة</span>
                    <span className="text-emerald-600 text-lg sm:text-2xl font-extrabold block mt-1">{userStats.completed}</span>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-sky-100 bg-sky-50/5">
                    <span className="text-sky-500 text-[10px] font-bold block">قيد التنفيذ والعمل</span>
                    <span className="text-sky-600 text-lg sm:text-2xl font-extrabold block mt-1">{userStats.inProgress}</span>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-amber-100 bg-amber-50/5">
                    <span className="text-amber-500 text-[10px] font-bold block">قيد الانتظار والتجهيز</span>
                    <span className="text-amber-600 text-lg sm:text-2xl font-extrabold block mt-1">{userStats.pending}</span>
                  </div>
                </div>

                {/* Filters container */}
                <div className="bg-white p-4 rounded-xl border border-slate-100 flex flex-wrap gap-4 items-center justify-between print:hidden">
                  <div className="flex flex-wrap items-center gap-3">
                    {/* Status filtering */}
                    <div className="flex border border-slate-200 rounded-lg p-1 bg-slate-50 gap-1 text-[11px] font-bold">
                      <button
                        onClick={() => setUserStatusFilter('all')}
                        className={`px-3 py-1 rounded-md transition-colors ${userStatusFilter === 'all' ? 'bg-white text-slate-800 shadow-3xs' : 'text-slate-500 hover:text-slate-800'}`}
                      >
                        الكل ({userStats.total})
                      </button>
                      <button
                        onClick={() => setUserStatusFilter('Completed')}
                        className={`px-3 py-1 rounded-md transition-colors ${userStatusFilter === 'Completed' ? 'bg-white text-emerald-800 shadow-3xs' : 'text-slate-500 hover:text-slate-800'}`}
                      >
                        مكتملة ({userStats.completed})
                      </button>
                      <button
                        onClick={() => setUserStatusFilter('InProgress')}
                        className={`px-3 py-1 rounded-md transition-colors ${userStatusFilter === 'InProgress' ? 'bg-white text-sky-800 shadow-3xs' : 'text-slate-500 hover:text-slate-800'}`}
                      >
                        قيد التنفيذ ({userStats.inProgress})
                      </button>
                      <button
                        onClick={() => setUserStatusFilter('Pending')}
                        className={`px-3 py-1 rounded-md transition-colors ${userStatusFilter === 'Pending' ? 'bg-white text-amber-800 shadow-3xs' : 'text-slate-500 hover:text-slate-800'}`}
                      >
                        قيد الانتظار ({userStats.pending})
                      </button>
                    </div>

                    {/* Quick Date selection */}
                    <div className="relative">
                      <Calendar className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                      <input
                        type="date"
                        value={userDateFilter}
                        onChange={(e) => setUserDateFilter(e.target.value)}
                        className="pr-8 pl-3 py-1 border border-slate-200 rounded-lg text-xs font-semibold focus:ring-1 focus:ring-indigo-100 outline-none bg-white text-slate-700"
                        placeholder="تصفية بالتاريخ"
                      />
                    </div>
                  </div>

                  {userDateFilter && (
                    <button
                      onClick={() => setUserDateFilter('')}
                      className="text-indigo-600 hover:text-indigo-800 text-xs font-bold transition-colors"
                    >
                      إلغاء تصفية التاريخ
                    </button>
                  )}
                </div>

                {/* Tasks Grid */}
                {userFilteredTasks.length === 0 ? (
                  <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center text-slate-500 shadow-3xs space-y-3">
                    <CheckSquare className="w-12 h-12 mx-auto text-slate-300" />
                    <h3 className="font-bold text-slate-700 text-sm md:text-base">لا يوجد أعمال أو مهام مطابقة لخيارات الفرز</h3>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                      هذا الجدول فارغ لك أو لا يتضمن المهام بالفرز المعين. يمكنك إيجاد المهام الإجمالية عبر إضافة مهمة عمل جديدة فوراً!
                    </p>
                    <button
                      onClick={() => { setTaskToEdit(null); setIsTaskModalOpen(true); }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-xs font-bold transition-all"
                    >
                      أضف مهمتك الأولى الآن
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {userFilteredTasks.map(task => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onEdit={handleOpenEditModal}
                        onDelete={handleDeleteTask}
                        onToggleStatus={handleToggleTaskStatus}
                      />
                    ))}
                  </div>
                )}

              </div>
            )}

            {/* TAB: ADMIN CONTROL BOARD (MANAGEMENT VIEW) */}
            {activeTab === 'admin' && currentUser.role === 'admin' && (
              <AdminPanel
                tasks={tasks}
                users={users}
                onUpdateTaskStatus={handleUpdateTaskStatusDirectly}
                onDeleteTask={handleDeleteTask}
              />
            )}

            {/* TAB: SUPABASE & SQL Blueprints */}
            {activeTab === 'supabase' && <SupabaseSetupGuides />}

          </main>
        </>
      )}

      {/* 4. Footer credits & credentials indicators */}
      <footer className="bg-white border-t border-slate-100/80 py-6 mt-12 print:hidden text-center text-xs text-slate-400 font-medium">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p>© {new Date().getFullYear()} نظام إدارة المهام اليومية المتكامل للشركات والمؤسسات.</p>
          <p className="text-[10px] text-slate-300">مبني ومتكامل لسهولة الرفع والتهيئة والربط مع خدمات Vercel و Supabase PostgreSQL السحابية الأمنية.</p>
        </div>
      </footer>

      {/* --- TASK MODAL HANDLER --- */}
      <TaskFormModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onSave={handleSaveTask}
        taskToEdit={taskToEdit}
      />

    </div>
  );
}
