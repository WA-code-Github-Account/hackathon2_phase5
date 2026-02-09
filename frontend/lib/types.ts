// User type based on data-model.md
export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

// Todo type based on data-model.md
export interface Todo {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  status: string; // pending, in_progress, completed
  priority: 'low' | 'medium' | 'high'; // low, medium, high
  tags?: string[]; // Array of tag strings
  dueDate?: string; // ISO date string
  isRecurring: boolean; // Whether the task repeats
  recurrencePattern?: 'daily' | 'weekly' | 'monthly'; // How often it repeats
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  userId: string;
}

// AuthSession type based on data-model.md
export interface AuthSession {
  token: string;
  userId: string;
  expiresAt: string; // ISO date string
  createdAt: string; // ISO date string
}

// UIState type based on data-model.md
export interface UIState {
  currentView: 'signin' | 'signup' | 'dashboard';
  loading: boolean;
  error?: string;
  success?: string;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// API Request types
export interface CreateTodoRequest {
  title: string;
  description?: string;
  completed?: boolean;
  status?: string;
  priority?: 'low' | 'medium' | 'high';
  tags?: string[];
  dueDate?: string;
  isRecurring?: boolean;
  recurrencePattern?: 'daily' | 'weekly' | 'monthly';
}

export interface UpdateTodoRequest {
  title?: string;
  description?: string;
  completed?: boolean;
  status?: string;
  priority?: 'low' | 'medium' | 'high';
  tags?: string[];
  dueDate?: string;
  isRecurring?: boolean;
  recurrencePattern?: 'daily' | 'weekly' | 'monthly';
}

export interface SignUpRequest {
  email: string;
  name: string;
  password: string;
}

export interface SignInRequest {
  email: string;
  password: string;
}

// Form validation types
export interface TodoFormValues {
  title: string;
  description?: string;
  status?: string;
  priority?: 'low' | 'medium' | 'high';
  tags?: string;
  dueDate?: string;
  isRecurring?: boolean;
  recurrencePattern?: 'daily' | 'weekly' | 'monthly';
}

export interface AuthFormValues {
  email: string;
  password: string;
}

// Chat types
export interface ChatMessage {
  id: string;
  conversationId: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ChatState {
  isOpen: boolean;
  messages: ChatMessage[];
  isLoading: boolean;
  conversationId: string | null;
  refreshTrigger: number;
}

export interface ToolCallInfo {
  tool: string;
  params: Record<string, unknown>;
  result: unknown;
}

export interface ChatRequest {
  conversation_id?: string;
  message: string;
}

export interface ChatResponse {
  conversation_id: string;
  response: string;
  tool_calls?: ToolCallInfo[];
}
