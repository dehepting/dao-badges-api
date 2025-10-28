# n8n Automation: Google Sheets → Supabase Sync

This guide shows you how to automatically sync your Google Sheets member data to Supabase using n8n.

## Prerequisites

- Docker installed (easiest way to run n8n)
- Your Google Sheets with member data
- Supabase project credentials

## Step 1: Run n8n Locally

```bash
docker run -it --rm \
  --name n8n \
  -p 5678:5678 \
  -v ~/.n8n:/home/node/.n8n \
  n8nio/n8n
```

Open http://localhost:5678 in your browser.

## Step 2: Create New Workflow

1. Click **"New workflow"**
2. Name it: "Google Sheets to Supabase Sync"

## Step 3: Add Google Sheets Trigger

1. Click the **"+"** button to add a node
2. Search for **"Google Sheets Trigger"**
3. Click to add it
4. Configure:
   - **Trigger On:** Row Added/Updated
   - **Sheet:** Select your Google Sheets document
   - **Sheet Name:** "Summary" (or your sheet tab name)
5. **Authenticate with Google** (follow the OAuth flow)
6. Click **"Execute Node"** to test

## Step 4: Add Supabase Node

1. Click the **"+"** button after Google Sheets node
2. Search for **"HTTP Request"** (we'll use this for Supabase)
3. Configure:
   - **Method:** POST
   - **URL:** `https://vmhbmobnkwuoyeowggyu.supabase.co/rest/v1/members`
   - **Authentication:** Generic Credential Type
     - **Name:** Supabase Auth
     - **Header Auth Name:** `apikey`
     - **Header Auth Value:** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZtaGJtb2Jua3d1b3llb3dnZ3l1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE2NTAxOTIsImV4cCI6MjA3NzIyNjE5Mn0.p2A8fU7kiE27KrpGIU07pVjlHkhCturhRVLfGZyTBho`
   - **Headers:**
     - Add Header: `Content-Type` = `application/json`
     - Add Header: `Prefer` = `resolution=merge-duplicates`
     - Add Header: `Authorization` = `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZtaGJtb2Jua3d1b3llb3dnZ3l1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE2NTAxOTIsImV4cCI6MjA3NzIyNjE5Mn0.p2A8fU7kiE27KrpGIU07pVjlHkhCturhRVLfGZyTBho`
   - **Body:** JSON
   - **JSON Body:**
   ```json
   {
     "address": "={{ $json.Wallet_Address }}",
     "xp": "={{ $json.XP_Lifetime }}",
     "tier": "={{ $json.Role_Tier }}",
     "tier_id": "={{ $json.TierID }}",
     "notes": "={{ $json.Member_ID }} - {{ $json.Discord_ID }} - {{ $json.X_Handle }}"
   }
   ```

## Step 5: Map Your Google Sheets Columns

Adjust the JSON body to match your exact column names:

**Your Google Sheet Columns:**
- `Member_ID`
- `Discord_ID`
- `X_Handle`
- `Role / Tier` → maps to `tier`
- `TierID` → maps to `tier_id`
- `Wallet / Address` → maps to `address`
- `XP_Lifetime` → maps to `xp`

**Update the JSON body in Step 4 to:**
```json
{
  "address": "={{ $json['Wallet / Address'] }}",
  "xp": "={{ $json.XP_Lifetime }}",
  "tier": "={{ $json['Role / Tier'] }}",
  "tier_id": "={{ $json.TierID }}",
  "notes": "={{ $json.Member_ID }} - {{ $json.Discord_ID }} - {{ $json.X_Handle }}"
}
```

## Step 6: Activate Workflow

1. Click **"Save"** at the top right
2. Toggle **"Active"** switch to ON
3. The workflow will now run automatically whenever your Google Sheet is updated!

## Alternative: Scheduled Sync

Instead of triggering on every row change, you can run a full sync every X minutes:

1. Replace Google Sheets Trigger with **"Schedule Trigger"**
2. Set interval (e.g., every 15 minutes)
3. Add **"Google Sheets"** node (not trigger) to read all rows
4. Add **"Loop Over Items"** node
5. Add HTTP Request node (same as Step 4)

## Testing

1. Update a row in your Google Sheet
2. Check n8n execution log (click "Executions" in sidebar)
3. Verify data appears in Supabase Table Editor

## Troubleshooting

**Error: "Duplicate key value"**
- Solution: Add `Prefer: resolution=merge-duplicates` header (already in Step 4)

**Error: "Authentication required"**
- Solution: Check that Authorization header has your Supabase anon key

**Workflow not triggering:**
- Solution: Make sure workflow is "Active" and Google Sheets webhook is connected

## Production Deployment

For production, run n8n on a server:

**Option 1: Railway.app**
- Free tier available
- One-click n8n deployment
- Visit: https://railway.app

**Option 2: Render.com**
- Free tier available
- Docker deployment
- Visit: https://render.com

**Option 3: Your own VPS**
```bash
docker run -d \
  --name n8n \
  -p 5678:5678 \
  -v ~/.n8n:/home/node/.n8n \
  --restart unless-stopped \
  n8nio/n8n
```

---

## Summary

Once set up, your workflow is:

1. Team updates Google Sheets (easy, familiar interface)
2. n8n detects change and pushes to Supabase
3. Guild.xyz reads from your API (which reads from Supabase)
4. Discord roles update automatically

**Total delay:** ~1-5 minutes from sheet update to Discord role change!
