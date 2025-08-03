'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { INDUSTRIES, AI_SKILL_LEVELS } from '@/lib/constants'
import { formatCurrency, generateInitials } from '@/lib/format'
import {
  Search,
  Filter,
  Star,
  MapPin,
  Clock,
  DollarSign,
  Users,
  ChevronDown,
  Calendar
} from 'lucide-react'

// Mock mentor data - we'll replace this with real data from Supabase
const mockMentors = [
  {
    id: '1',
    full_name: 'Sarah Martinez',
    current_role: 'Digital Marketing Director',
    industry: 'marketing',
    bio: 'I help marketing professionals leverage AI tools like ChatGPT and Jasper to create compelling campaigns, automate workflows, and analyze customer data. 8+ years in digital marketing with Fortune 500 experience.',
    hourly_rate: 85,
    profile_image_url: null,
    rating: 4.9,
    review_count: 47,
    total_sessions: 156,
    ai_skill_level: 'advanced',
    skills: ['ChatGPT', 'Marketing Automation', 'Content Strategy'],
    location: 'New York, NY',
    response_time: '2 hours',
    availability: 'Available this week'
  },
  {
    id: '2',
    full_name: 'David Johnson',
    current_role: 'Senior UX Designer',
    industry: 'design',
    bio: 'Specializing in AI-powered design workflows using Midjourney, Adobe Firefly, and AI prototyping tools. I teach designers how to integrate AI into their creative process while maintaining design quality.',
    hourly_rate: 95,
    profile_image_url: null,
    rating: 4.8,
    review_count: 32,
    total_sessions: 89,
    ai_skill_level: 'advanced',
    skills: ['Midjourney', 'Design Systems', 'AI Prototyping'],
    location: 'San Francisco, CA',
    response_time: '1 hour',
    availability: 'Available today'
  },
  {
    id: '3',
    full_name: 'Amy Liu',
    current_role: 'Sales Operations Manager',
    industry: 'sales',
    bio: 'I help sales teams use AI for lead qualification, personalized outreach, and performance analysis. Expert in Claude, sales automation tools, and CRM optimization.',
    hourly_rate: 75,
    profile_image_url: null,
    rating: 5.0,
    review_count: 28,
    total_sessions: 74,
    ai_skill_level: 'intermediate',
    skills: ['Claude', 'Sales Automation', 'CRM Optimization'],
    location: 'Austin, TX',
    response_time: '30 minutes',
    availability: 'Available this week'
  },
  {
    id: '4',
    full_name: 'Michael Chen',
    current_role: 'Software Engineering Manager',
    industry: 'development',
    bio: 'Teaching developers how to use GitHub Copilot, ChatGPT for code review, and AI-assisted debugging. 10+ years in software development with expertise in multiple programming languages.',
    hourly_rate: 120,
    profile_image_url: null,
    rating: 4.7,
    review_count: 54,
    total_sessions: 203,
    ai_skill_level: 'advanced',
    skills: ['GitHub Copilot', 'Code Review', 'AI Debugging'],
    location: 'Seattle, WA',
    response_time: '4 hours',
    availability: 'Next week'
  }
]

interface FilterState {
  search: string
  industry: string
  skillLevel: string
  priceRange: [number, number]
  sortBy: string
}

