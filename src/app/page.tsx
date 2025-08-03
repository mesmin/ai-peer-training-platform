'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ROUTES } from '@/lib/constants'
import {
  Users,
  Calendar,
  Star,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Brain,
  Target,
  Shield
} from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mb-4">
            🚀 Launch Special: 20% off first session
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Learn AI from someone
            <span className="block text-blue-600">actually using it in your field</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Skip generic AI courses. Connect with industry professionals who use AI daily
            in marketing, sales, design, and more. Get personalized 1:1 sessions tailored to your role.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href={ROUTES.MENTORS}>
                Find Your AI Mentor
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/become-mentor">Become a Mentor</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Connect with AI experts in your industry for personalized learning sessions
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">1. Find Your Match</h3>
              <p className="text-gray-600">
                Browse mentors by industry, skills, and experience level.
                Find someone who uses AI in your specific field.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">2. Book a Session</h3>
              <p className="text-gray-600">
                Schedule a 1:1 video session at your convenience.
                Sessions range from 30 minutes to 2 hours.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">3. Level Up</h3>
              <p className="text-gray-600">
                Get hands-on guidance, real examples, and actionable strategies
                to implement AI in your work immediately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose AI Peer Training?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Get practical, industry-specific AI training that you can apply immediately
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Brain className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Industry-Specific Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Learn AI applications specific to your field - marketing automation,
                  sales optimization, design workflows, and more.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Target className="h-8 w-8 text-green-600 mb-2" />
                <CardTitle>Practical & Actionable</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Get hands-on training with real tools and workflows you can
                  implement in your work immediately.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Shield className="h-8 w-8 text-purple-600 mb-2" />
                <CardTitle>Verified Experts</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  All mentors are verified professionals actively using AI in their
                  daily work, not just theoretical instructors.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Star className="h-8 w-8 text-yellow-500 mb-2" />
                <CardTitle>Quality Guaranteed</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  All sessions are rated and reviewed. Mentors maintain high
                  quality standards or risk losing platform access.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Users className="h-8 w-8 text-indigo-600 mb-2" />
                <CardTitle>1:1 Personalized</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Skip generic courses. Get personalized attention and solutions
                  tailored to your specific challenges and goals.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CheckCircle className="h-8 w-8 text-emerald-600 mb-2" />
                <CardTitle>Flexible Scheduling</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Book sessions that fit your schedule. Most mentors offer
                  evening and weekend availability.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Mentor Showcase */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Top Mentors</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Connect with industry professionals who are transforming their work with AI
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Sample mentor cards - we'll replace with real data later */}
            <Card>
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-lg">
                  SM
                </div>
                <CardTitle>Sarah Martinez</CardTitle>
                <CardDescription>Digital Marketing Director</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="flex justify-center gap-2 mb-3">
                  <Badge variant="secondary">ChatGPT</Badge>
                  <Badge variant="secondary">Marketing</Badge>
                </div>
                <div className="flex items-center justify-center gap-1 mb-3">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">4.9</span>
                  <span className="text-sm text-gray-500">(47 reviews)</span>
                </div>
                <p className="text-2xl font-bold text-blue-600 mb-3">$85/hr</p>
                <Button size="sm" className="w-full">View Profile</Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-green-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-lg">
                  DJ
                </div>
                <CardTitle>David Johnson</CardTitle>
                <CardDescription>UX/UI Designer</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="flex justify-center gap-2 mb-3">
                  <Badge variant="secondary">Midjourney</Badge>
                  <Badge variant="secondary">Design</Badge>
                </div>
                <div className="flex items-center justify-center gap-1 mb-3">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">4.8</span>
                  <span className="text-sm text-gray-500">(32 reviews)</span>
                </div>
                <p className="text-2xl font-bold text-green-600 mb-3">$95/hr</p>
                <Button size="sm" className="w-full">View Profile</Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-lg">
                  AL
                </div>
                <CardTitle>Amy Liu</CardTitle>
                <CardDescription>Sales Operations Manager</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="flex justify-center gap-2 mb-3">
                  <Badge variant="secondary">Claude</Badge>
                  <Badge variant="secondary">Sales</Badge>
                </div>
                <div className="flex items-center justify-center gap-1 mb-3">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">5.0</span>
                  <span className="text-sm text-gray-500">(28 reviews)</span>
                </div>
                <p className="text-2xl font-bold text-purple-600 mb-3">$75/hr</p>
                <Button size="sm" className="w-full">View Profile</Button>
              </CardContent>
            </Card>
          </div>
          <div className="text-center mt-8">
            <Button variant="outline" size="lg" asChild>
              <Link href={ROUTES.MENTORS}>
                View All Mentors
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Work with AI?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who have accelerated their AI journey
            through personalized mentorship.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href={ROUTES.MENTORS}>
                Find Your Mentor Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-blue-600" asChild>
              <Link href="/become-mentor">Become a Mentor</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">AI</span>
                </div>
                <span className="font-semibold text-lg">PeerTraining</span>
              </div>
              <p className="text-gray-400">
                Connecting AI learners with industry experts for personalized training sessions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">For Learners</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href={ROUTES.MENTORS} className="hover:text-white">Find Mentors</Link></li>
                <li><Link href="/how-it-works" className="hover:text-white">How it Works</Link></li>
                <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">For Mentors</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/become-mentor" className="hover:text-white">Become a Mentor</Link></li>
                <li><Link href="/mentor-resources" className="hover:text-white">Resources</Link></li>
                <li><Link href="/mentor-success" className="hover:text-white">Success Stories</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/help" className="hover:text-white">Help Center</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
                <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 AI Peer Training. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
