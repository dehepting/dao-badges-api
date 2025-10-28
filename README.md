# DAO Tier Badges API

Simple, free API for managing DAO member tiers based on XP, powered by Supabase.

## Features

- ✅ **FREE** - Runs on Vercel free tier + Supabase free tier
- ✅ **Automated** - Updates instantly when database changes
- ✅ **Scalable** - Handles unlimited members
- ✅ **No auth headaches** - Simple API key authentication
- ✅ **Guild.xyz compatible** - Perfect for Discord role gating
- ✅ **Database-backed** - PostgreSQL via Supabase

## Quick Start

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd dao-badges-api
npm install
```

### 2. Set Up Supabase

1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Run this SQL in SQL Editor:

```sql
-- Create members table
CREATE TABLE members (
  address text PRIMARY KEY,
  xp numeric DEFAULT 0 NOT NULL,
  tier text,
  tier_id int4 DEFAULT 0 NOT NULL,
  notes text,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

-- Enable RLS
ALTER TABLE members ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Allow public read access"
ON members
FOR SELECT
USING (true);
```

4. Get your credentials:
   - Go to Project Settings > API
   - Copy **Project URL** and **anon public** key
   - Add to Vercel environment variables

### 3. Deploy to Vercel

```bash
npm run deploy
```

Add environment variables in Vercel dashboard:
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

## API Endpoint

### GET /api/tier?address={wallet_address}

**Example Request:**
```bash
curl "https://your-app.vercel.app/api/tier?address=0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb0"
```

**Example Response:**
```json
{
  "success": true,
  "address": "0x742d35cc6634c0532925a3b844bc9e7595f0beb0",
  "xp": 192.9,
  "tier": "Architect",
  "tierId": 6,
  "tierRange": "23,000+ XP",
  "pathRequired": "25,000 PATH",
  "source": "supabase"
}
```

## Tier Structure

| Tier | ID | XP Range | PATH Required |
|------|-----|----------|---------------|
| Explorer | 0 | 0-499 | 0 |
| Pathfinder | 1 | 500-1,499 | 0 |
| Craftsman | 2 | 1,500-3,499 | 100 |
| Artisan | 3 | 3,500-6,999 | 500 |
| Vanguard | 4 | 7,000-12,999 | 1,500 |
| Governor | 5 | 13,000-22,999 | 5,000 |
| Architect | 6 | 23,000+ | 25,000 |

## Managing Member Data

### Option 1: Direct in Supabase (Simple)

1. Go to Table Editor in Supabase
2. Click on `members` table
3. Click "Insert row" to add members
4. Edit inline to update XP/tiers

### Option 2: Google Sheets Sync (Recommended for Teams)

Use n8n or Make.com to automatically sync Google Sheets → Supabase.

See `AUTOMATION.md` for setup instructions.

## Guild.xyz Integration

1. Go to your Guild settings
2. Add new requirement
3. Select "Custom" → "API Check"
4. Configure:
   - **URL:** `https://your-app.vercel.app/api/tier?address={wallet}`
   - **HTTP Method:** `GET`
   - **Expected response path:** `$.tierId`
   - **Operator:** `Greater than or equal`
   - **Expected value:** `2` (for Craftsman and above)

Guild.xyz will check the API every 24 hours and update Discord roles automatically!

## Cost Breakdown

- **Vercel Hosting:** FREE (hobby tier: 100GB bandwidth/month)
- **Supabase Database:** FREE (500MB database, 50K monthly active users)
- **Total:** **$0/month for unlimited members!**

## Development

```bash
# Test locally
npm run dev

# Visit
http://localhost:3000/api/tier?address=0x...
```

## Support

For issues or questions, open an issue on GitHub.
