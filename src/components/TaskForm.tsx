'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import api from '@/lib/api';
import { taskSchema, TaskData } from '@/lib/validations';
import { ApiError } from '@/types';

interface TaskFormProps {
  onTaskCreated: () => void;
  onCancel?: () => void;
}

export default function TaskForm({ onTaskCreated, onCancel }: TaskFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskData>({
    resolver: zodResolver(taskSchema),
  });

  const onSubmit = async (data: TaskData) => {
    try {
      setIsLoading(true);
      setError('');

      const submitData = {
        ...data,
        dueDate: data.dueDate ? new Date(data.dueDate).toISOString() : undefined,
      };

      await api.post('/tasks', submitData);
      
      reset();
      onTaskCreated();
    } catch (err: any) {
      const apiError = err.response?.data as ApiError;
      setError(apiError?.error || 'Failed to create task. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Task</h3>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
            {error}
          </div>
        )}

        <div className="form-group">
          <label htmlFor="title" className="form-label">
            Title *
          </label>
          <input
            {...register('title')}
            type="text"
            className="input"
            placeholder="Enter task title"
          />
          {errors.title && (
            <p className="form-error">{errors.title.message}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="description" className="form-label">
            Description
          </label>
          <textarea
            {...register('description')}
            rows={3}
            className="input resize-none"
            placeholder="Enter task description (optional)"
          />
          {errors.description && (
            <p className="form-error">{errors.description.message}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="dueDate" className="form-label">
            Due Date
          </label>
          <input
            {...register('dueDate')}
            type="datetime-local"
            className="input"
          />
          {errors.dueDate && (
            <p className="form-error">{errors.dueDate.message}</p>
          )}
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-primary btn-md flex-1"
          >
            {isLoading ? 'Creating...' : 'Create Task'}
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="btn btn-secondary btn-md"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}