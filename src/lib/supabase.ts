import { createClient } from '@supabase/supabase-js'

// Use demo values if environment variables are not set (for development/demo)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://demo.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'demo-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types for our database schema
export interface User {
  id: string
  email: string
  full_name: string
  industry: string
  current_role: string
  ai_skill_level: 'beginner' | 'intermediate' | 'advanced'
  linkedin_url?: string | null
  bio?: string
  hourly_rate?: number | null
  is_mentor: boolean
  is_learner: boolean
  profile_image_url?: string | null
  created_at: string
  updated_at: string
}

export interface Skill {
  id: string
  name: string
  category: 'AI_TOOLS' | 'INDUSTRY' | 'SOFT_SKILLS'
  description?: string
}

export interface UserSkill {
  user_id: string
  skill_id: string
  proficiency_level: 'teaching' | 'learning' | 'interested'
}

export interface Session {
  id: string
  mentor_id: string
  learner_id: string
  title: string
  description: string
  duration_minutes: number
  hourly_rate: number
  total_amount: number
  platform_fee: number
  status: 'requested' | 'confirmed' | 'completed' | 'cancelled'
  scheduled_at: string
  zoom_meeting_url?: string
  zoom_meeting_id?: string
  created_at: string
}

export interface Review {
  id: string
  session_id: string
  reviewer_id: string
  reviewee_id: string
  rating: number
  comment?: string
  created_at: string
}

export interface Message {
  id: string
  sender_id: string
  recipient_id: string
  session_id?: string
  content: string
  is_read: boolean
  created_at: string
}
