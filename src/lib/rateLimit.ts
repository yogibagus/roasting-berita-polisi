type TokenBucket = {
  tokens: number;
  lastRefill: number; // epoch ms
};

const RATE_LIMIT_PER_HOUR = 10;
const WINDOW_MS = 60 * 60 * 1000;

// IP -> token bucket
const ipToBucket: Map<string, TokenBucket> = new Map();

function getBucket(ip: string): TokenBucket {
  let bucket = ipToBucket.get(ip);
  if (!bucket) {
    bucket = { tokens: RATE_LIMIT_PER_HOUR, lastRefill: Date.now() };
    ipToBucket.set(ip, bucket);
  }
  return bucket;
}

function refill(bucket: TokenBucket) {
  const now = Date.now();
  const elapsed = now - bucket.lastRefill;
  if (elapsed <= 0) return;

  const tokensToAdd = (elapsed / WINDOW_MS) * RATE_LIMIT_PER_HOUR;
  bucket.tokens = Math.min(RATE_LIMIT_PER_HOUR, bucket.tokens + tokensToAdd);
  bucket.lastRefill = now;
}

export function isRateLimited(ip: string): { limited: boolean; remaining: number; resetMs: number } {
  const bucket = getBucket(ip);
  refill(bucket);

  if (bucket.tokens >= 1) {
    bucket.tokens -= 1;
    const remaining = Math.max(0, Math.floor(bucket.tokens));
    // next full token time
    const resetMs = Math.ceil(((1 - (bucket.tokens % 1)) / RATE_LIMIT_PER_HOUR) * WINDOW_MS);
    return { limited: false, remaining, resetMs };
  }

  // time until next token
  const resetMs = Math.ceil(((1 - (bucket.tokens % 1)) / RATE_LIMIT_PER_HOUR) * WINDOW_MS);
  return { limited: true, remaining: 0, resetMs };
}

export const RATE_LIMIT = {
  limit: RATE_LIMIT_PER_HOUR,
  windowMs: WINDOW_MS,
};
