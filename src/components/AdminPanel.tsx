/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Users, Briefcase, CheckCircle2, Clock, AlertCircle, 
  Download, Calendar, Search, TrendingUp, FileText, 
  Filter, RefreshCw, Layers 
} from 'lucide-react';
import { Task, UserProfile } from '../types';

interface AdminPanelProps {
  tasks: Task[];
  users: UserProfile[];
  onUpdateTaskStatus: (taskId: string, status: Task['status']) => void;
  onDeleteTask: (taskId: string) => void;
}

export default function AdminPanel({ tasks, users, onUpdateTaskStatus, onDeleteTask }: AdminPanelProps) {
  const [filterUser, setFilterUser] = useState<string>('all');
  const [filterDate, setFilterDate] = useState<string>('');
  const [reportType, setReportType] = useState<'daily' | 'monthly'>('daily');
  const [reportDate, setReportDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [reportMonth, setReportMonth] = useState<string>(new Date().toISOString().substring(0, 7)); // YYYY-MM
  const [searchQuery, setSearchQuery] = useState('');

  // Reset filters
  const handleResetFilters = () => {
    setFilterUser('all');
    setFilterDate('');
    setSearchQuery('');
  };

  // Filter tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchUser = filterUser === 'all' || task.userId === filterUser;
      const matchDate = !filterDate || task.date === filterDate;
      const matchSearch = !searchQuery || 
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.userEmail.toLowerCase().includes(searchQuery.toLowerCase());
      return matchUser && matchDate && matchSearch;
    });
  }, [tasks, filterUser, filterDate, searchQuery]);

  // Statistics calculation
  const stats = useMemo(() => {
    const total = filteredTasks.length;
    const completed = filteredTasks.filter(t => t.status === 'Completed').length;
    const inProgress = filteredTasks.filter(t => t.status === 'InProgress').length;
    const pending = filteredTasks.filter(t => t.status === 'Pending').length;
    const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, inProgress, pending, rate };
  }, [filteredTasks]);

  // Helper translations for status
  const getStatusLabel = (status: Task['status']) => {
    switch(status) {
      case 'Completed': return 'مكتمل';
      case 'InProgress': return 'قيد التنفيذ';
      case 'Pending': return 'قيد الانتظار';
    }
  };

  const getStatusBadgeClass = (status: Task['status']) => {
    switch(status) {
      case 'Completed': return 'bg-emerald-50 text-emerald-700 border border-emerald-200';
      case 'InProgress': return 'bg-sky-50 text-sky-700 border border-sky-200';
      case 'Pending': return 'bg-amber-50 text-amber-700 border border-amber-200';
    }
  };

  // Report Generator data compile
  const reportData = useMemo(() => {
    if (reportType === 'daily') {
      const dailyTasks = tasks.filter(t => t.date === reportDate);
      const total = dailyTasks.length;
      const completed = dailyTasks.filter(t => t.status === 'Completed').length;
      const inProgress = dailyTasks.filter(t => t.status === 'InProgress').length;
      const pending = dailyTasks.filter(t => t.status === 'Pending').length;
      const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
      return { tasks: dailyTasks, total, completed, inProgress, pending, rate, date: reportDate };
    } else {
      // Monthly filter (match YYYY-MM)
      const monthlyTasks = tasks.filter(t => t.date.startsWith(reportMonth));
      const total = monthlyTasks.length;
      const completed = monthlyTasks.filter(t => t.status === 'Completed').length;
      const inProgress = monthlyTasks.filter(t => t.status === 'InProgress').length;
      const pending = monthlyTasks.filter(t => t.status === 'Pending').length;
      const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
      return { tasks: monthlyTasks, total, completed, inProgress, pending, rate, month: reportMonth };
    }
  }, [tasks, reportType, reportDate, reportMonth]);

  // Trigger print report
  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Statistics Bento Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Tasks */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-semibold">إجمالي المهام المفلترة</span>
            <Layers className="w-5 h-5 text-indigo-500" />
          </div>
          <div className="mt-4">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-800">{stats.total}</span>
            <span className="text-xs text-slate-400 block mt-1">مهمة مسجلة بالنظام</span>
          </div>
        </div>

        {/* Completed */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-semibold">المهام المكتملة</span>
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="mt-4">
            <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600">{stats.completed}</span>
            <span className="text-xs text-emerald-500/80 block mt-1">تمت بنجاح</span>
          </div>
        </div>

        {/* In Progress */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-semibold">قيد التنفيذ</span>
            <Clock className="w-5 h-5 text-sky-500" />
          </div>
          <div className="mt-4">
            <span className="text-2xl sm:text-3xl font-extrabold text-sky-600">{stats.inProgress}</span>
            <span className="text-xs text-sky-500/80 block mt-1">يجري العمل عليها</span>
          </div>
        </div>

        {/* Pending */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-semibold">قيد الانتظار</span>
            <AlertCircle className="w-5 h-5 text-amber-500" />
          </div>
          <div className="mt-4">
            <span className="text-2xl sm:text-3xl font-extrabold text-amber-600">{stats.pending}</span>
            <span className="text-xs text-amber-500/80 block mt-1">لم تبدأ بعد</span>
          </div>
        </div>

        {/* Completion Rate */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs col-span-2 lg:col-span-1 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-semibold">معدل الإنجاز التراكمي</span>
            <TrendingUp className="w-5 h-5 text-rose-500" />
          </div>
          <div className="mt-4">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-800">{stats.rate}%</span>
            </div>
            {/* Progress Bar Container */}
            <div className="w-full bg-slate-100 h-2 rounded-full mt-2 overflow-hidden">
              <div 
                className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
                style={{ width: `${stats.rate}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2. Controls and Filters */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-slate-800 font-bold text-base flex items-center gap-2">
            <Filter className="w-5 h-5 text-indigo-500" />
            تصفية المهام الذكية لجميع المستخدمين
          </h3>
          <button 
            onClick={handleResetFilters}
            className="text-indigo-600 hover:text-indigo-800 text-xs font-bold flex items-center gap-1 transition-colors"
          >
            <RefreshCw className="w-3 h-3" />
            إعادة تعيين المحاور
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* User Filter */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600 block">عرض مهام مستخدم معين:</label>
            <div className="relative">
              <Users className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <select
                value={filterUser}
                onChange={(e) => setFilterUser(e.target.value)}
                className="w-full pr-10 pl-3 py-2 border border-slate-200 rounded-xl text-xs font-medium focus:ring-4 focus:ring-indigo-100/50 focus:border-indigo-600 outline-none bg-white text-slate-700 transition-all"
              >
                <option value="all">كل المستخدمين ({users.length})</option>
                {users.map(u => (
                  <option key={u.id} value={u.id}>
                    {u.fullName} {u.role === 'admin' ? '(مدير الإدارة)' : `(${u.email})`}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Date Filter */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600 block">تصفية حسب التاريخ المحدد:</label>
            <div className="relative">
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="w-full pr-10 pl-3 py-2 border border-slate-200 rounded-xl text-xs font-medium focus:ring-4 focus:ring-indigo-100/50 focus:border-indigo-600 outline-none bg-white text-slate-700 transition-all"
              />
            </div>
          </div>

          {/* Search Query */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600 block">البحث بكلمة دلالية (عنوان / محتوى):</label>
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="عنوان المهمة، نص الوصف، البريد الإلكتروني..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-10 pl-3 py-2 border border-slate-200 rounded-xl text-xs font-medium focus:ring-4 focus:ring-indigo-100/50 focus:border-indigo-600 outline-none bg-white text-slate-700 transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Reports Generator Portal */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs print:hidden">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-600" />
            <h3 className="text-slate-800 font-bold text-base">منصة استصدار التقارير الدورية الفورية</h3>
          </div>
          <div className="flex border border-slate-200 rounded-lg p-1 bg-slate-50 gap-1">
            <button
              onClick={() => setReportType('daily')}
              className={`px-3 py-1 rounded text-xs font-bold transition-all ${
                reportType === 'daily'
                  ? 'bg-white text-slate-800 shadow-2xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              تقرير يومي
            </button>
            <button
              onClick={() => setReportType('monthly')}
              className={`px-3 py-1 rounded text-xs font-bold transition-all ${
                reportType === 'monthly'
                  ? 'bg-white text-slate-800 shadow-2xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              تقرير شهري إجمالي
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
          {reportType === 'daily' ? (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 block">حدد تاريخ التقرير اليومي:</label>
              <input
                type="date"
                value={reportDate}
                onChange={(e) => setReportDate(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-100 focus:border-emerald-500 outline-none text-slate-700"
              />
            </div>
          ) : (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 block">حدد الشهر للتقرير التراكمي:</label>
              <input
                type="month"
                value={reportMonth}
                onChange={(e) => setReportMonth(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-100 focus:border-emerald-500 outline-none text-slate-700"
              />
            </div>
          )}

          <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100/30 flex items-center justify-between col-span-1 md:col-span-1">
            <div>
              <span className="text-slate-500 text-[10px] font-bold block">مجموع المهام للتقرير</span>
              <span className="text-slate-800 font-extrabold text-base">{reportData.total} مهمة</span>
            </div>
            <div className="text-left">
              <span className="text-slate-500 text-[10px] font-bold block">معدل الإنجاز</span>
              <span className="text-emerald-700 font-extrabold text-base">{reportData.rate}%</span>
            </div>
          </div>

          <button
            onClick={handlePrintReport}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm"
          >
            <Download className="w-4 h-4" />
            تصدير وطباعة التقرير الفوري
          </button>
        </div>
      </div>

      {/* Printable Report Outline (Visible ONLY during printing) */}
      <div className="hidden print:block bg-white p-10 border border-slate-300 rounded-sm text-slate-900 font-sans space-y-6" dir="rtl">
        <div className="text-center pb-6 border-b-2 border-slate-800 space-y-1">
          <h1 className="text-2xl font-extrabold">منظومة إدارة المهام الرسمية</h1>
          <p className="text-sm font-medium text-slate-600">تقرير أداء الأعمال والمهام اليومية</p>
          <div className="text-xs text-slate-500 pt-2">
            <span>نوع التقرير: {reportType === 'daily' ? 'تقرير يومي فوري' : 'تقرير شهري موثق'}</span>
            <span className="mx-4">|</span>
            <span>الفترة الزمنية: {reportType === 'daily' ? reportDate : reportMonth}</span>
            <span className="mx-4">|</span>
            <span>تاريخ الإصدار: {new Date().toLocaleDateString('ar-EG')}</span>
          </div>
        </div>

        {/* Audit Stats */}
        <div className="grid grid-cols-4 gap-4 text-center">
          <div className="p-3 bg-slate-100 border border-slate-200 rounded">
            <span className="text-xs text-slate-500 block">إجمالي المهام</span>
            <span className="text-xl font-bold">{reportData.total}</span>
          </div>
          <div className="p-3 bg-slate-100 border border-slate-200 rounded">
            <span className="text-xs text-emerald-600 block">المهام المكتملة</span>
            <span className="text-xl font-bold text-emerald-700">{reportData.completed}</span>
          </div>
          <div className="p-3 bg-slate-100 border border-slate-200 rounded">
            <span className="text-xs text-sky-600 block">قيد التنفيذ</span>
            <span className="text-xl font-bold text-sky-700">{reportData.inProgress}</span>
          </div>
          <div className="p-3 bg-slate-100 border border-slate-200 rounded">
            <span className="text-xs text-slate-600 block">نسبة الإنجاز الكلية</span>
            <span className="text-xl font-bold">{reportData.rate}%</span>
          </div>
        </div>

        {/* Task lists table for printing */}
        <div className="space-y-3">
          <h3 className="font-bold text-sm border-b pb-1 text-slate-800">بيانات السجل التفصيلية للتقرير:</h3>
          <table className="w-full text-xs text-right border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-300 text-slate-700">
                <th className="p-2 border border-slate-200">صاحب المهمة</th>
                <th className="p-2 border border-slate-200">التاريخ</th>
                <th className="p-2 border border-slate-200">الـعــنــوان</th>
                <th className="p-2 border border-slate-200">الـحـالـة</th>
                <th className="p-2 border border-slate-200">ملاحظات العمل</th>
              </tr>
            </thead>
            <tbody>
              {reportData.tasks.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center p-4 text-slate-400">لا يوجد مهام مسجلة لهذه الفترة الزمنية.</td>
                </tr>
              ) : (
                reportData.tasks.map((t) => (
                  <tr key={t.id} className="border-b border-slate-200">
                    <td className="p-2 border border-slate-200 font-semibold">{t.userEmail}</td>
                    <td className="p-2 border border-slate-200 font-mono">{t.date}</td>
                    <td className="p-2 border border-slate-200">{t.title}</td>
                    <td className="p-2 border border-slate-200">{getStatusLabel(t.status)}</td>
                    <td className="p-2 border border-slate-200 text-slate-500 text-[11px]">{t.notes || 'لا يوجد'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Signature */}
        <div className="pt-10 flex justify-between text-xs text-slate-600">
          <div>ختم وتوقيع المدير المسؤول: __________________</div>
          <div>اسم مدقق التقرير: __________________</div>
        </div>
      </div>

      {/* 4. Filtered Tasks Log Sheet */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-800 text-sm">قائمة السجلات والمهام الفردية ({filteredTasks.length})</h3>
          <span className="text-xs text-slate-400">تحتوي على كافة مهام الموظفين وخيارات الفرز الإداري</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-100">
                <th className="p-4 text-xs font-bold text-slate-600">المستخدم</th>
                <th className="p-4 text-xs font-bold text-slate-600">المهمة والوصف</th>
                <th className="p-4 text-xs font-bold text-slate-600">التاريخ</th>
                <th className="p-4 text-xs font-bold text-slate-600">الحالة الحالية</th>
                <th className="p-4 text-xs font-bold text-slate-600">تغيير الحالة الإدارية</th>
                <th className="p-4 text-xs font-bold text-slate-600">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-slate-400 text-sm">
                    لا تتوفر مهام مطابقة لخيارات الفرز الحالية. جرب ضبط المدخلات أو إزالة أحد الحقول.
                  </td>
                </tr>
              ) : (
                filteredTasks.map((task) => (
                  <tr key={task.id} className="hover:bg-slate-50/50 border-b border-slate-100 transition-colors">
                    {/* User profile info */}
                    <td className="p-4">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-indigo-700 text-xs">
                          {task.userEmail.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <span className="font-bold text-slate-800 block text-xs">{task.userEmail}</span>
                          <span className="text-[10px] text-slate-400 block mt-0.5">معرف: {task.userId.substring(0, 8)}...</span>
                        </div>
                      </div>
                    </td>

                    {/* Task details */}
                    <td className="p-4 max-w-xs sm:max-w-md">
                      <div>
                        <span className="font-bold text-slate-800 block text-xs sm:text-sm">{task.title}</span>
                        <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">{task.description}</p>
                        {task.notes && (
                          <div className="mt-1.5 p-2 bg-slate-50 rounded-lg text-[10px] text-indigo-700/85">
                            <strong className="font-bold">ملاحظات العمل:</strong> {task.notes}
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Task Date */}
                    <td className="p-4">
                      <span className="text-xs font-mono font-bold text-slate-600 block">{task.date}</span>
                    </td>

                    {/* Status Badge */}
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${getStatusBadgeClass(task.status)}`}>
                        {getStatusLabel(task.status)}
                      </span>
                    </td>

                    {/* Change Status select dropdown */}
                    <td className="p-4">
                      <select
                        value={task.status}
                        onChange={(e) => onUpdateTaskStatus(task.id, e.target.value as Task['status'])}
                        className="p-1 px-1.5 border border-slate-200 rounded-lg text-xs font-semibold focus:ring-1 focus:ring-indigo-100 outline-none bg-white text-slate-700"
                      >
                        <option value="Pending">قيد الانتظار</option>
                        <option value="InProgress">قيد التنفيذ</option>
                        <option value="Completed">مكتملة</option>
                      </select>
                    </td>

                    {/* Action buttons */}
                    <td className="p-4 text-center">
                      <button
                        onClick={() => {
                          if (confirm('هل أنت متأكد من رغبتك في حذف مهمة هذا الموظف؟')) {
                            onDeleteTask(task.id);
                          }
                        }}
                        className="text-rose-600 hover:text-rose-800 text-xs font-bold transition-colors"
                      >
                        حذف
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
