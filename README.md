# AI Peer Training Platform

A comprehensive peer-to-peer AI learning marketplace that connects learners with industry experts. Built with modern web technologies to provide personalized AI training sessions across various industries and skill levels.

## 🚀 Live Demo

**[Visit AI Peer Training Platform](https://same-8j4i2281twl-latest.netlify.app)**

*Currently running in demo mode with mock data to showcase all features.*

## ✨ Features

### For Learners
- **Smart Mentor Discovery**: Advanced filtering by industry, AI tools, skill level, and hourly rate
- **Personalized Onboarding**: 4-step wizard to customize your learning journey
- **Session Management**: Book, track, and manage AI training sessions
- **Real-time Dashboard**: View your progress, upcoming sessions, and achievements
- **Secure Payments**: Integrated Stripe payment processing (ready for production)

### For Mentors
- **Professional Profiles**: Showcase your AI expertise and industry experience
- **Flexible Scheduling**: Set your availability and hourly rates
- **Earnings Dashboard**: Track your sessions and earnings with automatic payouts
- **Skill Verification**: Display your proficiency with specific AI tools and platforms

### Platform Features
- **Multi-Industry Support**: Marketing, Sales, Design, Development, Content Creation, and more
- **AI Tool Expertise**: ChatGPT, Claude, Midjourney, GitHub Copilot, and 20+ other tools
- **Video Integration**: Zoom API integration for seamless video sessions
- **Secure Authentication**: Supabase Auth with row-level security
- **Responsive Design**: Mobile-first design that works on all devices
- **Real-time Messaging**: In-app communication between mentors and learners

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Modern, accessible UI components
- **Lucide React** - Beautiful icons

### Backend & Database
- **Supabase** - Backend-as-a-Service with PostgreSQL
- **Row Level Security** - Database-level security policies
- **Real-time subscriptions** - Live data updates

### Payments & Communication
- **Stripe** - Payment processing and subscription management
- **Zoom API** - Video conferencing integration
- **Resend** - Transactional email service

### Development & Deployment
- **Bun** - Fast JavaScript runtime and package manager
- **Biome** - Fast linter and formatter
- **Netlify** - Deployment and hosting
- **GitHub Actions** - CI/CD pipeline (ready)

## 📋 Project Structure

```
ai-peer-training/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── auth/              # Authentication pages
│   │   ├── dashboard/         # User dashboard
│   │   ├── mentors/           # Mentor discovery
│   │   ├── onboarding/        # User onboarding wizard
│   │   └── ...
│   ├── components/            # Reusable UI components
│   │   ├── ui/                # shadcn/ui components
│   │   └── layout/            # Layout components
│   ├── contexts/              # React contexts
│   ├── lib/                   # Utilities and configurations
│   └── types/                 # TypeScript type definitions
├── database/
│   └── schema.sql             # Complete PostgreSQL schema
├── netlify.toml               # Netlify deployment config
└── package.json
```

## 🚀 Quick Start

### Prerequisites

- **Node.js 18+** or **Bun** (recommended)
- **Git**
- **Supabase account** (for production)
- **Stripe account** (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/mesmin/ai-peer-training-platform.git
   cd ai-peer-training-platform
   ```

2. **Install dependencies**
   ```bash
   bun install
   # or npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```

4. **Configure your `.env.local`**
   ```env
   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

   # Stripe Configuration
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   STRIPE_WEBHOOK_SECRET=your_webhook_secret

   # App Configuration
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   PLATFORM_FEE_PERCENTAGE=20
   ```

5. **Run the development server**
   ```bash
   bun dev
   # or npm run dev
   ```

6. **Open [http://localhost:3000](http://localhost:3000)**

## 🗄️ Database Setup

### Option 1: Demo Mode (Default)
The app comes pre-configured with demo data and mock services. Perfect for exploring features without setup.

### Option 2: Production Setup

1. **Create a Supabase project** at [supabase.com](https://supabase.com)

2. **Run the database schema**
   ```sql
   -- Copy and run the contents of database/schema.sql
   -- in your Supabase SQL editor
   ```

3. **Configure Row Level Security**
   The schema includes comprehensive RLS policies for data security.

4. **Update environment variables** with your Supabase credentials

### Database Schema Overview

- **users** - User profiles and mentor information
- **skills** - AI tools and industry categories
- **user_skills** - User-skill relationships with proficiency levels
- **sessions** - Booking and session management
- **reviews** - Rating and review system
- **messages** - In-app messaging

## 💳 Payment Integration

### Stripe Setup

1. **Create a Stripe account** at [stripe.com](https://stripe.com)

2. **Configure webhooks** for:
   - `payment_intent.succeeded`
   - `customer.subscription.updated`
   - `invoice.payment_succeeded`

3. **Set up Connect** for mentor payouts

4. **Update environment variables** with Stripe keys

### Payment Flow

1. **Session Booking** - Learner pays upfront when booking
2. **Platform Fee** - 20% platform fee (configurable)
3. **Mentor Payout** - 80% to mentor after session completion
4. **Automatic Processing** - Handled via Stripe webhooks

## 🎥 Video Integration

### Zoom API Setup

1. **Create a Zoom app** at [marketplace.zoom.us](https://marketplace.zoom.us)
2. **Configure OAuth** and webhook endpoints
3. **Update environment variables** with Zoom credentials
4. **Enable automatic meeting creation** for booked sessions

## 📧 Email Configuration

### Resend Setup

1. **Create account** at [resend.com](https://resend.com)
2. **Verify your domain** for sending emails
3. **Configure email templates** for:
   - Welcome emails
   - Session confirmations
   - Payment receipts
   - Reminder notifications

## 🚀 Deployment

### Netlify (Current)

The project is configured for Netlify deployment with the Next.js plugin.

```bash
# Build command
bun run build

# Deploy
git push origin main
```

### Vercel (Alternative)

```bash
npm i -g vercel
vercel --prod
```

### Environment Variables

Set these in your deployment platform:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_APP_URL=
PLATFORM_FEE_PERCENTAGE=20
```

## 🧪 Development

### Available Scripts

```bash
# Development
bun dev                 # Start dev server with Turbopack
bun build              # Build for production
bun start              # Start production server
bun lint               # TypeScript + ESLint check
bun format             # Format code with Biome
```

### Code Quality

- **TypeScript** - Full type safety
- **ESLint** - Code linting with Next.js config
- **Biome** - Fast formatting and linting
- **Git hooks** - Pre-commit quality checks

### Testing

```bash
# Run type check
bun lint

# Check build
bun build
```

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add amazing feature'`)
4. **Push to the branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

### Development Guidelines

- Follow the existing code style
- Add TypeScript types for new features
- Test your changes thoroughly
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **[Next.js](https://nextjs.org)** - The React framework for production
- **[Supabase](https://supabase.com)** - The open source Firebase alternative
- **[shadcn/ui](https://ui.shadcn.com)** - Beautiful, accessible component library
- **[Tailwind CSS](https://tailwindcss.com)** - A utility-first CSS framework
- **[Stripe](https://stripe.com)** - Online payment processing
- **[Same](https://same.new)** - AI-powered development platform

## 📞 Support

- **Demo Issues**: Check the [live demo](https://same-8j4i2281twl-latest.netlify.app)
- **Bug Reports**: Open an issue on GitHub
- **Feature Requests**: Open a discussion on GitHub
- **Documentation**: See the `/docs` folder (coming soon)

---

**Built with ❤️ using [Same](https://same.new) - The AI-powered development platform**
