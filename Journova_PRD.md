# Journova — Product Requirements Document (PRD)
**Version:** 1.0  
**Status:** Active  
**Stack:** Next.js 14 · MongoDB Atlas · Clerk · Tailwind CSS · shadcn/ui · Tiptap · Stripe · Vercel

---

## 1. Product Overview

**Journova** is a full-stack SaaS journaling application that combines a powerful writing experience with mood intelligence, AI-generated imagery, OCR diary scanning, and deep personal analytics. It helps users build a consistent journaling habit, understand their emotional patterns, and preserve their thoughts beautifully.

**Core Value Proposition:** The smartest, most personal journal you'll ever keep.

---

## 2. Target Audience

- Adults aged 18–40 who journal regularly or want to start
- People interested in mental wellness, self-reflection, and habit building
- Users who want more than a plain text editor — they want insight
- Students, professionals, creators, and therapists (power users)

---

## 3. Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | Next.js 14 (App Router) | SSR, routing, performance |
| Styling | Tailwind CSS + shadcn/ui | UI components |
| Editor | Tiptap | Rich markdown editor |
| Auth | Clerk | Email + Google OAuth |
| Database | MongoDB Atlas (M0 Free) | All app data |
| ORM | Mongoose | MongoDB schema/queries |
| AI Images | Pollinations.ai (free) | Mood-based image generation |
| OCR | Tesseract.js | Diary photo → text |
| Analytics | Recharts | Mood/journal charts |
| Payments | Stripe | Subscription billing |
| Deployment | Vercel | Hosting + serverless |
| PDF Export | react-pdf / jsPDF | Reports + exports |

---

## 4. Pages & Routes

### Public Routes (no auth required)
- `/` — Landing page (hero, features, pricing, testimonials, CTA)
- `/pricing` — Pricing plans detail page
- `/sign-in` — Clerk sign in
- `/sign-up` — Clerk sign up
- `/blog` — Optional: SEO blog content

### Protected Routes (auth required)
- `/dashboard` — Home after login. Mood analytics, streaks, recent journals
- `/journal/new` — Create new journal entry
- `/journal/[id]` — View single journal entry
- `/journal/[id]/edit` — Edit journal entry
- `/collections` — View all collections/folders
- `/collections/[id]` — View journals inside a collection
- `/upload` — OCR upload: photo of diary page
- `/reports` — Weekly and date-range reports
- `/settings` — Profile, preferences, notifications, plan management
- `/settings/billing` — Manage Stripe subscription

---

## 5. Feature Specifications

### 5.1 Authentication
- Provider: **Clerk**
- Methods: Email/password, Google OAuth
- After sign-up → onboarding flow (name, timezone, notification preference)
- Session persisted via Clerk's built-in session management
- Middleware protects all `/dashboard/**` routes

### 5.2 Journal Editor
- Rich text editor using **Tiptap** with:
  - Markdown shortcuts (bold, italic, headings, lists, blockquotes, code blocks)
  - Slash commands (type `/` to insert elements)
  - Word count + estimated reading time (shown in toolbar)
  - Auto-save every 30 seconds (debounced)
  - Manual save button
- Journal metadata per entry:
  - Title (required)
  - Date (auto-filled, editable)
  - Mood (required — see 5.3)
  - Tags (free-text, comma-separated)
  - Collection (optional dropdown)
  - Privacy lock toggle (PIN-protected entries)
- Entry states: Draft / Published

### 5.3 Mood System
- User selects a mood when writing/editing a journal
- Mood options (emoji + label):
  - 😄 Joyful · 😊 Content · 😌 Calm · 😔 Sad · 😤 Frustrated
  - 😰 Anxious · 😡 Angry · 😴 Tired · 🤩 Excited · 🥰 Grateful
  - 😶 Numb · 🌀 Confused
- Mood intensity slider: 1–10 (stored as integer)
- Pro users: Create custom moods (name + emoji + color)
- Mood stored in DB per journal entry

### 5.4 AI Mood Image Generation
- After mood is selected, generate an image via **Pollinations.ai**
- Prompt template: `"A {mood} atmosphere, soft artistic illustration, journaling aesthetic, warm tones, no text"`
- Image displayed in the journal entry header
- Free: No images
- Plus: 5 regenerations/month
- Pro: Unlimited generations + download image

### 5.5 Collections / Folders
- Users can create, rename, delete collections
- Journals can belong to one collection
- Collections support nested sub-collections (Pro only)
- Collection card shows: name, journal count, last updated, cover mood color
- Drag-and-drop journals between collections (optional stretch goal)

### 5.6 OCR — Diary Photo Upload
- User uploads a photo (JPG/PNG/WEBP, max 10MB)
- Tesseract.js processes image client-side (no server upload needed)
- Extracted text is pre-filled into the journal editor
- User can edit the extracted text before saving
- Plus: 10 uploads/month
- Pro: Unlimited uploads + bulk upload (multiple photos → one entry)

### 5.7 Dashboard & Mood Analytics
All analytics are user-scoped and date-filtered.

