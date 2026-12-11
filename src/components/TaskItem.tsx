'use client';

import { useState } from 'react';
import { Task } from '@/types';
import api from '@/lib/api';

interface TaskItemProps {
  task: Task;
  onTaskUpdated: () => void;
  onTaskDeleted: () => void;
}

export default function TaskItem({ task, onTaskUpdated, onTaskDeleted }: TaskItemProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const toggleStatus = async () => {
    try {
      setIsLoading(true);
      await api.patch(`/tasks/${task.id}/toggle`);
      onTaskUpdated();
    } catch (error) {
      console.error('Failed to toggle task status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteTask = async () => {
    try {
      setIsLoading(true);
      await api.delete(`/tasks/${task.id}`);
      onTaskDeleted();
    } catch (error) {
      console.error('Failed to delete task:', error);
    } finally {
      setIsLoading(false);
      setShowConfirmDelete(false);
    }
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status === 'PENDING';

  return (
    <div className={`card p-4 transition-all ${isOverdue ? 'border-red-200 bg-red-50' : ''}`}>
      <div className="flex items-start gap-3">
        <button
          onClick={toggleStatus}
          disabled={isLoading}
          className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
            task.status === 'COMPLETED'
              ? 'bg-green-500 border-green-500 text-white'
              : 'border-gray-300 hover:border-green-500'
          }`}
        >
          {task.status === 'COMPLETED' && (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          <h3 className={`text-lg font-medium ${task.status === 'COMPLETED' ? 'line-through text-gray-500' : 'text-gray-900'}`}>
            {task.title}
          </h3>
          
          {task.description && (
            <p className={`mt-1 text-sm ${task.status === 'COMPLETED' ? 'text-gray-400' : 'text-gray-600'}`}>
              {task.description}
            </p>
          )}
          
          <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
            <span>Created: {formatDate(task.createdAt)}</span>
            {task.dueDate && (
              <span className={isOverdue ? 'text-red-600 font-medium' : ''}>
                Due: {formatDate(task.dueDate)}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
            task.status === 'COMPLETED'
              ? 'bg-green-100 text-green-800'
              : 'bg-yellow-100 text-yellow-800'
          }`}>
            {task.status === 'COMPLETED' ? 'Completed' : 'Pending'}
          </span>
          
          <button
            onClick={() => setShowConfirmDelete(true)}
            disabled={isLoading}
            className="text-red-600 hover:text-red-800 p-1 rounded transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {showConfirmDelete && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-800 mb-3">
            Are you sure you want to delete this task? This action cannot be undone.
          </p>
          <div className="flex gap-2">
            <button
              onClick={deleteTask}
              disabled={isLoading}
              className="btn btn-danger btn-sm"
            >
              {isLoading ? 'Deleting...' : 'Delete'}
            </button>
            <button
              onClick={() => setShowConfirmDelete(false)}
              disabled={isLoading}
              className="btn btn-secondary btn-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}