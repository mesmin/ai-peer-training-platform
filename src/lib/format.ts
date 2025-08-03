import { format, formatDistanceToNow } from 'date-fns'

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export function formatDate(date: string | Date): string {
  return format(new Date(date), 'MMM d, yyyy')
}

export function formatDateTime(date: string | Date): string {
  return format(new Date(date), 'MMM d, yyyy \'at\' h:mm a')
}

export function formatRelativeTime(date: string | Date): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true })
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`
  }
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60
  if (remainingMinutes === 0) {
    return `${hours} hour${hours > 1 ? 's' : ''}`
  }
  return `${hours}h ${remainingMinutes}m`
}

export function calculateSessionTotal(hourlyRate: number, durationMinutes: number): number {
  return (hourlyRate * durationMinutes) / 60
}

export function calculatePlatformFee(amount: number, feePercentage: number = 20): number {
  return (amount * feePercentage) / 100
}

export function calculateMentorEarnings(totalAmount: number, platformFee: number): number {
  return totalAmount - platformFee
}

export function formatSkillLevel(level: string): string {
  return level.charAt(0).toUpperCase() + level.slice(1)
}

export function generateInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, 2)
}