**Widgets on Dashboard:**
- Writing streak counter (current + longest streak)
- Total journals written (all time)
- Average mood score (last 30 days)
- Most used mood (last 30 days)
- Mood over time — line chart (Recharts) — last 7 / 30 / 90 days
- Journal frequency — bar chart — journals per day/week
- Mood distribution — donut chart — breakdown by mood type
- "On This Day" card — past entries written on today's date (Pro)
- Word count trend chart (Pro)

### 5.8 Reports
- **Weekly Report:** Auto-generated every Monday
  - Total journals, avg mood, top mood, most productive day, word count
  - Mood trend line for the week
  - Exportable as PDF
- **Custom Date Range Report:**
  - User selects start and end date
  - Same stats as weekly but for custom range
  - Exportable as PDF (Plus/Pro)
- Reports stored in DB, accessible from `/reports` page

### 5.9 Search
- Full-text search across all journal titles and content
- Filter by: mood, tags, collection, date range
- Results sorted by relevance or date
- Free: Title search only
- Plus/Pro: Full content search + filter by mood/tag

### 5.10 Journal Lock (Privacy)
- Per-entry lock toggle in editor
- Locked entries require a 4-digit PIN to view
- PIN set in Settings → Privacy
- Locked entries show a lock icon in journal list
- Available on Plus and Pro plans

### 5.11 Writing Streaks & Reminders
- A streak increments when user writes at least 1 journal per day
- Streak resets if user misses a day
- Streak shown as a flame icon on dashboard
- Daily reminder email (time configurable in Settings)
- "You haven't journaled in 2 days" nudge notification (optional)

### 5.12 Export
- Free: No export
- Plus: Export single journal as Markdown (.md)
- Pro: Export single or all journals as PDF · Markdown · plain text

### 5.13 "On This Day" (Pro)
- Dashboard widget showing journals written exactly 1, 2, 3+ years ago on today's date
- Emotionally engaging — builds long-term retention

### 5.14 AI Writing Prompts (Pro)
- When editor is blank, show a daily AI-generated writing prompt
- Prompt is mood-aware (if mood selected, prompt matches)
- User can regenerate the prompt
- Uses Claude API or a curated prompt list

### 5.15 Dark / Light Mode
- System-default detection on first load
- Manual toggle in Settings and top navbar
- Persisted in localStorage

### 5.16 Multi-language Support (Future)
- Phase 1: English only
- Phase 2: Hindi, Spanish, French
- i18n structure should be set up from day 1 (use next-intl)

---

## 6. Pricing Tiers

### Free — $0/month
- Up to 10 journal entries/month
- 2 collections
- Basic Tiptap editor (no slash commands)
- 5 mood options only
- No AI images
- No OCR
- Basic mood chart (7-day only)
- Title-only search
- No export
- No reports
- No journal lock

### Plus — $5/month
- Unlimited journal entries
- Unlimited collections
- Full editor (slash commands, all formatting)
- All 12 moods + intensity slider
- AI mood images (5 regenerations/month)
- OCR photo upload (10 uploads/month)
- Full analytics dashboard
- Full content search + mood/tag filters
- Weekly reports + PDF export
- Custom date range reports
- Markdown export
- Journal lock (PIN)
- Email reminders

### Pro — $12/month
- Everything in Plus, plus:
- Custom mood creation
- Unlimited AI mood images
- Unlimited OCR + bulk upload
- Nested collections
- PDF + Markdown + text export (all)
- "On This Day" feature
- AI writing prompts
- Word count trend analytics
- Priority support
- Early access to new features

---

## 7. Database Schema (MongoDB)

### users
```
{
  _id, clerkId, email, name, avatarUrl,
  plan: "free" | "plus" | "pro",
  stripeCustomerId, stripeSubscriptionId,
  pinHash (bcrypt), notificationsEnabled,
  reminderTime, timezone, streak,
  longestStreak, lastJournaledAt, createdAt
}
```

### journals
```
{
  _id, userId, title, content (Tiptap JSON),
  mood, moodIntensity (1-10), moodImageUrl,
  tags: [String], collectionId, isLocked,
  wordCount, status: "draft" | "published",
  createdAt, updatedAt
}
```

### collections
```
{
  _id, userId, name, parentId (null for root),
  color, journalCount, createdAt, updatedAt
}
```

### reports
```
{
  _id, userId, type: "weekly" | "custom",
  startDate, endDate, data: {}, pdfUrl, createdAt
}
```

### subscriptions
```
{
  _id, userId, stripeSubscriptionId,
  plan, status, currentPeriodEnd, createdAt
}
```

---

## 8. User Flows

### New User Flow
1. Land on `/` → click "Get Started Free"
2. `/sign-up` via Clerk → email or Google
3. Onboarding: enter name, timezone, reminder preference
4. Redirected to `/dashboard` (empty state with CTA to write first journal)
5. `/journal/new` → write, pick mood, save
6. Dashboard populates with first entry

### Write Journal Flow
1. Click "New Journal" (anywhere in app)
2. `/journal/new` loads with blank Tiptap editor
3. User writes content
4. Selects mood from picker → AI image generates automatically
5. Optionally assigns to a collection, adds tags
6. Auto-save or manual save → entry saved to DB
7. Redirected to `/journal/[id]` (read view)

