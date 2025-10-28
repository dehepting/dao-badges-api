# DAO Badges API - Setup Complete! 🎉

## What You Have Now

✅ **Working API:** https://dao-badges-api.vercel.app/api/tier?address={wallet}
✅ **Supabase Database:** 2 members loaded
✅ **Guild.xyz Ready:** Configured for Discord role automation
✅ **Codebase Clean:** Ready for GitHub (no secrets exposed)

---

## Guild.xyz Configuration

Copy/paste this into Guild.xyz:

**URL:**
```
https://dao-badges-api.vercel.app/api/tier?address={wallet}
```

**HTTP Method:** `GET`

**Validation (for Craftsman+ tier):**
- Response path: `$.tierId`
- Operator: `Greater than or equal`
- Expected value: `2`

Change the value to check different tiers:
- `1` = Pathfinder+
- `2` = Craftsman+
- `3` = Artisan+
- `4` = Vanguard+
- `5` = Governor+
- `6` = Architect only

---

## Managing Members

### Current Setup (Manual)
1. Go to Supabase Table Editor
2. Click on `members` table
3. Insert/edit rows directly

### Automated Setup (Recommended)
Follow `N8N_AUTOMATION.md` to set up Google Sheets → Supabase sync.

---

## Testing Your API

```bash
# Test your wallet
curl "https://dao-badges-api.vercel.app/api/tier?address=0x0fbF3CBC43A7aD32528e7790cDb7b18FE404955b"

# Test second member
curl "https://dao-badges-api.vercel.app/api/tier?address=0x3546f13f74a4fc0fc45032ed12b2bc9ac692e032"
```

---

## Next Steps

1. **Test Guild.xyz Integration**
   - Add the API requirement to your Guild
   - Test with your wallet address
   - Verify Discord role is assigned

2. **Set Up n8n Automation** (Optional)
   - Follow `N8N_AUTOMATION.md`
   - Keep using Google Sheets for easy editing
   - Auto-sync to Supabase

3. **Add More Members**
   - Either in Supabase Table Editor
   - Or via Google Sheets (once automation is set up)

4. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: DAO Badges API with Supabase"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

---

## Important Credentials

**Stored in Vercel (safe):**
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

**Not in GitHub (by design):**
- Google Service Account JSON files (deleted)
- `.env` files (gitignored)
- Supabase keys (in Vercel only)

Your `.gitignore` is configured to keep secrets safe!

---

## Support

- **API Issues:** Check Vercel logs: `vercel logs`
- **Database Issues:** Check Supabase logs in dashboard
- **Guild.xyz Issues:** Test API manually first to ensure it returns correct data

---

## Cost

**$0/month** for:
- Unlimited members
- Unlimited API calls (within Vercel's generous free tier)
- 500MB Supabase storage
- Auto-updating Discord roles via Guild.xyz

---

Enjoy your automated DAO tier system! 🚀
