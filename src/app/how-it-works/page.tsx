'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ROUTES } from '@/lib/constants'
import {
  Search,
  Calendar,
  Video,
  Star,
  Users,
  Shield,
  CreditCard,
  CheckCircle,
  ArrowRight,
  Clock,
  MessageSquare,
  Award,
  Target,
  BookOpen,
  TrendingUp,
  Zap
} from 'lucide-react'

const learnerSteps = [
  {
    icon: Search,
    title: "1. Find Your Perfect Mentor",
    description: "Browse mentors by industry, AI tools, experience level, and price. Use filters to find someone who matches your specific learning goals.",
    details: [
      "Filter by industry (Marketing, Sales, Design, etc.)",
      "Search by AI tools (ChatGPT, Claude, Midjourney, etc.)",
      "Compare ratings, reviews, and hourly rates",
      "View detailed mentor profiles and experience"
    ]
  },
  {
    icon: Calendar,
    title: "2. Book a Session",
    description: "Choose a convenient time slot and session duration. Sessions range from 30 minutes to 2 hours based on your learning needs.",
    details: [
      "Select from available time slots",
      "Choose session duration (30min, 1hr, 1.5hr, 2hr)",
      "Add your learning goals and questions",
      "Secure payment processing via Stripe"
    ]
  },
  {
    icon: Video,
    title: "3. Join Your Session",
    description: "Meet your mentor via integrated video call. Get hands-on training with screen sharing, real examples, and personalized guidance.",
    details: [
      "Automatic Zoom meeting creation",
      "Screen sharing for practical demonstrations",
      "Real-time Q&A and interactive learning",
      "Session recordings available (with consent)"
    ]
  },
  {
    icon: Star,
    title: "4. Apply & Review",
    description: "Implement what you learned immediately in your work. Rate your session and mentor to help others in the community.",
    details: [
      "Get actionable takeaways and next steps",
      "Access session notes and resources",
      "Rate your experience and mentor",
      "Book follow-up sessions as needed"
    ]
  }
]

const mentorSteps = [
  {
    icon: Users,
    title: "1. Create Your Expert Profile",
    description: "Set up your mentor profile highlighting your AI expertise, industry background, and the specific tools you teach.",
    details: [
      "Professional profile with photo and bio",
      "List your AI tools and expertise areas",
      "Set your hourly rate ($50-$200/hour)",
      "Define your availability and time zones"
    ]
  },
  {
    icon: Target,
    title: "2. Get Matched with Learners",
    description: "Our platform matches you with learners based on their industry, skill level, and learning goals that align with your expertise.",
    details: [
      "Automatic matching based on expertise",
      "Review session requests before accepting",
      "See learner background and goals",
      "Flexible scheduling around your availability"
    ]
  },
  {
    icon: BookOpen,
    title: "3. Conduct Training Sessions",
    description: "Teach practical AI skills through 1:1 video sessions. Share your screen, provide real examples, and guide hands-on learning.",
    details: [
      "1:1 personalized training sessions",
      "Screen sharing and live demonstrations",
      "Provide real-world examples and use cases",
      "Answer questions and troubleshoot issues"
    ]
  },
  {
    icon: TrendingUp,
    title: "4. Grow Your Income & Reputation",
    description: "Build your reputation through positive reviews and grow your earning potential. Top mentors often earn $3,000-$8,000+ per month.",
    details: [
      "Earn 80% of session fees (platform takes 20%)",
      "Weekly automatic payouts via Stripe",
      "Build reputation through learner reviews",
      "Get featured as a top mentor for more bookings"
    ]
  }
]

const features = [
  {
    icon: Shield,
    title: "Quality Guaranteed",
    description: "All mentors are verified professionals. Sessions are rated and reviewed to maintain high standards."
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "All payments processed securely through Stripe. Mentors get paid automatically every week."
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Book sessions that fit your schedule. Most mentors offer evening and weekend availability."
  },
  {
    icon: MessageSquare,
    title: "Ongoing Support",
    description: "Message your mentor before and after sessions. Get continued guidance as you implement what you learned."
  }
]

