# Jipange 🇰🇪 - Location-Based Dating for Kenya

Connect with people near you across Kenya's 47 counties.

## Features
- User registration & profiles (photos, bio, interests, age, tribe, religion)
- GPS / county-based discovery
- Swipe, like, match
- Real-time chat (Supabase Realtime or Stream)
- Safety / report system
- Premium features via M-Pesa (Daraja API)
- Modes: Student, Professional, Church, General
- Sheng-friendly UI

## Tech Stack
- **Frontend**: Next.js 14 (App Router) + Tailwind CSS
- **Backend / Auth / DB**: Supabase (PostgreSQL + Auth + Storage + Realtime)
- **Hosting**: Netlify
- **Location**: Browser Geolocation API + county filters
- **Payments**: Safaricom M-Pesa Daraja API (STK Push)

## Quick Start

1. Clone the repo
   ```bash
   git clone https://github.com/gachiesamuel14/jipange-dating.git
   cd jipange-dating
   npm install
   ```

2. Create a free Supabase project at [supabase.com](https://supabase.com)
   - Run the SQL in `supabase/schema.sql` in the SQL Editor
   - Copy your Project URL and anon key

3. Create `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

4. Run locally:
   ```bash
   npm run dev
   ```

5. Deploy to Netlify:
   - Connect this GitHub repo to a new Netlify site
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Add the env vars in Netlify dashboard

## Next Steps to Build Full App
- Implement Supabase auth pages (`/login`, `/signup`)
- Profile setup form with photo upload (Supabase Storage)
- Discovery page with geolocation + distance calculation (Haversine)
- Swipe UI component
- Chat using Supabase Realtime or Stream Chat
- M-Pesa integration for premium (unlimited likes, see who liked you, etc.)
- Report/block system

## Kenya Localization
- All 47 counties supported
- Popular towns: Nairobi, Mombasa, Kisumu, Eldoret, Nakuru, Thika, etc.
- M-Pesa for subscriptions
- Local language support (English + Sheng)

Made for connecting Kenya. ❤️
