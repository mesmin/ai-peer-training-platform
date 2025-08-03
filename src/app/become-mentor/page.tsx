'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ROUTES } from '@/lib/constants'
import {
  DollarSign,
  Users,
  Clock,
  Star,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Calendar,
  Award,
  Globe,
  Lightbulb,
  MessageSquare,
  Shield
} from 'lucide-react'

const mentorBenefits = [
  {
    icon: DollarSign,
    title: "Earn $50-$200/hour",
    description: "Set your own rates and earn competitive income sharing your AI expertise"
  },
  {
    icon: Clock,
    title: "Flexible Schedule",
    description: "Choose your own hours and availability. Work around your current commitments"
  },
  {
    icon: Users,
    title: "Make an Impact",
    description: "Help professionals transform their careers and accelerate AI adoption in their fields"
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Connect with learners worldwide and expand your professional network"
  },
  {
    icon: TrendingUp,
    title: "Grow Your Brand",
    description: "Build your reputation as an AI expert and thought leader in your industry"
  },
  {
    icon: Award,
    title: "Recognition",
    description: "Get featured as a top mentor and receive reviews that boost your credibility"
  }
]

const requirements = [
  "2+ years of professional experience using AI tools in your work",
  "Active use of AI platforms like ChatGPT, Claude, Midjourney, or similar tools",
  "Ability to explain complex concepts in simple, actionable terms",
  "Reliable internet connection for video sessions",
  "Professional communication skills and patience with learners",
  "Commitment to maintaining a 4.5+ star rating"
]

const process = [
  {
    step: 1,
    title: "Apply to Become a Mentor",
    description: "Complete our mentor application with your background, skills, and AI experience"
  },
  {
    step: 2,
    title: "Profile Review",
    description: "Our team reviews your application and may schedule a brief interview"
  },
  {
    step: 3,
    title: "Create Your Profile",
    description: "Set up your mentor profile, bio, skills, and hourly rate"
  },
  {
    step: 4,
    title: "Start Teaching",
    description: "Get matched with learners and begin conducting 1:1 AI training sessions"
  }
]

const earningsData = [
  { sessions: "5 sessions/week", income: "$1,700/month", rate: "$85/hour" },
  { sessions: "10 sessions/week", income: "$3,400/month", rate: "$85/hour" },
  { sessions: "15 sessions/week", income: "$5,100/month", rate: "$85/hour" }
]

export default function BecomeMentorPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mb-4">
            💼 Start Earning Today
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Become an AI Mentor
            <span className="block text-blue-600">Share Your Expertise</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Turn your AI knowledge into income. Help professionals in your industry learn practical AI skills
            while building your reputation as an expert and earning $50-$200 per hour.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href={`${ROUTES.AUTH}?mode=signup`}>
                Start Your Application
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#earnings">View Earning Potential</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Become a Mentor?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Join a growing community of AI experts who are sharing their knowledge and earning great income
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mentorBenefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <Card key={index}>
                  <CardHeader>
                    <Icon className="h-8 w-8 text-blue-600 mb-2" />
                    <CardTitle>{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {benefit.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Earnings Section */}
      <section id="earnings" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Earning Potential</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our mentors earn competitive rates based on their expertise and availability
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {earningsData.map((data, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <CardTitle className="text-2xl text-blue-600">{data.income}</CardTitle>
                  <CardDescription>{data.sessions} at {data.rate}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p>• Flexible scheduling</p>
                    <p>• Weekly payouts</p>
                    <p>• 80% revenue share</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-blue-50 rounded-lg p-8 text-center">
            <h3 className="text-xl font-bold text-blue-900 mb-4">Average Mentor Stats</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div>
                <div className="text-2xl font-bold text-blue-600">$95</div>
                <div className="text-sm text-blue-800">Average hourly rate</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">4.8</div>
                <div className="text-sm text-blue-800">Average rating</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">12</div>
                <div className="text-sm text-blue-800">Sessions per week</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">85%</div>
                <div className="text-sm text-blue-800">Mentors earning $1K+/month</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Mentor Requirements</h2>
              <p className="text-gray-600 mb-8">
                We maintain high quality standards to ensure the best learning experience for our users.
              </p>
              <ul className="space-y-4">
                {requirements.map((requirement, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{requirement}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-blue-600" />
                  Quality Assurance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm">All sessions are rated by learners</span>
                </div>
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">Ongoing mentor support and training</span>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="h-4 w-4 text-purple-500" />
                  <span className="text-sm">Top mentors get featured placement</span>
                </div>
                <div className="flex items-center gap-3">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Monthly performance analytics</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How to Get Started</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Join our platform in 4 simple steps and start earning within a week
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={step.step} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600">{step.step}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
                {index < process.length - 1 && (
                  <ArrowRight className="h-6 w-6 text-gray-300 mx-auto mt-4 hidden lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">How much time commitment is required?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  It's completely flexible! Many mentors start with 2-3 sessions per week and scale up.
                  You control your schedule and availability.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">When do I get paid?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Payments are processed weekly via Stripe. You receive 80% of your session fees,
                  with our 20% platform fee covering payment processing and support.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">What if I'm new to teaching?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We provide mentor training resources and ongoing support. Many of our top mentors
                  started with no formal teaching experience.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Can I mentor in multiple areas?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Absolutely! You can set up expertise in multiple AI tools or industries.
                  This often leads to more booking opportunities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Mentoring?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of AI experts who are already earning great income while making a real impact.
            Your application takes less than 10 minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href={`${ROUTES.AUTH}?mode=signup`}>
                Apply Now - It's Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-white border-white hover:bg-white hover:text-blue-600"
              asChild
            >
              <Link href="/contact">Have Questions? Contact Us</Link>
            </Button>
          </div>
          <p className="text-blue-100 text-sm mt-4">
            No upfront costs • Fast approval process • Start earning this week
          </p>
        </div>
      </section>
    </div>
  )
}
