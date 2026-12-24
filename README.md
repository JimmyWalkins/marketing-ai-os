# Marketing AI OS

Full-stack Automated AI Marketing Agency Platform

## Features

### 1. Lead Generator & CRM
- Import leads from CSV, Google Maps scrape, or custom sources
- Lead scoring and qualification
- Pipeline stages: New → Contacted → Engaged → Preview Sent → Paid → Active

### 2. Auto Cold Contact & Responder (SMS + Email)
- Multi-channel outreach sequences
- AI-personalized messages
- Auto-responder that handles replies, books calls, answers FAQs
- Twilio SMS + Resend/SendGrid Email

### 3. AI Asset Preview Agent
- Automatically generates website mockups
- Ad creative previews (Google + Facebook)
- Local SEO audit reports
- One-click send to leads

### 4. Paid Customer Autopilot
Once a lead converts to paid:
- **Website**: AI generates full site from business data → deploys to Vercel
- **Google Ads**: Creates campaigns, ad groups, keywords, responsive search ads
- **Facebook/Meta Ads**: Creates campaigns with targeting + creatives
- **Local SEO**: Optimizes Google Business Profile, generates citations, schema markup, content calendar, review requests

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- OpenAI / Grok for AI agents
- Twilio (SMS)
- Resend (Email)
- Vercel (deployment + hosting)

## Setup

1. Clone and install:
```bash
npm install
```

2. Copy `.env.example` to `.env.local` and fill in keys:
- OPENAI_API_KEY or GROK_API_KEY
- TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE
- RESEND_API_KEY
- VERCEL_TOKEN, VERCEL_TEAM_ID
- GOOGLE_ADS_DEVELOPER_TOKEN, etc. (optional for full ads)

3. Run:
```bash
npm run dev
```

## Architecture

```
lib/
  agents/          # AI agents (outreach, preview, website, ads, seo)
  integrations/    # Twilio, Resend, Vercel, Google Ads, Meta
  workflows/       # Orchestration pipelines
app/
  dashboard/       # Agency dashboard
  api/             # Webhooks and triggers
templates/         # Website templates
```

## Autopilot Workflow

1. Lead comes in → AI qualifies → starts cold sequence
2. Reply detected → AI responder engages → offers preview
3. Preview generated (website + ads + SEO report) → sent
4. Lead pays (Stripe webhook or manual) → full autopilot activates
5. Website deployed, ads launched, SEO tasks running daily

Built for Launch Local 661 and scalable agencies.
