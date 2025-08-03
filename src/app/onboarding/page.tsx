'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuth } from '@/contexts/auth-context'
import { INDUSTRIES, AI_SKILL_LEVELS, ROUTES } from '@/lib/constants'
import { ChevronLeft, ChevronRight, Loader2, User, Briefcase, Target, Star } from 'lucide-react'

const onboardingSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  industry: z.string().min(1, 'Please select your industry'),
  currentRole: z.string().min(2, 'Please enter your current role'),
  aiSkillLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  bio: z.string().min(20, 'Please provide a bio of at least 20 characters').max(500, 'Bio must be less than 500 characters'),
  linkedinUrl: z.string().url('Please enter a valid LinkedIn URL').optional().or(z.literal('')),
  isMentor: z.boolean(),
  hourlyRate: z.number().min(25, 'Minimum rate is $25/hour').max(500, 'Maximum rate is $500/hour').optional(),
})

type OnboardingFormData = z.infer<typeof onboardingSchema>

const steps = [
  { id: 1, title: 'Basic Info', icon: User },
  { id: 2, title: 'Professional', icon: Briefcase },
  { id: 3, title: 'AI Experience', icon: Target },
  { id: 4, title: 'Mentoring', icon: Star },
]

export default function OnboardingPage() {
  const router = useRouter()
  const { user, userProfile, updateProfile } = useAuth()
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<OnboardingFormData>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      fullName: '',
      industry: '',
      currentRole: '',
      aiSkillLevel: 'beginner',
      bio: '',
      linkedinUrl: '',
      isMentor: false,
      hourlyRate: undefined,
    },
  })

  // Redirect if not authenticated
  useEffect(() => {
    if (!user) {
      router.push(ROUTES.AUTH)
    }
  }, [user, router])

  // If user already has a complete profile, redirect to dashboard
  useEffect(() => {
    if (userProfile && userProfile.full_name && userProfile.industry && userProfile.current_role) {
      router.push(ROUTES.DASHBOARD)
    }
  }, [userProfile, router])

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async (data: OnboardingFormData) => {
    if (!user) return

    setIsLoading(true)
    try {
      // Prepare the profile data
      const profileData = {
        id: user.id,
        email: user.email!,
        full_name: data.fullName,
        industry: data.industry,
        current_role: data.currentRole,
        ai_skill_level: data.aiSkillLevel,
        bio: data.bio,
        linkedin_url: data.linkedinUrl || null,
        is_mentor: data.isMentor,
        is_learner: true, // Everyone starts as a learner
        hourly_rate: data.isMentor ? data.hourlyRate : null,
      }

      const { error } = await updateProfile(profileData)

      if (error) {
        console.error('Error saving profile:', error)
        // You might want to show an error message to the user
        return
      }

      // Redirect to dashboard
      router.push(ROUTES.DASHBOARD)
    } catch (error) {
      console.error('Error saving profile:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const canProceed = () => {
    const values = form.getValues()
    switch (currentStep) {
      case 1:
        return values.fullName && values.fullName.length >= 2
      case 2:
        return values.industry && values.currentRole && values.currentRole.length >= 2
      case 3:
        return values.aiSkillLevel && values.bio && values.bio.length >= 20
      case 4:
        return !values.isMentor || (values.isMentor && values.hourlyRate && values.hourlyRate >= 25)
      default:
        return false
    }
  }

  // Show loading if user is not yet loaded
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Complete Your Profile</h1>
          <p className="text-gray-600">Let's set up your profile to match you with the best mentors or learners</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = currentStep === step.id
              const isCompleted = currentStep > step.id

              return (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    isCompleted
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : isActive
                        ? 'border-blue-600 text-blue-600'
                        : 'border-gray-300 text-gray-400'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="ml-3">
                    <div className={`text-sm font-medium ${
                      isActive ? 'text-blue-600' : isCompleted ? 'text-gray-900' : 'text-gray-400'
                    }`}>
                      {step.title}
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-0.5 ml-6 mr-6 ${
                      currentStep > step.id ? 'bg-blue-600' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <Card>
          <CardContent className="p-6">
            <form onSubmit={form.handleSubmit(handleSubmit)}>
              {/* Step 1: Basic Info */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <CardHeader className="px-0">
                    <CardTitle>Basic Information</CardTitle>
                    <CardDescription>Tell us about yourself</CardDescription>
                  </CardHeader>

                  <div>
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      {...form.register('fullName')}
                      placeholder="John Doe"
                      className="mt-1"
                    />
                    {form.formState.errors.fullName && (
                      <p className="text-sm text-red-600 mt-1">
                        {form.formState.errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="linkedinUrl">LinkedIn Profile (Optional)</Label>
                    <Input
                      id="linkedinUrl"
                      {...form.register('linkedinUrl')}
                      placeholder="https://linkedin.com/in/your-profile"
                      className="mt-1"
                    />
                    {form.formState.errors.linkedinUrl && (
                      <p className="text-sm text-red-600 mt-1">
                        {form.formState.errors.linkedinUrl.message}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Step 2: Professional Info */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <CardHeader className="px-0">
                    <CardTitle>Professional Background</CardTitle>
                    <CardDescription>Help us understand your work context</CardDescription>
                  </CardHeader>

                  <div>
                    <Label htmlFor="industry">Industry *</Label>
                    <Select onValueChange={(value) => form.setValue('industry', value)}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select your industry" />
                      </SelectTrigger>
                      <SelectContent>
                        {INDUSTRIES.map((industry) => (
                          <SelectItem key={industry} value={industry.toLowerCase()}>
                            {industry}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {form.formState.errors.industry && (
                      <p className="text-sm text-red-600 mt-1">
                        {form.formState.errors.industry.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="currentRole">Current Role *</Label>
                    <Input
                      id="currentRole"
                      {...form.register('currentRole')}
                      placeholder="e.g., Marketing Manager, UX Designer, Sales Director"
                      className="mt-1"
                    />
                    {form.formState.errors.currentRole && (
                      <p className="text-sm text-red-600 mt-1">
                        {form.formState.errors.currentRole.message}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Step 3: AI Experience */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <CardHeader className="px-0">
                    <CardTitle>AI Experience</CardTitle>
                    <CardDescription>Tell us about your AI journey</CardDescription>
                  </CardHeader>

                  <div>
                    <Label htmlFor="aiSkillLevel">AI Skill Level *</Label>
                    <Select onValueChange={(value) => form.setValue('aiSkillLevel', value as 'beginner' | 'intermediate' | 'advanced')}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select your AI skill level" />
                      </SelectTrigger>
                      <SelectContent>
                        {AI_SKILL_LEVELS.map((level) => (
                          <SelectItem key={level.value} value={level.value}>
                            {level.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {form.formState.errors.aiSkillLevel && (
                      <p className="text-sm text-red-600 mt-1">
                        {form.formState.errors.aiSkillLevel.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="bio">About You *</Label>
                    <Textarea
                      id="bio"
                      {...form.register('bio')}
                      placeholder="Tell us about your background, interests, and what you hope to achieve with AI. Include any specific tools you use or want to learn."
                      className="mt-1 h-32"
                    />
                    <div className="text-sm text-gray-500 mt-1">
                      {form.watch('bio')?.length || 0}/500 characters (minimum 20)
                    </div>
                    {form.formState.errors.bio && (
                      <p className="text-sm text-red-600 mt-1">
                        {form.formState.errors.bio.message}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Step 4: Mentoring */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <CardHeader className="px-0">
                    <CardTitle>Mentoring Preferences</CardTitle>
                    <CardDescription>Are you interested in mentoring others?</CardDescription>
                  </CardHeader>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="isMentor"
                        {...form.register('isMentor')}
                        className="rounded border-gray-300"
                      />
                      <Label htmlFor="isMentor" className="text-sm font-medium">
                        I'm interested in becoming a mentor
                      </Label>
                    </div>

                    {form.watch('isMentor') && (
                      <div className="bg-blue-50 p-4 rounded-lg space-y-4">
                        <p className="text-sm text-blue-800">
                          Great! As a mentor, you'll help others learn AI applications in your field.
                        </p>

                        <div>
                          <Label htmlFor="hourlyRate">Hourly Rate (USD) *</Label>
                          <Input
                            id="hourlyRate"
                            type="number"
                            min="25"
                            max="500"
                            {...form.register('hourlyRate', {
                              setValueAs: (value) => value === '' ? undefined : Number(value)
                            })}
                            placeholder="85"
                            className="mt-1"
                          />
                          <p className="text-sm text-gray-500 mt-1">
                            Platform takes 20% commission. Recommended range: $50-$150/hour
                          </p>
                          {form.formState.errors.hourlyRate && (
                            <p className="text-sm text-red-600 mt-1">
                              {form.formState.errors.hourlyRate.message}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between pt-6 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>

                {currentStep < steps.length ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    disabled={!canProceed()}
                  >
                    Next
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={!canProceed() || isLoading}
                  >
                    {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    Complete Setup
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
