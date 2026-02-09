"use client";

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { TodoCard } from '@/components/todo/TodoCard';
import { TodoForm } from '@/components/todo/TodoForm';
import type { Todo } from '@/lib/types';
import { SkeletonCard } from '@/components/ui/SkeletonCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { useToast } from '@/components/ui/Toast';
import { cn } from '@/lib/utils';
import { getTodos, createTodo, updateTodo, deleteTodo, toggleTodoComplete } from '@/lib/api';
import { useChatContext } from '@/components/chatbot/ChatProvider';
import { Plus, Sparkles, Layout, CheckCircle2, ListTodo, Calendar, Clock, ArrowRight, X, Search, Filter, SortAsc, Tag, RotateCcw } from 'lucide-react';
import Hero from '@/components/layout/Hero';

export default function DashboardPage() {
  const [todos, setTodos] = React.useState<Todo[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [showAddModal, setShowAddModal] = React.useState(false);
  const [editingTodo, setEditingTodo] = React.useState<Todo | null>(null);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [filterPriority, setFilterPriority] = React.useState<'all' | 'low' | 'medium' | 'high'>('all');
  const [filterStatus, setFilterStatus] = React.useState<'all' | 'pending' | 'in_progress' | 'completed'>('all');
  const [filterTags, setFilterTags] = React.useState<string>('');
  const [sortBy, setSortBy] = React.useState<'date' | 'priority'>('date');
  const [sortOrder, setSortOrder] = React.useState<'asc' | 'desc'>('desc');
  const [userName, setUserName] = React.useState('');
  const router = useRouter();
  const { addToast } = useToast();
  const { chatState } = useChatContext();

  React.useEffect(() => {
    // Check if user is authenticated first
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (!token) {
      // Redirect to sign-in if not authenticated
      router.push('/auth/sign-in');
      return;
    }

    if (typeof window !== 'undefined') {
      const name = localStorage.getItem('user_name');
      if (name) setUserName(name);
    }

    const fetchTodos = async () => {
      try {
        setLoading(true);
        const data = await getTodos();
        setTodos(data);
      } catch (error) {
        console.error('Failed to fetch todos:', error);
        // If unauthorized, redirect to sign-in
        if (error instanceof Error && error.message.includes('401')) {
          router.push('/auth/sign-in');
          return;
        }
        addToast({
          type: 'error',
          message: 'Failed to load tasks',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, [addToast, chatState.refreshTrigger, router]);

  // Filter and sort todos
  const filteredAndSortedTodos = React.useMemo(() => {
    let result = [...todos];

    // Apply search filter
    if (searchTerm) {
      result = result.filter(todo => 
        todo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (todo.description && todo.description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Apply priority filter
    if (filterPriority !== 'all') {
      result = result.filter(todo => todo.priority === filterPriority);
    }

    // Apply status filter
    if (filterStatus !== 'all') {
      result = result.filter(todo => todo.status === filterStatus);
    }

    // Apply tags filter
    if (filterTags) {
      const tagFilters = filterTags.split(',').map(tag => tag.trim().toLowerCase());
      result = result.filter(todo => 
        todo.tags && todo.tags.some(tag => 
          tagFilters.some(filter => tag.toLowerCase().includes(filter))
        )
      );
    }

    // Apply sorting
    result.sort((a, b) => {
      if (sortBy === 'date') {
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();
        return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
      } else if (sortBy === 'priority') {
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        const priorityA = priorityOrder[a.priority as 'low' | 'medium' | 'high'] || 0;
        const priorityB = priorityOrder[b.priority as 'low' | 'medium' | 'high'] || 0;
        return sortOrder === 'asc' ? priorityA - priorityB : priorityB - priorityA;
      }
      return 0;
    });

    return result;
  }, [todos, searchTerm, filterPriority, filterStatus, filterTags, sortBy, sortOrder]);

  const handleAddTodo = async (todoData: any) => {
    try {
      const newTodo = await createTodo({
        title: todoData.title,
        description: todoData.description,
        completed: false,
        status: todoData.status || 'pending',
        priority: todoData.priority || 'medium',
        tags: todoData.tags || [],
        dueDate: todoData.dueDate || undefined,
        isRecurring: todoData.isRecurring || false,
        recurrencePattern: todoData.recurrencePattern || 'weekly',
      });
      setTodos([newTodo, ...todos]);
      setShowAddModal(false);
      addToast({
        type: 'success',
        message: 'Task created successfully!',
        duration: 3000,
      });
    } catch (error) {
      console.error('Failed to create todo:', error);
      addToast({
        type: 'error',
        message: 'Failed to create task',
      });
    }
  };

  const handleEditTodo = (todo: Todo) => {
    setEditingTodo(todo);
  };

  const handleUpdateTodo = async (todoData: any) => {
    if (!editingTodo) return;

    try {
      const updated = await updateTodo(editingTodo.id, {
        title: todoData.title,
        description: todoData.description,
        completed: editingTodo.completed,
        status: todoData.status,
        priority: todoData.priority,
        tags: todoData.tags,
        dueDate: todoData.dueDate,
        isRecurring: todoData.isRecurring,
        recurrencePattern: todoData.recurrencePattern,
      });
      setTodos(todos.map((todo) => (todo.id === updated.id ? updated : todo)));
      setEditingTodo(null);
      addToast({
        type: 'success',
        message: 'Task updated successfully',
        duration: 3000,
      });
    } catch (error) {
      console.error('Failed to update todo:', error);
      addToast({
        type: 'error',
        message: 'Failed to update task',
      });
    }
  };

  const handleToggleTodo = async (id: number) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    try {
      const updated = await toggleTodoComplete(id, !todo.completed);
      setTodos(todos.map((t) => (t.id === id ? updated : t)));

      if (updated.completed) {
        addToast({
          type: 'success',
          message: '🎉 Task completed! Great job!',
          duration: 3000,
        });
      }
    } catch (error) {
      console.error('Failed to toggle todo:', error);
      addToast({
        type: 'error',
        message: 'Failed to update task',
      });
    }
  };

  const handleDeleteTodo = async (id: number) => {
    try {
      await deleteTodo(id);
      setTodos(todos.filter((todo) => todo.id !== id));
      addToast({
        type: 'info',
        message: 'Task deleted',
        duration: 3000,
      });
    } catch (error) {
      console.error('Failed to delete todo:', error);
      addToast({
        type: 'error',
        message: 'Failed to delete task',
      });
    }
  };

  const completedCount = todos.filter((t) => t.completed).length;
  const totalCount = todos.length;
  const progress = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return (
    <div className="min-h-[calc(100vh-80px)] bg-background">
      <div className="section-horizontal section-vertical max-w-7xl mx-auto">
        {/* Hero */}
        <div className="animate-welcome">
          <React.Suspense fallback={<div className="h-36" />}>
            {/* lazy-like boundary for hero */}
            {/* @ts-ignore - dynamic import not necessary */}
            <Hero userName={userName || 'User'} pending={totalCount - completedCount} onPrimaryAction={() => setShowAddModal(true)} />
          </React.Suspense>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-16 animate-welcome" style={{ animationDelay: '0.1s' }}>
          <div className="lg:col-span-3 glass-premium p-10 rounded-[3rem] relative overflow-hidden group border-white/10">
            <div className="absolute top-0 right-0 p-10 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity duration-1000">
              <Layout className="w-64 h-64 -mr-16 -mt-16 rotate-12" />
            </div>
            <div className="relative z-10">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <p className="text-xs font-black opacity-40 uppercase tracking-[0.3em] mb-3">Productivity Pulse</p>
                  <div className="flex items-center gap-4">
                    <span className="text-7xl font-black tracking-tighter text-foreground">{progress}%</span>
                    <div className="px-4 py-2 bg-emerald-500/10 text-emerald-500 rounded-full text-xs font-black border border-emerald-500/20">
                      +12% INCREMENTAL
                    </div>
                  </div>
                </div>
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold opacity-60">Success Rate</p>
                  <p className="text-2xl font-black text-primary">{completedCount}/{totalCount}</p>
                </div>
              </div>
              <div className="w-full h-3 bg-muted/30 rounded-full overflow-hidden mb-6 border border-ui-border/10 p-0.5">
                <div
                  className="h-full bg-gradient-to-r from-primary via-purple-500 to-indigo-500 rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(var(--primary),0.5)]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm opacity-60 font-bold max-w-md">
                {totalCount === 0
                  ? "System initialized. Waiting for task deployment."
                  : `Masterfully executed ${completedCount} objectives. ${totalCount - completedCount} remaining for peak performance.`}
              </p>
            </div>
          </div>

          <div className="glass-premium p-10 rounded-[3rem] flex flex-col justify-between border-white/10 hover:border-primary/40 transition-all duration-500 group cursor-pointer" onClick={() => setShowAddModal(true)}>
            <div>
              <div className="w-16 h-16 rounded-[1.5rem] bg-foreground text-background flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl shadow-foreground/20">
                <Plus className="w-8 h-8" strokeWidth={3} />
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2">New Entry</h3>
              <p className="text-sm opacity-60 font-bold leading-relaxed">Instantly capture high-priority tasks in your ecosystem.</p>
            </div>
            <div className="mt-8 flex items-center gap-2 text-primary text-sm font-black uppercase tracking-widest group-hover:translate-x-2 transition-transform">
              Initialize <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12 rounded-xl bg-muted/30 text-base border-2 border-transparent focus:border-primary/50 transition-all shadow-inner font-medium"
            />
          </div>

          {/* Priority Filter */}
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value as any)}
            className="h-12 rounded-xl bg-muted/30 text-base border-2 border-transparent focus:border-primary/50 transition-all shadow-inner font-bold appearance-none"
          >
            <option value="all">All Priorities</option>
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="h-12 rounded-xl bg-muted/30 text-base border-2 border-transparent focus:border-primary/50 transition-all shadow-inner font-bold appearance-none"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          {/* Tags Filter */}
          <div className="relative">
            <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Filter by tags..."
              value={filterTags}
              onChange={(e) => setFilterTags(e.target.value)}
              className="pl-10 h-12 rounded-xl bg-muted/30 text-base border-2 border-transparent focus:border-primary/50 transition-all shadow-inner font-medium"
            />
          </div>
        </div>

        {/* Sorting Controls */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="flex items-center gap-2">
            <SortAsc className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-bold opacity-70">Sort by:</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setSortBy('date')}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                sortBy === 'date' 
                  ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                  : 'bg-muted/30 text-foreground/70 hover:bg-muted/50'
              }`}
            >
              Date
            </button>
            <button
              onClick={() => setSortBy('priority')}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                sortBy === 'priority' 
                  ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                  : 'bg-muted/30 text-foreground/70 hover:bg-muted/50'
              }`}
            >
              Priority
            </button>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setSortOrder('asc')}
              className={`px-3 py-2 rounded-full text-xs font-bold transition-all ${
                sortOrder === 'asc' 
                  ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                  : 'bg-muted/30 text-foreground/70 hover:bg-muted/50'
              }`}
            >
              Ascending
            </button>
            <button
              onClick={() => setSortOrder('desc')}
              className={`px-3 py-2 rounded-full text-xs font-bold transition-all ${
                sortOrder === 'desc' 
                  ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                  : 'bg-muted/30 text-foreground/70 hover:bg-muted/50'
              }`}
            >
              Descending
            </button>
          </div>
        </div>

        {/* Tasks Section Header */}
        <div className="flex items-center justify-between mb-10 animate-welcome" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-4">
            <h3 className="text-2xl font-black tracking-tighter">Current Objectives</h3>
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="px-4 py-1 bg-muted/50 rounded-full text-foreground text-[10px] font-black tracking-[0.2em] border border-ui-border/20">
              {filteredAndSortedTodos.length} REGISTRY
            </span>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredAndSortedTodos.length === 0 && (
          <div className="animate-welcome" style={{ animationDelay: '0.3s' }}>
            <EmptyState
              type="no-todos"
              title="Registry Clear"
              description="No active tasks detected. Ready for new system entry."
              cta={{
                text: 'Deploy First Task',
                action: () => setShowAddModal(true),
              }}
            />
          </div>
        )}

        {/* Todo List Grid */}
        {!loading && filteredAndSortedTodos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAndSortedTodos.map((todo, index) => (
              <div
                key={todo.id}
                className="animate-welcome"
                style={{ animationDelay: `${0.3 + index * 0.05}s` }}
              >
                <TodoCard
                  todo={todo}
                  onToggle={handleToggleTodo}
                  onDelete={handleDeleteTodo}
                  onEdit={handleEditTodo}
                  index={index}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal - Common Style for Add and Edit */}
      {(showAddModal || editingTodo) && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 sm:p-4">
          <div
            className="absolute inset-0 bg-background/90 backdrop-blur-2xl animate-in fade-in duration-500"
            onClick={() => {
              setShowAddModal(false);
              setEditingTodo(null);
            }}
          />
          <div className="relative glass-premium w-full max-w-xl rounded-[3.5rem] p-10 md:p-14 border border-white/20 shadow-[0_50px_100px_rgba(0,0,0,0.4)] animate-in zoom-in-95 duration-500">
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-2xl shadow-primary/30">
                  {editingTodo ? <Sparkles className="w-7 h-7" /> : <Plus className="w-7 h-7" />}
                </div>
                <div>
                  <h3 className="text-3xl font-black tracking-tight leading-none mb-1">
                    {editingTodo ? 'Edit Task' : 'New Task'}
                  </h3>
                  <p className="text-xs uppercase font-black opacity-40 tracking-widest">System Update Protocol</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setEditingTodo(null);
                }}
                className="w-12 h-12 rounded-2xl hover:bg-muted transition-all duration-300 flex items-center justify-center group active:scale-90"
              >
                <X className="w-6 h-6 text-muted-foreground group-hover:text-foreground transition-colors" />
              </button>
            </div>

            <TodoForm
              initialValues={editingTodo || undefined}
              onSubmit={editingTodo ? handleUpdateTodo : handleAddTodo}
              onCancel={() => {
                setShowAddModal(false);
                setEditingTodo(null);
              }}
              isEditing={!!editingTodo}
            />
          </div>
        </div>
      )}
    </div>
  );
}