### OCR Upload Flow
1. `/upload` page → user selects a photo
2. Tesseract.js processes image in browser
3. Extracted text preview shown
4. User clicks "Open in Editor" → `/journal/new` pre-filled
5. User edits and saves normally

### Upgrade Flow
1. User hits a plan limit → soft paywall modal appears
2. "Upgrade to Plus" button → `/pricing`
3. Click plan → Stripe Checkout opens
4. Payment success → webhook updates DB → plan upgraded
5. User redirected to `/dashboard` with success toast

---

## 9. API Routes (Next.js)

### Auth (handled by Clerk middleware)
All API routes under `/api/` are protected via `auth()` from `@clerk/nextjs`

### Journals
- `GET /api/journals` — list journals (paginated, filtered)
- `POST /api/journals` — create journal
- `GET /api/journals/[id]` — get single journal
- `PUT /api/journals/[id]` — update journal
- `DELETE /api/journals/[id]` — delete journal

### Collections
- `GET /api/collections` — list all
- `POST /api/collections` — create
- `PUT /api/collections/[id]` — update
- `DELETE /api/collections/[id]` — delete

### Moods & Analytics
- `GET /api/analytics/mood` — mood trends (with date range query)
- `GET /api/analytics/stats` — streak, count, avg mood

### Reports
- `POST /api/reports/generate` — generate report for date range
- `GET /api/reports` — list past reports

### OCR
- `POST /api/ocr` — (optional server route if using cloud OCR)

### Stripe
- `POST /api/stripe/create-checkout` — create Stripe checkout session
- `POST /api/stripe/webhook` — Stripe webhook handler (update plan in DB)
- `POST /api/stripe/portal` — create Stripe customer portal session

### AI Images
- `GET /api/image/generate?mood=joyful` — calls Pollinations.ai, returns image URL

---

## 10. Component Structure

```
/app
  /(auth)
    /sign-in/page.tsx
    /sign-up/page.tsx
  /(dashboard)
    layout.tsx           ← Sidebar + Navbar
    /dashboard/page.tsx
    /journal
      /new/page.tsx
      /[id]/page.tsx
      /[id]/edit/page.tsx
    /collections
      /page.tsx
      /[id]/page.tsx
    /upload/page.tsx
    /reports/page.tsx
    /settings
      /page.tsx
      /billing/page.tsx
  /(marketing)
    /page.tsx            ← Landing
    /pricing/page.tsx

/components
  /editor
    TiptapEditor.tsx
    MoodPicker.tsx
    MoodImageCard.tsx
    TagInput.tsx
  /dashboard
    MoodLineChart.tsx
    MoodDonutChart.tsx
    JournalFrequencyChart.tsx
    StreakCard.tsx
    OnThisDayCard.tsx
  /collections
    CollectionCard.tsx
    CollectionGrid.tsx
  /reports
    ReportCard.tsx
    ReportPDFExport.tsx
  /ui (shadcn components)
  /layout
    Sidebar.tsx
    Navbar.tsx
    PlanGate.tsx         ← Soft paywall wrapper

/lib
  mongodb.ts            ← DB connection
  clerk.ts              ← Auth helpers
  stripe.ts             ← Stripe client
  pollinations.ts       ← AI image helper
  tesseract.ts          ← OCR helper
  analytics.ts          ← Mood analytics queries

/models
  User.ts
  Journal.ts
  Collection.ts
  Report.ts
  Subscription.ts
```

---

## 11. Non-Functional Requirements

- **Performance:** First Contentful Paint < 1.5s (Vercel + Next.js edge)
- **Accessibility:** WCAG 2.1 AA compliance
- **Security:** All routes auth-protected, PIN hashed with bcrypt, HTTPS only
- **Responsiveness:** Mobile-first, works on 375px to 1440px screens
- **Data Privacy:** Users can export or delete all their data (GDPR-ready)
- **Uptime:** 99.9% (Vercel SLA)

---

## 12. MVP Scope (What to Build First)

Build in this exact order:

1. Project setup (Next.js + Tailwind + shadcn + Clerk + MongoDB)
2. Landing page + Pricing page (static)
3. Auth (sign-up / sign-in via Clerk)
4. Journal CRUD (create, read, update, delete)
5. Tiptap Editor + auto-save
6. Mood picker + AI image generation
7. Collections CRUD
8. Dashboard + mood analytics charts
9. OCR upload feature
10. Reports (weekly + date range)
11. Stripe integration (plans + billing)
12. Settings page
13. Search + filters
14. Journal lock feature
15. Export (PDF/Markdown)
16. Polish, dark mode, mobile responsiveness
17. Deploy to Vercel

---

## 13. Environment Variables Required

```env
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# MongoDB
MONGODB_URI=

# Stripe
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PLUS_PRICE_ID=
STRIPE_PRO_PRICE_ID=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

*PRD Version 1.0 — Journova SaaS — Built with Vibe Coding*
