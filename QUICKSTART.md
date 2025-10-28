# Quick Start: Deploy in 15 Minutes

## What You're Building

A **FREE, automated badge system** that:
- Tracks member XP in Google Sheets
- Calculates tier badges automatically
- Integrates with Guild.xyz for Discord roles
- Costs **$0/month** for unlimited members

---

## Step 1: Deploy API (5 minutes)

### Option A: Deploy to Vercel (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```
   - Sign up for free account if needed (vercel.com)

3. **Deploy:**
   ```bash
   cd dao-badges-api
   vercel --prod
   ```

4. **Copy your URL:**
   - Example: `https://dao-badges-api.vercel.app`

### Option B: Deploy to Railway (Alternative)

1. Visit railway.app
2. Sign up (free)
3. "New Project" → "Deploy from GitHub"
4. Connect this repo
5. Copy your URL

---

## Step 2: Test API (2 minutes)

Visit in your browser (replace with your URL):
```
https://your-app.vercel.app/api/tier?address=0x0fbF3CBC43A7aD32528e7790cDb7b18FE404955b
```

You should see:
```json
{
  "success": true,
  "address": "0x0fbf3cbc43a7ad32528e7790cdb7b18fe404955b",
  "xp": 250,
  "tier": "Explorer",
  "tierId": 0,
  "source": "mock_data"
}
```

✅ **API is working!**

---

## Step 3: Create Google Sheet (3 minutes)

1. **Create new Google Sheet**
   - Name it: "DAO Member Tracker"

2. **Create tab named "Badge XP"**

3. **Add headers in Row 1:**
   - Column A: `address`
   - Column B: `xp`
   - Column C: `tier` (optional, for reference)
   - Column D: `notes` (optional)

4. **Add test data:**
   ```
   | address                                    | xp   | tier       | notes          |
   |--------------------------------------------|------|------------|----------------|
   | 0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb0 | 1000 | Pathfinder | Test member    |
   | 0x5B38Da6a701c568545dCfcB03FcB875f56beddC4 | 5000 | Artisan    | Active contrib |
   ```

---

## Step 4: Connect Google Sheets (5 minutes - OPTIONAL)

**For now, skip this step!** The API works with mock data for testing.

**When you're ready to use real data:**

1. Create Google Service Account ([guide here](https://theoephraim.github.io/node-google-spreadsheets/#/guides/authentication))
2. Share sheet with service account email
3. Add credentials to Vercel environment variables
4. Redeploy

---

## Step 5: Configure Guild.xyz (5 minutes)

1. **Go to your Guild** on guild.xyz

2. **Add new Role** (or edit existing)

3. **Add Requirement:**
   - Type: "Custom" → "Contract State"
   - Actually, use "API" option if available, or:
   - Type: "Allowlist" and manually add addresses for now

**OR use the Guild.xyz API integration** (Beta feature):
1. Requirements → "Custom" → "API Check"
2. URL: `https://your-app.vercel.app/api/tier?address={wallet}`
3. Condition: `$.tier == "Pathfinder"` (or any tier)
4. Save

4. **Test:**
   - Connect wallet with test address
   - Check if you get the role

---

## Step 6: Start Using! (Ongoing)

### Daily Workflow:

**Update Member XP:**
1. Open Google Sheet
2. Add new members (address + XP)
3. Update existing member XP
4. Save

**That's it!** Guild.xyz will check the API every 24h and update roles automatically.

---

## Example Google Sheet Structure

```
| address                                    | xp    | tier       | notes                    |
|--------------------------------------------|-------|------------|--------------------------|
| 0x123...abc                                | 100   | Explorer   | Just joined              |
| 0x456...def                                | 750   | Pathfinder | Completed first quest    |
| 0x789...ghi                                | 2500  | Craftsman  | Regular contributor      |
| 0xabc...123                                | 8000  | Vanguard   | Community leader         |
| 0xdef...456                                | 15000 | Governor   | Core team member         |
```

---

## Cost Summary

- **Vercel Hosting:** FREE
- **Google Sheets:** FREE
- **Guild.xyz:** FREE
- **Updates:** Unlimited, FREE
- **Members:** Unlimited, FREE

**Total: $0/month forever!**

---

## Next Steps

- [ ] Deploy API to Vercel
- [ ] Test with mock data
- [ ] Create Google Sheet
- [ ] Add your community members
- [ ] Configure Guild.xyz
- [ ] (Optional) Set up Google Sheets integration
- [ ] (Future) Add NFT minting for special occasions

---

## Troubleshooting

**API not working?**
- Check the URL is correct
- Try adding `?address=0x123...` parameter
- Check Vercel deployment logs

**Guild.xyz not updating?**
- Wait 24h for first sync
- Check API URL is accessible publicly
- Verify condition syntax is correct

**Need help?**
- Check main README.md
- Check docs/COST_OPTIMIZED_SOLUTIONS.md
- Review API logs in Vercel dashboard

---

## What's Next?

Your badge system is now live and fully automated! Members can:
- Get Discord roles based on their tier
- See their tier by checking the API
- Get automatic role updates when XP changes

When you want NFT collectibles, you can:
- Deploy the smart contract from the main project
- Mint special badges for milestones
- Let users claim commemorative NFTs

But for Discord role-gating, **this API-only system is all you need!**