const sessionTypes = [
  {
    title: "Quick Start Session",
    duration: "30 minutes",
    price: "$40-60",
    description: "Perfect for getting started with a new AI tool or answering specific questions.",
    features: ["Tool introduction", "Basic setup", "Quick demo", "Q&A time"]
  },
  {
    title: "Deep Dive Session",
    duration: "1 hour",
    price: "$75-120",
    description: "Comprehensive training on specific AI applications in your field.",
    features: ["Detailed training", "Hands-on practice", "Real examples", "Implementation plan"]
  },
  {
    title: "Intensive Workshop",
    duration: "2 hours",
    price: "$150-240",
    description: "Complete workflow transformation with extensive practice and customization.",
    features: ["Full workflow design", "Multiple tools", "Custom templates", "Follow-up resources"]
  }
]

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mb-4">
            📚 Complete Guide
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            How It Works
            <span className="block text-blue-600">Simple. Effective. Results.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Connect with AI experts for personalized 1:1 training sessions. Learn practical skills you can
            implement immediately in your work, from industry professionals who use AI daily.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href={ROUTES.MENTORS}>
                Start Learning Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/become-mentor">Become a Mentor</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <Tabs defaultValue="learner" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="learner">For Learners</TabsTrigger>
                <TabsTrigger value="mentor">For Mentors</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="learner">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">How Learners Get Started</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  From finding the right mentor to implementing AI in your work - here's your journey
                </p>
              </div>

              <div className="space-y-12">
                {learnerSteps.map((step, index) => {
                  const Icon = step.icon
                  return (
                    <div key={index} className="grid lg:grid-cols-2 gap-8 items-center">
                      <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                        <Card>
                          <CardHeader>
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <Icon className="h-6 w-6 text-blue-600" />
                              </div>
                              <CardTitle className="text-xl">{step.title}</CardTitle>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <p className="text-gray-600 mb-4">{step.description}</p>
                            <ul className="space-y-2">
                              {step.details.map((detail, idx) => (
                                <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                                  <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                                  {detail}
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      </div>
                      <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                        <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg p-8 h-64 flex items-center justify-center">
                          <Icon className="h-24 w-24 text-blue-600" />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </TabsContent>

            <TabsContent value="mentor">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">How Mentors Succeed</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  From setting up your profile to earning consistent income - here's how to thrive as a mentor
                </p>
              </div>

              <div className="space-y-12">
                {mentorSteps.map((step, index) => {
                  const Icon = step.icon
                  return (
                    <div key={index} className="grid lg:grid-cols-2 gap-8 items-center">
                      <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                        <Card>
                          <CardHeader>
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <Icon className="h-6 w-6 text-green-600" />
                              </div>
                              <CardTitle className="text-xl">{step.title}</CardTitle>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <p className="text-gray-600 mb-4">{step.description}</p>
                            <ul className="space-y-2">
                              {step.details.map((detail, idx) => (
                                <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                                  <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                                  {detail}
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      </div>
                      <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                        <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-lg p-8 h-64 flex items-center justify-center">
                          <Icon className="h-24 w-24 text-green-600" />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Session Types */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Session Types</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose the right session length for your learning goals and schedule
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {sessionTypes.map((session, index) => (
              <Card key={index} className="relative">
                <CardHeader>
                  <CardTitle className="text-xl">{session.title}</CardTitle>
                  <CardDescription>
                    <span className="text-2xl font-bold text-blue-600">{session.duration}</span>
                    <span className="block text-lg font-semibold text-gray-900 mt-1">{session.price}</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{session.description}</p>
                  <ul className="space-y-2">
                    {session.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose AI Peer Training?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Built for professionals who want practical, applicable AI training from real experts
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <Icon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Success Stories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Real results from professionals who transformed their work with AI
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="font-bold text-blue-600">JM</span>
                  </div>
                  <div>
                    <CardTitle className="text-lg">Jessica M.</CardTitle>
                    <CardDescription>Marketing Director</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm">
                  "In just 3 sessions, I learned to automate our content creation with ChatGPT.
                  We're now producing 3x more content in half the time."
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="font-bold text-green-600">RK</span>
                  </div>
                  <div>
                    <CardTitle className="text-lg">Robert K.</CardTitle>
                    <CardDescription>Sales Manager</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm">
                  "My mentor showed me how to use AI for lead qualification and follow-ups.
                  My conversion rate increased by 40% in the first month."
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="font-bold text-purple-600">AL</span>
                  </div>
                  <div>
                    <CardTitle className="text-lg">Anna L.</CardTitle>
                    <CardDescription>UX Designer</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm">
                  "Learning Midjourney and AI design tools completely transformed my workflow.
                  I can now create mockups and concepts 5x faster."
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
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who are already using AI to transform their work.
            Book your first session and see immediate results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href={ROUTES.MENTORS}>
                Find Your AI Mentor
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-white border-white hover:bg-white hover:text-blue-600"
              asChild
            >
              <Link href="/become-mentor">Start Mentoring Others</Link>
            </Button>
          </div>
          <p className="text-blue-100 text-sm mt-4">
            No long-term commitments • Book individual sessions • 30-day satisfaction guarantee
          </p>
        </div>
      </section>
    </div>
  )
}
