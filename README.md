# Brand Generation Platform

A minimalist platform for generating on-brand results across three tools:

1. **Image Generator** – Brand-aligned photography via NanoBanana Pro API
2. **Copy Assistant** – Generate or refine marketing copy with brand voice
3. **Campaign Brief Assistant** – Review creative briefs for clarity and completeness

## Tech Stack

- Next.js 14+ (App Router)
- Tailwind CSS
- Supabase (storage, auth, database)
- NanoBanana Pro (image generation)
- OpenAI GPT-4o-mini (copy and brief)

## Local Development

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment**

   Copy `.env.example` to `.env.local` and fill in:

   ```bash
   cp .env.example .env.local
   ```

   Required for Image Generator:

   - `NANOBANANA_API_KEY` – from [nanobananaapi.ai/api-key](https://nanobananaapi.ai/api-key)

   Required for Copy Assistant and Campaign Brief Assistant:

   - `OPENAI_API_KEY`

   Optional (for Supabase storage and persistence):

   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

3. **Run the dev server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

4. **Supabase schema (optional)**

   If using Supabase, run the migration in the SQL Editor:

   ```bash
   supabase/migrations/001_initial_schema.sql
   ```

## NanoBanana Pro API

- **Base URL:** `https://api.nanobananaapi.ai`
- **Generate:** `POST /api/v1/nanobanana/generate-pro`
- **Status:** `GET /api/v1/nanobanana/record-info?taskId=...`

For local dev, the app uses polling (no callbacks). On Vercel, callbacks are used when available.

## Deployment (Vercel)

1. Connect repo to Vercel
2. Add environment variables in the dashboard
3. Deploy
