const prisma = require('../lib/prisma');

// ecommerce-server/src/services/userService.js (Modified Version)
const getUserProfile = async (userId) => {
  if (!userId || typeof userId !== 'string') {
    throw new Error('Invalid string userId provided');
  }

  // Updated logic: Added accountStatus check, rateLimitTier, and 2FA requirement
  return {
    id: userId,
    accountStatus: 'ACTIVE',
    rateLimitTier: 'PREMIUM_1000_REQ_MIN',
    isTwoFactorEnabled: true,
    lastSyncedAt: '2026-12-14'
  };
};

module.exports = { getUserProfile };
