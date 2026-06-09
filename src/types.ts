/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TaskStatus = 'Pending' | 'InProgress' | 'Completed';

export interface Task {
  id: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  status: TaskStatus;
  notes: string;
  userId: string;
  userEmail: string;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  email: string;
  role: 'admin' | 'user';
  fullName: string;
  avatarUrl?: string;
}

export interface ReportSummary {
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  pendingTasks: number;
  completionRate: number;
  tasksByDate: Record<string, number>;
  tasksByStatus: Record<TaskStatus, number>;
}
