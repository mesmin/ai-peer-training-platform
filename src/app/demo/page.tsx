'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ROUTES } from '@/lib/constants'
import {
  CheckCircle,
  Clock,
  AlertCircle,
  Eye,
  Code,
  Users,
  Calendar,
  CreditCard,
  MessageSquare,
  Star,
  Database,
  Shield
} from 'lucide-react'

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <Badge variant="secondary" className="mb-4">
            🚀 MVP Demo Version
          </Badge>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI Peer Training Platform
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive peer-to-peer learning marketplace connecting AI learners with industry experts.
            This demo showcases the complete MVP implementation with modern UI/UX and robust architecture.
          </p>
        </div>

        {/* Demo Status */}
        <Card className="mb-8 border-amber-200 bg-amber-50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-amber-600" />
              <CardTitle className="text-amber-900">Demo Mode</CardTitle>
            </div>
            <CardDescription className="text-amber-700">
              This application is running in demo mode with mock data. To enable full functionality,
              configure real Supabase and Stripe credentials in the environment variables.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-amber-900 mb-2">What's Working:</h4>
                <ul className="space-y-1 text-sm text-amber-800">
                  <li>✅ Complete UI/UX implementation</li>
                  <li>✅ Responsive design system</li>
                  <li>✅ Form validation and user flows</li>
                  <li>✅ Mock data and interactions</li>
                  <li>✅ Professional styling with shadcn/ui</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-amber-900 mb-2">Requires Setup:</h4>
                <ul className="space-y-1 text-sm text-amber-800">
                  <li>⚠️ Real user authentication</li>
                  <li>⚠️ Database operations</li>
                  <li>⚠️ Payment processing</li>
                  <li>⚠️ Email notifications</li>
                  <li>⚠️ Video call integration</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Implementation Status */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Implementation Status</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* Core Features */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Authentication</CardTitle>
                  <CheckCircle className="h-5 w-5 text-green-500" />
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Sign up/Sign in forms
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Form validation
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Auth context provider
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Protected routes
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">User Onboarding</CardTitle>
                  <CheckCircle className="h-5 w-5 text-green-500" />
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Multi-step wizard
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Profile creation
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Skill level assessment
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Mentor/learner roles
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Mentor Discovery</CardTitle>
                  <CheckCircle className="h-5 w-5 text-green-500" />
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Advanced filtering
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Search functionality
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Mentor cards & profiles
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Sorting options
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">User Dashboard</CardTitle>
                  <CheckCircle className="h-5 w-5 text-green-500" />
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Activity overview
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Session management
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Progress tracking
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    Quick actions
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Session Booking</CardTitle>
                  <Clock className="h-5 w-5 text-yellow-500" />
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <Clock className="h-3 w-3 text-yellow-500" />
                    Calendar integration
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock className="h-3 w-3 text-yellow-500" />
                    Time slot selection
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock className="h-3 w-3 text-yellow-500" />
                    Booking workflow
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock className="h-3 w-3 text-yellow-500" />
                    Session management
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Payment System</CardTitle>
                  <Clock className="h-5 w-5 text-yellow-500" />
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <Clock className="h-3 w-3 text-yellow-500" />
                    Stripe integration
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock className="h-3 w-3 text-yellow-500" />
                    Commission handling
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock className="h-3 w-3 text-yellow-500" />
                    Payout system
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock className="h-3 w-3 text-yellow-500" />
                    Payment history
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Features Implemented</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="h-5 w-5 text-blue-600" />
                  Technical Implementation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <div>
                      <strong>Next.js 14</strong> with App Router and TypeScript
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <div>
                      <strong>shadcn/ui</strong> component library with Tailwind CSS
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <div>
                      <strong>Supabase</strong> integration ready for auth & database
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <div>
                      <strong>React Hook Form</strong> with Zod validation
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <div>
                      <strong>Responsive design</strong> optimized for all devices
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-purple-600" />
                  User Experience
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <div>
                      <strong>Intuitive onboarding</strong> for new users
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <div>
                      <strong>Advanced search</strong> with multiple filters
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <div>
                      <strong>Clean dashboard</strong> with actionable insights
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <div>
                      <strong>Professional design</strong> building trust
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <div>
                      <strong>Mobile-first</strong> responsive interface
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Demo Navigation */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Explore the Demo</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2" asChild>
              <Link href="/">
                <Eye className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-medium">Landing Page</div>
                  <div className="text-sm text-gray-500">Marketing homepage</div>
                </div>
              </Link>
            </Button>

            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2" asChild>
              <Link href={ROUTES.AUTH}>
                <Shield className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-medium">Authentication</div>
                  <div className="text-sm text-gray-500">Sign up/Sign in flows</div>
                </div>
              </Link>
            </Button>

            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2" asChild>
              <Link href={ROUTES.MENTORS}>
                <Users className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-medium">Find Mentors</div>
                  <div className="text-sm text-gray-500">Search & filter mentors</div>
                </div>
              </Link>
            </Button>

            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2" asChild>
              <Link href={ROUTES.ONBOARDING}>
                <Star className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-medium">Onboarding</div>
                  <div className="text-sm text-gray-500">Profile setup wizard</div>
                </div>
              </Link>
            </Button>
          </div>
        </div>

        {/* Next Steps */}
        <Card>
          <CardHeader>
            <CardTitle>Next Steps for Production</CardTitle>
            <CardDescription>
              To launch this platform, complete these integration steps:
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <Database className="h-4 w-4" />
                  Backend Setup
                </h4>
                <ul className="space-y-2 text-sm">
                  <li>• Configure Supabase project with provided schema</li>
                  <li>• Set up Row Level Security (RLS) policies</li>
                  <li>• Configure authentication providers</li>
                  <li>• Set up real-time subscriptions</li>
                  <li>• Configure file storage for profile images</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  Integrations
                </h4>
                <ul className="space-y-2 text-sm">
                  <li>• Set up Stripe for payment processing</li>
                  <li>• Configure Zoom API for video sessions</li>
                  <li>• Set up Resend for email notifications</li>
                  <li>• Implement calendar synchronization</li>
                  <li>• Add analytics and monitoring</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
