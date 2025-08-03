'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useAuth } from '@/contexts/auth-context'
import { ROUTES } from '@/lib/constants'
import { formatCurrency, formatDateTime, formatRelativeTime, generateInitials, formatSkillLevel } from '@/lib/format'
import {
  Calendar,
  Users,
  DollarSign,
  MessageSquare,
  Star,
  TrendingUp,
  Clock,
  Plus,
  ArrowRight,
  BookOpen,
  Target,
  Loader2
} from 'lucide-react'

// Mock data for sessions - we'll replace with real data later
const mockStats = {
  total_sessions: 12,
  upcoming_sessions: 3,
  total_spent: 850,
  avg_rating: 4.8,
  learning_streak: 5
}

const mockUpcomingSessions = [
  {
    id: '1',
    title: 'ChatGPT for Marketing Campaigns',
    mentor_name: 'Sarah Martinez',
    mentor_image: null,
    scheduled_at: '2024-01-15T10:00:00Z',
    duration_minutes: 60,
    hourly_rate: 85,
    status: 'confirmed'
  },
  {
    id: '2',
    title: 'AI-Powered Content Strategy',
    mentor_name: 'David Johnson',
    mentor_image: null,
    scheduled_at: '2024-01-17T14:00:00Z',
    duration_minutes: 90,
    hourly_rate: 95,
    status: 'confirmed'
  }
]

const mockRecentSessions = [
  {
    id: '1',
    title: 'Introduction to Claude for Business',
    mentor_name: 'Amy Liu',
    completed_at: '2024-01-10T15:00:00Z',
    rating: 5,
    review: 'Excellent session! Amy explained Claude\'s capabilities clearly and provided practical examples.',
    skills_learned: ['Claude', 'AI Prompting', 'Business Applications']
  },
  {
    id: '2',
    title: 'Midjourney for Beginners',
    mentor_name: 'Michael Chen',
    completed_at: '2024-01-08T11:00:00Z',
    rating: 4,
    review: 'Great introduction to AI image generation. Learned lots of practical tips.',
    skills_learned: ['Midjourney', 'Image Generation', 'Creative AI']
  }
]

export default function DashboardPage() {
  const router = useRouter()
  const { user, userProfile, loading } = useAuth()

  // Redirect if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      router.push(ROUTES.AUTH)
    }
  }, [user, loading, router])

  // Redirect to onboarding if profile is incomplete
  useEffect(() => {
    if (user && userProfile && (!userProfile.full_name || !userProfile.industry || !userProfile.current_role)) {
      router.push(ROUTES.ONBOARDING)
    }
  }, [user, userProfile, router])

  // Show loading state
  if (loading || !user || !userProfile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {userProfile.full_name}!
          </h1>
          <p className="text-gray-600">
            Continue your AI learning journey
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockStats.total_sessions}</div>
              <p className="text-xs text-muted-foreground">
                +2 from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Upcoming</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockStats.upcoming_sessions}</div>
              <p className="text-xs text-muted-foreground">
                Next session tomorrow
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Invested</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(mockStats.total_spent)}</div>
              <p className="text-xs text-muted-foreground">
                Average {formatCurrency(mockStats.total_spent / mockStats.total_sessions)}/session
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Learning Streak</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockStats.learning_streak} days</div>
              <p className="text-xs text-muted-foreground">
                Keep it up!
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Upcoming Sessions */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Upcoming Sessions</CardTitle>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={ROUTES.SESSIONS}>
                      View All
                      <ArrowRight className="ml-2 h-3 w-3" />
                    </Link>
                  </Button>
                </div>
                <CardDescription>
                  Your scheduled learning sessions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockUpcomingSessions.length > 0 ? (
                  mockUpcomingSessions.map((session) => (
                    <div key={session.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={session.mentor_image || ''} alt={session.mentor_name} />
                        <AvatarFallback>
                          {generateInitials(session.mentor_name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium truncate">{session.title}</h4>
                        <p className="text-sm text-gray-500">with {session.mentor_name}</p>
                        <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                          <span>{formatDateTime(session.scheduled_at)}</span>
                          <span>{session.duration_minutes} min</span>
                          <span>{formatCurrency(session.hourly_rate)}/hr</span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Badge variant="secondary">{session.status}</Badge>
                        <Button size="sm" variant="outline">
                          Join Session
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      No upcoming sessions
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Book a session with a mentor to continue learning
                    </p>
                    <Button asChild>
                      <Link href={ROUTES.MENTORS}>
                        <Plus className="mr-2 h-4 w-4" />
                        Find a Mentor
                      </Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Sessions */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Sessions</CardTitle>
                <CardDescription>
                  Your learning history and reviews
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockRecentSessions.map((session) => (
                  <div key={session.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{session.title}</h4>
                        <p className="text-sm text-gray-500">
                          with {session.mentor_name} • {formatRelativeTime(session.completed_at)}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{session.rating}</span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 mb-3">{session.review}</p>

                    <div className="flex flex-wrap gap-1">
                      {session.skills_learned.map((skill) => (
                        <Badge key={skill} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Your Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={userProfile.profile_image_url || ''} alt={userProfile.full_name} />
                    <AvatarFallback>
                      {generateInitials(userProfile.full_name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium">{userProfile.full_name}</h4>
                    <p className="text-sm text-gray-600">{userProfile.current_role}</p>
                    <p className="text-sm text-gray-500 capitalize">{userProfile.industry}</p>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">AI Skill Level</span>
                    <Badge variant="outline">{formatSkillLevel(userProfile.ai_skill_level)}</Badge>
                  </div>
                  <div className="flex gap-2 mb-2">
                    <Badge variant={userProfile.is_learner ? "default" : "outline"}>Learner</Badge>
                    <Badge variant={userProfile.is_mentor ? "default" : "outline"}>Mentor</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" asChild>
                  <Link href={ROUTES.MENTORS}>
                    <Users className="mr-3 h-4 w-4" />
                    Find a Mentor
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href={ROUTES.MESSAGES}>
                    <MessageSquare className="mr-3 h-4 w-4" />
                    View Messages
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href={ROUTES.PROFILE}>
                    <Target className="mr-3 h-4 w-4" />
                    Update Profile
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Learning Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Learning Progress</CardTitle>
                <CardDescription>
                  Your AI skill development
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Overall AI Skills</span>
                    <span className="capitalize">{formatSkillLevel(userProfile.ai_skill_level)}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{
                        width: userProfile.ai_skill_level === 'beginner' ? '33%' :
                               userProfile.ai_skill_level === 'intermediate' ? '66%' : '90%'
                      }}
                    ></div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-2">Skills Learned</h4>
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="secondary">ChatGPT</Badge>
                    <Badge variant="secondary">Claude</Badge>
                    <Badge variant="secondary">Midjourney</Badge>
                    <Badge variant="outline">+5 more</Badge>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-2">Recommended</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Based on your {userProfile.industry} background, consider learning:
                  </p>
                  <div className="space-y-2">
                    <Badge variant="outline" className="block text-center py-1">
                      Marketing Automation
                    </Badge>
                    <Badge variant="outline" className="block text-center py-1">
                      AI Analytics
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Become a Mentor CTA */}
            {!userProfile.is_mentor && (
              <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-900">Become a Mentor</CardTitle>
                  <CardDescription className="text-blue-700">
                    Share your AI knowledge and earn extra income
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="default" className="w-full" asChild>
                    <Link href="/become-mentor">
                      <BookOpen className="mr-2 h-4 w-4" />
                      Learn More
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
