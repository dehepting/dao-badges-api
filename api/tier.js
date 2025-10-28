/**
 * DAO Tier Badges API
 * Returns user's badge tier based on XP from Supabase
 *
 * Usage: GET /api/tier?address=0x123...
 *
 * Response: {
 *   "address": "0x123...",
 *   "xp": 5000,
 *   "tier": "Artisan",
 *   "tierId": 3,
 *   "tierRange": "3,500-6,999 XP",
 *   "pathRequired": "500 PATH",
 *   "success": true
 * }
 */

import { createClient } from '@supabase/supabase-js';

// Tier definitions (matches your smart contract)
const TIERS = [
  { id: 0, name: "Explorer", minXP: 0, maxXP: 499, pathRequired: 0 },
  { id: 1, name: "Pathfinder", minXP: 500, maxXP: 1499, pathRequired: 0 },
  { id: 2, name: "Craftsman", minXP: 1500, maxXP: 3499, pathRequired: 100 },
  { id: 3, name: "Artisan", minXP: 3500, maxXP: 6999, pathRequired: 500 },
  { id: 4, name: "Vanguard", minXP: 7000, maxXP: 12999, pathRequired: 1500 },
  { id: 5, name: "Governor", minXP: 13000, maxXP: 22999, pathRequired: 5000 },
  { id: 6, name: "Architect", minXP: 23000, maxXP: Infinity, pathRequired: 25000 }
];

function getTierFromXP(xp) {
  const tier = TIERS.find(t => xp >= t.minXP && xp <= t.maxXP);
  return tier || TIERS[0]; // Default to Explorer
}

export default async function handler(req, res) {
  // Enable CORS for Guild.xyz
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { address } = req.query;

  // Validate address
  if (!address) {
    return res.status(400).json({
      success: false,
      error: "Missing 'address' parameter"
    });
  }

  if (!/^0x[a-fA-F0-9]{40}$/.test(address)) {
    return res.status(400).json({
      success: false,
      error: "Invalid Ethereum address format"
    });
  }

  try {
    // Initialize Supabase client
    const supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_ANON_KEY
    );

    // Query Supabase for the member
    const { data, error } = await supabase
      .from('members')
      .select('*')
      .ilike('address', address)
      .single();

    if (error && error.code !== 'PGRST116') {
      // PGRST116 = no rows returned (not found)
      throw error;
    }

    if (data) {
      // Member found in database
      const xp = parseFloat(data.xp) || 0;
      let tierId = data.tier_id;
      let tier = TIERS.find(t => t.id === tierId) || TIERS[0];

      return res.status(200).json({
        success: true,
        address: address.toLowerCase(),
        xp,
        tier: tier.name,
        tierId: tierId,
        tierRange: tier.maxXP === Infinity
          ? `${tier.minXP.toLocaleString()}+ XP`
          : `${tier.minXP.toLocaleString()}-${tier.maxXP.toLocaleString()} XP`,
        pathRequired: `${tier.pathRequired.toLocaleString()} PATH`,
        source: "supabase"
      });
    }

    // Member not found - return default (Explorer)
    const defaultTier = TIERS[0];
    return res.status(200).json({
      success: true,
      address: address.toLowerCase(),
      xp: 0,
      tier: defaultTier.name,
      tierId: defaultTier.id,
      tierRange: `${defaultTier.minXP.toLocaleString()}-${defaultTier.maxXP.toLocaleString()} XP`,
      pathRequired: `${defaultTier.pathRequired.toLocaleString()} PATH`,
      source: "default",
      note: "Address not found in database"
    });

  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({
      success: false,
      error: "Internal server error",
      message: error.message
    });
  }
}
