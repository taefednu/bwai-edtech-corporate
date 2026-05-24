# Elevate — Grow your people. Grow your profit.

**Live demo:** https://elevate-steel.vercel.app/ru/employee/welcome

AI-powered personalized training platform for bank employees. Every morning, the system analyzes each employee's real conversations, identifies their specific mistakes, and delivers a targeted micro-lesson. Then the employee practices with an AI client that recreates the exact situation where they failed.

## Problem
The average bank sells 2.3 products per client out of 16 possible. Top performers sell twice as fast as average on the same clients. The difference is skills — but those skills live in people's heads and disappear when they leave.

## Solution
Elevate analyzes real call recordings, extracts mistakes, generates personalized lessons from 3 sources (world best practices + bank top performers + personal weaknesses), and runs AI roleplay practice. Manager sees who's growing, who's stuck, what to do today.

## Demo Flow
1. /ru/employee/welcome — Morning greeting screen
2. /ru/employee/review — 3 mistake cards from yesterday's calls
3. /ru/employee/practice — AI client roleplay simulation
4. /ru/employee/summary — Skill scores and daily tip
5. /ru/manager/dashboard — Team overview with signals

## Setup

npm install
cp .env.example .env.local
npm run dev

## Environment Variables

NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
ANTHROPIC_API_KEY=your_anthropic_api_key
OPENAI_API_KEY=your_openai_api_key
NEXT_PUBLIC_APP_URL=http://localhost:3000

## AI Disclosure
- Anthropic Claude claude-sonnet-4-20250514 — conversation analysis, mistake detection, lesson generation, AI client simulation
- OpenAI Whisper API — audio transcription
- next-intl — Russian and Uzbek localization

## Tech Stack
Next.js 14, TypeScript, Tailwind CSS, Framer Motion, Supabase, Vercel

## Demo Credentials
Employee view: /ru/employee/welcome
Manager view: /ru/manager/dashboard
(No auth required in MVP — uses mock data)
