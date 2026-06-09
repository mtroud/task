/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Calendar, FileText, AlertCircle, Bookmark, CheckCircle2 } from 'lucide-react';
import { Task, TaskStatus } from '../types';

interface TaskFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (taskData: Omit<Task, 'id' | 'userId' | 'userEmail' | 'createdAt'>) => void;
  taskToEdit?: Task | null;
}

export default function TaskFormModal({ isOpen, onClose, onSave, taskToEdit }: TaskFormModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [status, setStatus] = useState<TaskStatus>('Pending');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Populate data when editing a task
  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description);
      setDate(taskToEdit.date);
      setStatus(taskToEdit.status);
      setNotes(taskToEdit.notes);
    } else {
      // Default to empty for new task
      setTitle('');
      setDescription('');
      setDate(new Date().toISOString().split('T')[0]);
      setStatus('Pending');
      setNotes('');
    }
    setErrors({});
  }, [taskToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple Validation
    const newErrors: Record<string, string> = {};
    if (!title.trim()) {
      newErrors.title = 'حقل عنوان المهمة إلزامي لإنشاء سجل.';
    } else if (title.trim().length < 4) {
      newErrors.title = 'يجب أن يكون عنوان المهمة 4 أحرف على الأقل.';
    }

    if (!description.trim()) {
      newErrors.description = 'حقل تفاصيل ووصف المهمة إلزامي لتحديد مهام الإنجاز.';
    }

    if (!date) {
      newErrors.date = 'يجب تحديد تاريخ مخصص لتنفيذ المهمة.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Pass validated data
    onSave({
      title: title.trim(),
      description: description.trim(),
      date,
      status,
      notes: notes.trim()
    });
    
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity" 
      />

      {/* Modal Card */}
      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 w-full max-w-lg overflow-hidden relative z-10 transition-transform scale-100">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${taskToEdit ? 'bg-indigo-50 text-indigo-600' : 'bg-emerald-50 text-emerald-600'}`}>
              <FileText className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-slate-800 text-sm md:text-base">
              {taskToEdit ? 'تعديل تفاصيل المهمة اليومية' : 'إضافة مهمة عمل جديدة'}
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Title input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              عنوان المهمة <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="مثال: مراجعة كود التوثيق، فحص الاستعلامات..."
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors(prev => ({ ...prev, title: '' }));
              }}
              className={`w-full px-4 py-2 border rounded-xl text-xs sm:text-sm focus:ring-2 outline-none transition-all ${
                errors.title 
                  ? 'border-rose-300 focus:ring-rose-100 focus:border-rose-500 bg-rose-50/10' 
                  : 'border-slate-200 focus:ring-indigo-100 focus:border-indigo-500'
              }`}
            />
            {errors.title && (
              <p className="text-rose-600 text-[11px] font-medium flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.title}
              </p>
            )}
          </div>

          {/* Description textarea */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              وصف وتفاصيل العمل <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={3}
              placeholder="اكتب تفاصيل المعالم والبنود الفرعية لهذه المهمة وما يجب إنجازه بالتحديد..."
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description) setErrors(prev => ({ ...prev, description: '' }));
              }}
              className={`w-full px-4 py-2 border rounded-xl text-xs sm:text-sm focus:ring-2 outline-none transition-all resize-none ${
                errors.description 
                  ? 'border-rose-300 focus:ring-rose-100 focus:border-rose-500 bg-rose-50/10' 
                  : 'border-slate-200 focus:ring-indigo-100 focus:border-indigo-500'
              }`}
            />
            {errors.description && (
              <p className="text-rose-600 text-[11px] font-medium flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.description}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Date picker */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                تاريخ الإنجاز والعمل <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    if (errors.date) setErrors(prev => ({ ...prev, date: '' }));
                  }}
                  className={`w-full pr-10 pl-3 py-2 border rounded-xl text-xs sm:text-sm focus:ring-2 outline-none transition-all ${
                    errors.date 
                      ? 'border-rose-300 focus:ring-rose-100 focus:border-rose-500 bg-rose-50/10' 
                      : 'border-slate-200 focus:ring-indigo-100 focus:border-indigo-500'
                  }`}
                />
              </div>
              {errors.date && (
                <p className="text-rose-600 text-[11px] font-medium flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.date}
                </p>
              )}
            </div>

            {/* Status input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">حالة التقدم</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none bg-white text-slate-700 font-medium"
              >
                <option value="Pending">قيد الانتظار (Pending)</option>
                <option value="InProgress">قيد التنفيذ (In Progress)</option>
                <option value="Completed">مكتملة العمل (Completed)</option>
              </select>
            </div>
          </div>

          {/* Notes Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              ملاحظات وتعليقات العمل <span className="text-slate-400 text-[10px]">(اختياري)</span>
            </label>
            <input
              type="text"
              placeholder="ملاحظات التسليم، نسبة الإنجاز الجزئي، عوائق العمل..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none"
            />
          </div>

          {/* Actions Footer */}
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 rounded-xl hover:bg-slate-50 transition-colors"
            >
              إلغاء الأمر
            </button>
            <button
              type="submit"
              className={`px-5 py-2 text-xs font-bold text-white rounded-xl transition-all shadow-sm flex items-center gap-1.5 ${
                taskToEdit ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {taskToEdit ? 'حفظ التعديلات الطارئة' : 'إضافة المهمة فوراً'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
