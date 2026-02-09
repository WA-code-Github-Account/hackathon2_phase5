-- Supabase Tables Schema for Todo App

-- Enable Row Level Security (RLS)
ALTER TABLE todos ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

-- Create todos table
CREATE TABLE IF NOT EXISTS todos (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users DEFAULT auth.uid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
    priority VARCHAR(10) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
    tags TEXT[],
    due_date TIMESTAMPTZ,
    is_recurring BOOLEAN DEFAULT FALSE,
    recurrence_pattern VARCHAR(50), -- daily, weekly, monthly, yearly
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create chat_messages table
CREATE TABLE IF NOT EXISTS chat_messages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users DEFAULT auth.uid(),
    message TEXT NOT NULL,
    response TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_todos_user_id ON todos(user_id);
CREATE INDEX IF NOT EXISTS idx_todos_status ON todos(status);
CREATE INDEX IF NOT EXISTS idx_todos_due_date ON todos(due_date);
CREATE INDEX IF NOT EXISTS idx_todos_created_at ON todos(created_at);
CREATE INDEX IF NOT EXISTS idx_chat_messages_user_id ON chat_messages(user_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_created_at ON chat_messages(created_at);

-- RLS Policies
-- Allow users to view their own todos
CREATE POLICY "Users can view their own todos" ON todos
    FOR SELECT TO authenticated
    USING (user_id = auth.uid());

-- Allow users to create their own todos
CREATE POLICY "Users can create their own todos" ON todos
    FOR INSERT TO authenticated
    WITH CHECK (user_id = auth.uid());

-- Allow users to update their own todos
CREATE POLICY "Users can update their own todos" ON todos
    FOR UPDATE TO authenticated
    USING (user_id = auth.uid());

-- Allow users to delete their own todos
CREATE POLICY "Users can delete their own todos" ON todos
    FOR DELETE TO authenticated
    USING (user_id = auth.uid());

-- Allow users to view their own chat messages
CREATE POLICY "Users can view their own chat messages" ON chat_messages
    FOR SELECT TO authenticated
    USING (user_id = auth.uid());

-- Allow users to create their own chat messages
CREATE POLICY "Users can create their own chat messages" ON chat_messages
    FOR INSERT TO authenticated
    WITH CHECK (user_id = auth.uid());

-- Allow users to delete their own chat messages
CREATE POLICY "Users can delete their own chat messages" ON chat_messages
    FOR DELETE TO authenticated
    USING (user_id = auth.uid());