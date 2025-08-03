export const INDUSTRIES = [
  'Accounting',
  'Marketing',
  'Sales',
  'Design',
  'Development',
  'Content Creation',
  'Finance',
  'HR',
  'Consulting',
  'Education',
  'Healthcare',
  'Legal',
  'Real Estate',
  'Manufacturing',
  'Retail',
  'Other'
] as const

export const AI_SKILL_LEVELS = [
  { value: 'beginner', label: 'Beginner - Just getting started' },
  { value: 'intermediate', label: 'Intermediate - Some experience' },
  { value: 'advanced', label: 'Advanced - Highly experienced' }
] as const

export const SESSION_DURATIONS = [
  { value: 30, label: '30 minutes' },
  { value: 60, label: '1 hour' },
  { value: 90, label: '1.5 hours' },
  { value: 120, label: '2 hours' }
] as const

export const PLATFORM_FEE_PERCENTAGE = 20

export const SKILL_CATEGORIES = {
  AI_TOOLS: 'AI Tools',
  INDUSTRY: 'Industry',
  SOFT_SKILLS: 'Soft Skills'
} as const

export const SESSION_STATUS = {
  REQUESTED: 'requested',
  CONFIRMED: 'confirmed',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
} as const

export const PROFICIENCY_LEVELS = {
  TEACHING: 'teaching',
  LEARNING: 'learning',
  INTERESTED: 'interested'
} as const

export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  MENTORS: '/mentors',
  PROFILE: '/profile',
  SESSIONS: '/sessions',
  MESSAGES: '/messages',
  SETTINGS: '/settings',
  ONBOARDING: '/onboarding',
  AUTH: '/auth'
} as const
