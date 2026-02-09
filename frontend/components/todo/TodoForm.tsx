'use client';

import * as React from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { cn } from '@/lib/utils';
import type { TodoFormValues } from '@/lib/types';
import { CalendarIcon, Tag, RotateCcw } from 'lucide-react';
import { format } from 'date-fns';

interface TodoFormProps {
  initialValues?: TodoFormValues;
  onSubmit: (values: TodoFormValues) => void;
  onCancel: () => void;
  isEditing?: boolean;
}

const TodoForm = ({ initialValues, onSubmit, onCancel, isEditing = false }: TodoFormProps) => {
  const [formData, setFormData] = React.useState<TodoFormValues>({
    title: initialValues?.title || '',
    description: initialValues?.description || '',
    status: initialValues?.status || 'pending',
    priority: initialValues?.priority || 'medium',
    tags: initialValues?.tags || '',
    dueDate: initialValues?.dueDate || '',
    isRecurring: initialValues?.isRecurring || false,
    recurrencePattern: initialValues?.recurrencePattern || 'weekly',
  });

  const [dueDateOpen, setDueDateOpen] = React.useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: val
    }));
  };

  const handleTagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      tags: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Parse tags from comma-separated string
    const tagsArray = formData.tags ? formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [];
    
    onSubmit({
      ...formData,
      tags: tagsArray
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-3">
        <label className="text-[10px] font-black opacity-40 uppercase tracking-[0.4em] pl-1">Task Title</label>
        <Input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="What needs to be done?"
          required
          className="h-12 rounded-xl bg-muted/30 text-lg border-2 border-transparent focus:border-primary/50 transition-all shadow-inner font-bold"
        />
      </div>

      <div className="space-y-3">
        <label className="text-[10px] font-black opacity-40 uppercase tracking-[0.4em] pl-1">Description</label>
        <textarea
          name="description"
          value={formData.description || ''}
          onChange={handleChange}
          placeholder="Add details (optional)..."
          rows={3}
          className="w-full rounded-xl px-4 py-3 bg-muted/30 text-base border-2 border-transparent focus:border-primary/50 transition-all resize-none outline-none shadow-inner font-medium placeholder:opacity-50"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <label className="text-[10px] font-black opacity-40 uppercase tracking-[0.4em] pl-1">Priority</label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="w-full h-12 rounded-xl bg-muted/30 text-base border-2 border-transparent focus:border-primary/50 transition-all shadow-inner font-bold appearance-none"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="space-y-3">
          <label className="text-[10px] font-black opacity-40 uppercase tracking-[0.4em] pl-1">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full h-12 rounded-xl bg-muted/30 text-base border-2 border-transparent focus:border-primary/50 transition-all shadow-inner font-bold appearance-none"
          >
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-[10px] font-black opacity-40 uppercase tracking-[0.4em] pl-1">Tags</label>
        <div className="relative">
          <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            name="tags"
            value={formData.tags}
            onChange={handleTagsChange}
            placeholder="work, personal, urgent (comma separated)"
            className="w-full h-12 rounded-xl bg-muted/30 text-base border-2 border-transparent focus:border-primary/50 transition-all shadow-inner font-medium pl-10"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <label className="text-[10px] font-black opacity-40 uppercase tracking-[0.4em] pl-1">Due Date</label>
          <div className="relative">
            <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className="w-full h-12 rounded-xl bg-muted/30 text-base border-2 border-transparent focus:border-primary/50 transition-all shadow-inner font-medium pl-10"
            />
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-[10px] font-black opacity-40 uppercase tracking-[0.4em] pl-1">Recurring</label>
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="isRecurring"
              checked={formData.isRecurring}
              onChange={handleChange}
              className="w-5 h-5 rounded border-2 border-muted-foreground/30 focus:ring-primary focus:ring-offset-2 focus:ring-2"
            />
            <span className="text-sm font-medium">Make this task recurring</span>
          </div>
          
          {formData.isRecurring && (
            <select
              name="recurrencePattern"
              value={formData.recurrencePattern}
              onChange={handleChange}
              className="w-full h-10 rounded-lg bg-muted/30 text-sm border-2 border-transparent focus:border-primary/50 transition-all shadow-inner font-bold appearance-none mt-2"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          className="h-12 rounded-xl font-bold text-sm uppercase tracking-widest border-ui-border/20 glass-premium"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          className="h-12 rounded-xl font-bold text-sm uppercase tracking-widest shadow-[0_20px_40px_rgba(var(--primary),0.3)] group flex-1"
        >
          {isEditing ? 'Update Task' : 'Create Task'}
        </Button>
      </div>
    </form>
  );
};

export { TodoForm };