export default function MentorsPage() {
  const [mentors, setMentors] = useState(mockMentors)
  const [filteredMentors, setFilteredMentors] = useState(mockMentors)
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    industry: 'all',
    skillLevel: 'all',
    priceRange: [25, 200],
    sortBy: 'rating'
  })

  useEffect(() => {
    let filtered = [...mentors]

    // Search filter
    if (filters.search) {
      filtered = filtered.filter(mentor =>
        mentor.full_name.toLowerCase().includes(filters.search.toLowerCase()) ||
        mentor.current_role.toLowerCase().includes(filters.search.toLowerCase()) ||
        mentor.bio.toLowerCase().includes(filters.search.toLowerCase()) ||
        mentor.skills.some(skill => skill.toLowerCase().includes(filters.search.toLowerCase()))
      )
    }

    // Industry filter
    if (filters.industry && filters.industry !== 'all') {
      filtered = filtered.filter(mentor => mentor.industry === filters.industry)
    }

    // Skill level filter
    if (filters.skillLevel && filters.skillLevel !== 'all') {
      filtered = filtered.filter(mentor => mentor.ai_skill_level === filters.skillLevel)
    }

    // Price range filter
    filtered = filtered.filter(mentor =>
      mentor.hourly_rate >= filters.priceRange[0] &&
      mentor.hourly_rate <= filters.priceRange[1]
    )

    // Sort
    switch (filters.sortBy) {
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case 'price-low':
        filtered.sort((a, b) => a.hourly_rate - b.hourly_rate)
        break
      case 'price-high':
        filtered.sort((a, b) => b.hourly_rate - a.hourly_rate)
        break
      case 'experience':
        filtered.sort((a, b) => b.total_sessions - a.total_sessions)
        break
      default:
        break
    }

    setFilteredMentors(filtered)
  }, [filters, mentors])

  const updateFilter = (key: keyof FilterState, value: string | number[]) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Your AI Mentor</h1>
          <p className="text-gray-600">
            Connect with industry experts who use AI daily in their work
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 mb-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search mentors, skills, or keywords..."
                value={filters.search}
                onChange={(e) => updateFilter('search', e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Filter Toggle */}
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
              <ChevronDown className={`h-4 w-4 ml-2 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </Button>

            {/* Sort */}
            <Select value={filters.sortBy} onValueChange={(value) => updateFilter('sortBy', value)}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="experience">Most Experienced</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Filters Panel */}
          <div className={`grid lg:grid-cols-4 gap-4 ${showFilters ? 'block' : 'hidden lg:grid'}`}>
            {/* Industry Filter */}
            <div>
              <Label className="text-sm font-medium">Industry</Label>
              <Select value={filters.industry} onValueChange={(value) => updateFilter('industry', value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="All Industries" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Industries</SelectItem>
                  {INDUSTRIES.map((industry) => (
                    <SelectItem key={industry} value={industry.toLowerCase()}>
                      {industry}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Skill Level Filter */}
            <div>
              <Label className="text-sm font-medium">AI Skill Level</Label>
              <Select value={filters.skillLevel} onValueChange={(value) => updateFilter('skillLevel', value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="All Levels" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  {AI_SKILL_LEVELS.map((level) => (
                    <SelectItem key={level.value} value={level.value}>
                      {level.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Price Range Filter */}
            <div>
              <Label className="text-sm font-medium">
                Price Range: {formatCurrency(filters.priceRange[0])} - {formatCurrency(filters.priceRange[1])}/hr
              </Label>
              <div className="mt-3">
                <Slider
                  value={filters.priceRange}
                  onValueChange={(value) => updateFilter('priceRange', value)}
                  max={200}
                  min={25}
                  step={5}
                  className="w-full"
                />
              </div>
            </div>

            {/* Clear Filters */}
            <div className="flex items-end">
              <Button
                variant="outline"
                onClick={() => setFilters({
                  search: '',
                  industry: 'all',
                  skillLevel: 'all',
                  priceRange: [25, 200],
                  sortBy: 'rating'
                })}
                className="w-full"
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-gray-600">
            {filteredMentors.length} mentor{filteredMentors.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Mentor Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredMentors.map((mentor) => (
            <Card key={mentor.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-start space-x-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={mentor.profile_image_url || ''} alt={mentor.full_name} />
                    <AvatarFallback className="text-lg">
                      {generateInitials(mentor.full_name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-lg truncate">{mentor.full_name}</CardTitle>
                    <CardDescription className="text-sm">
                      {mentor.current_role}
                    </CardDescription>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {mentor.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {mentor.response_time}
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Rating and Stats */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{mentor.rating}</span>
                    <span className="text-sm text-gray-500">({mentor.review_count} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Users className="h-3 w-3" />
                    {mentor.total_sessions} sessions
                  </div>
                </div>

                {/* Bio */}
                <p className="text-sm text-gray-600 line-clamp-3">
                  {mentor.bio}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-1">
                  {mentor.skills.slice(0, 3).map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {mentor.skills.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{mentor.skills.length - 3} more
                    </Badge>
                  )}
                </div>

                {/* Availability and Price */}
                <div className="flex items-center justify-between pt-2 border-t">
                  <div className="text-sm text-green-600 font-medium">
                    {mentor.availability}
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-blue-600">
                      {formatCurrency(mentor.hourly_rate)}/hr
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    View Profile
                  </Button>
                  <Button size="sm" className="flex-1">
                    <Calendar className="h-3 w-3 mr-1" />
                    Book Session
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredMentors.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Users className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No mentors found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your filters or search terms to find more mentors.
            </p>
            <Button
              variant="outline"
              onClick={() => setFilters({
                search: '',
                industry: 'all',
                skillLevel: 'all',
                priceRange: [25, 200],
                sortBy: 'rating'
              })}
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
