/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Pencil, Trash2, Calendar, FileText, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { Task } from '../types';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onToggleStatus: (taskId: string) => void;
}

export default function TaskCard({ task, onEdit, onDelete, onToggleStatus }: TaskCardProps) {
  
  // Custom styling based on task status
  const getStatusStyles = (status: Task['status']) => {
    switch(status) {
      case 'Completed':
        return {
          cardBorder: 'border-emerald-100/80 bg-emerald-50/10 hover:border-emerald-200',
          badge: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
          statusText: 'مكتملة',
          sidebarColor: 'bg-emerald-500',
          icon: <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
        };
      case 'InProgress':
        return {
          cardBorder: 'border-sky-100/80 bg-sky-50/10 hover:border-sky-200',
          badge: 'bg-sky-50 text-sky-700 border border-sky-100',
          statusText: 'قيد التنفيذ',
          sidebarColor: 'bg-sky-500',
          icon: <Clock className="w-4 h-4 text-sky-500 shrink-0" />
        };
      case 'Pending':
        return {
          cardBorder: 'border-amber-100/80 bg-amber-50/10 hover:border-amber-200',
          badge: 'bg-amber-50 text-amber-700 border border-amber-100',
          statusText: 'قيد الانتظار',
          sidebarColor: 'bg-amber-500',
          icon: <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
        };
    }
  };

  const style = getStatusStyles(task.status);

  return (
    <div className={`rounded-2xl border bg-white p-5 shadow-2xs hover:shadow-xs transition-all relative overflow-hidden group flex flex-col justify-between ${style.cardBorder}`}>
      
      {/* Sidebar Accent Indicator */}
      <div className={`absolute top-0 right-0 bottom-0 w-1.5 ${style.sidebarColor}`} />

      {/* Task Content */}
      <div className="space-y-3.5 pr-2.5">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          {/* Status and Title */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => onToggleStatus(task.id)}
              className={`p-1 rounded-full transition-colors ${task.status === 'Completed' ? 'hover:bg-emerald-100/50' : 'hover:bg-slate-100'}`}
              title={task.status === 'Completed' ? 'تراجع عن الإنجاز' : 'عيّن كمكتمل'}
            >
              {task.status === 'Completed' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-50 shrink-0" />
              ) : (
                <div className="w-5 h-5 rounded-full border-2 border-slate-300 hover:border-indigo-500 transition-colors" />
              )}
            </button>
            <h4 className={`font-bold text-slate-800 text-sm sm:text-base leading-snug ${task.status === 'Completed' ? 'line-through text-slate-400 font-medium' : ''}`}>
              {task.title}
            </h4>
          </div>

          {/* Status Badge */}
          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${style.badge} shrink-0`}>
            {style.statusText}
          </span>
        </div>

        {/* Description */}
        <p className={`text-xs leading-relaxed ${task.status === 'Completed' ? 'text-slate-400' : 'text-slate-600'}`}>
          {task.description}
        </p>

        {/* Separation Line */}
        <div className="border-t border-slate-100" />

        {/* Footer info & Notes */}
        <div className="space-y-2">
          {/* Date info */}
          <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium">
            <Calendar className="w-3.5 h-3.5" />
            <span className="font-mono">{task.date}</span>
          </div>

          {/* Notes (if exist) */}
          {task.notes && (
            <div className={`p-2.5 rounded-xl text-xs flex gap-1.5 items-start ${task.status === 'Completed' ? 'bg-slate-50 text-slate-400' : 'bg-indigo-50/50 text-indigo-800'}`}>
              <FileText className="w-3.5 h-3.5 mt-0.5 shrink-0" />
              <p className="leading-normal">
                <strong className="font-bold">ملاحظات:</strong> {task.notes}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Hover action bar */}
      <div className="flex justify-end gap-2.5 mt-4 pt-3 border-t border-slate-50/80 pr-2.5">
        <button
          onClick={() => onEdit(task)}
          className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
          title="تعديل المهمة"
        >
          <Pencil className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
          title="حذف المهمة"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
}
