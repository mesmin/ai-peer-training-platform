-- AI Peer Training Platform Database Schema

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  industry TEXT,
  current_role TEXT,
  ai_skill_level TEXT CHECK (ai_skill_level IN ('beginner', 'intermediate', 'advanced')),
  linkedin_url TEXT,
  bio TEXT,
  hourly_rate NUMERIC CHECK (hourly_rate >= 0),
  is_mentor BOOLEAN DEFAULT false,
  is_learner BOOLEAN DEFAULT true,
  profile_image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Skills table
CREATE TABLE skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT UNIQUE NOT NULL,
  category TEXT CHECK (category IN ('AI_TOOLS', 'INDUSTRY', 'SOFT_SKILLS')) NOT NULL,
  description TEXT
);

-- User skills junction table
CREATE TABLE user_skills (
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  skill_id UUID REFERENCES skills(id) ON DELETE CASCADE,
  proficiency_level TEXT CHECK (proficiency_level IN ('teaching', 'learning', 'interested')) NOT NULL,
  PRIMARY KEY (user_id, skill_id)
);

-- Sessions table
CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  mentor_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  learner_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  duration_minutes INTEGER NOT NULL CHECK (duration_minutes > 0),
  hourly_rate NUMERIC NOT NULL CHECK (hourly_rate >= 0),
  total_amount NUMERIC NOT NULL CHECK (total_amount >= 0),
  platform_fee NUMERIC NOT NULL CHECK (platform_fee >= 0),
  status TEXT CHECK (status IN ('requested', 'confirmed', 'completed', 'cancelled')) DEFAULT 'requested',
  scheduled_at TIMESTAMP WITH TIME ZONE NOT NULL,
  zoom_meeting_url TEXT,
  zoom_meeting_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Reviews table
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE NOT NULL,
  reviewer_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  reviewee_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5) NOT NULL,
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Messages table
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sender_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  recipient_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_is_mentor ON users(is_mentor);
CREATE INDEX idx_users_industry ON users(industry);
CREATE INDEX idx_sessions_mentor_id ON sessions(mentor_id);
CREATE INDEX idx_sessions_learner_id ON sessions(learner_id);
CREATE INDEX idx_sessions_status ON sessions(status);
CREATE INDEX idx_sessions_scheduled_at ON sessions(scheduled_at);
CREATE INDEX idx_reviews_session_id ON reviews(session_id);
CREATE INDEX idx_reviews_reviewee_id ON reviews(reviewee_id);
CREATE INDEX idx_messages_sender_id ON messages(sender_id);
CREATE INDEX idx_messages_recipient_id ON messages(recipient_id);
CREATE INDEX idx_messages_session_id ON messages(session_id);

-- Functions to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc'::text, NOW());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) policies
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_skills ENABLE ROW LEVEL SECURITY;

-- Users can read all user profiles but only update their own
CREATE POLICY "Users can view all profiles" ON users FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert their own profile" ON users FOR INSERT WITH CHECK (auth.uid() = id);

-- Sessions policies
CREATE POLICY "Users can view sessions they're involved in" ON sessions FOR SELECT USING (auth.uid() = mentor_id OR auth.uid() = learner_id);
CREATE POLICY "Learners can create session requests" ON sessions FOR INSERT WITH CHECK (auth.uid() = learner_id);
CREATE POLICY "Mentors can update their sessions" ON sessions FOR UPDATE USING (auth.uid() = mentor_id);
CREATE POLICY "Users can update sessions they're involved in" ON sessions FOR UPDATE USING (auth.uid() = mentor_id OR auth.uid() = learner_id);

-- Reviews policies
CREATE POLICY "Users can view reviews for sessions they're involved in" ON reviews FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM sessions
    WHERE sessions.id = reviews.session_id
    AND (sessions.mentor_id = auth.uid() OR sessions.learner_id = auth.uid())
  )
);
CREATE POLICY "Users can create reviews for their sessions" ON reviews FOR INSERT WITH CHECK (auth.uid() = reviewer_id);

-- Messages policies
CREATE POLICY "Users can view their messages" ON messages FOR SELECT USING (auth.uid() = sender_id OR auth.uid() = recipient_id);
CREATE POLICY "Users can send messages" ON messages FOR INSERT WITH CHECK (auth.uid() = sender_id);
CREATE POLICY "Users can update their received messages" ON messages FOR UPDATE USING (auth.uid() = recipient_id);

-- User skills policies
CREATE POLICY "Users can view all user skills" ON user_skills FOR SELECT USING (true);
CREATE POLICY "Users can manage their own skills" ON user_skills FOR ALL USING (auth.uid() = user_id);

-- Insert some initial skills data
INSERT INTO skills (name, category, description) VALUES
-- AI Tools
('ChatGPT', 'AI_TOOLS', 'OpenAI''s conversational AI platform'),
('Claude', 'AI_TOOLS', 'Anthropic''s AI assistant'),
('Midjourney', 'AI_TOOLS', 'AI image generation tool'),
('Stable Diffusion', 'AI_TOOLS', 'Open-source AI image generation'),
('GitHub Copilot', 'AI_TOOLS', 'AI pair programming assistant'),
('Notion AI', 'AI_TOOLS', 'AI-powered note-taking and productivity'),
('Jasper', 'AI_TOOLS', 'AI copywriting and content creation'),
('Copy.ai', 'AI_TOOLS', 'AI marketing copy generation'),
('Runway ML', 'AI_TOOLS', 'AI video editing and generation'),
('Adobe Firefly', 'AI_TOOLS', 'Adobe''s AI creative tools'),

-- Industries
('Marketing', 'INDUSTRY', 'Digital marketing and advertising'),
('Sales', 'INDUSTRY', 'Sales processes and CRM'),
('Design', 'INDUSTRY', 'Graphic and UX/UI design'),
('Development', 'INDUSTRY', 'Software development and programming'),
('Content Creation', 'INDUSTRY', 'Writing, blogging, and content marketing'),
('Finance', 'INDUSTRY', 'Financial analysis and accounting'),
('HR', 'INDUSTRY', 'Human resources and talent management'),
('Consulting', 'INDUSTRY', 'Business consulting and strategy'),
('Education', 'INDUSTRY', 'Teaching and training'),
('Healthcare', 'INDUSTRY', 'Medical and healthcare applications'),

-- Soft Skills
('Prompt Engineering', 'SOFT_SKILLS', 'Writing effective AI prompts'),
('AI Strategy', 'SOFT_SKILLS', 'Strategic implementation of AI in business'),
('Data Analysis', 'SOFT_SKILLS', 'Analyzing and interpreting AI-generated data'),
('Workflow Automation', 'SOFT_SKILLS', 'Automating processes with AI tools'),
('AI Ethics', 'SOFT_SKILLS', 'Responsible AI usage and ethics'),
('Change Management', 'SOFT_SKILLS', 'Managing AI adoption in organizations');
