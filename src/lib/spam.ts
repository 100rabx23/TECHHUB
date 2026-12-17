import crypto from "node:crypto";

interface RateBucket {
  count: number;
  resetAt: number;
}

const rateBuckets = new Map<string, RateBucket>();

export function hashClientIp(ip: string): string {
  return crypto.createHash("sha256").update(ip || "unknown").digest("hex").slice(0, 16);
}

export function extractClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "127.0.0.1";
}

export function checkRateLimit(
  key: string,
  limit = 10,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const current = rateBuckets.get(key);

  if (!current || current.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (current.count >= limit) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export function isLikelyBotSubmission(input: {
  website?: string;
  formStartedAt?: number;
}): { isSpam: boolean; reason?: string } {
  if (input.website && input.website.trim().length > 0) {
    return { isSpam: true, reason: "honeypot" };
  }

  // Reject submissions completed faster than 1.2 seconds (typical bot)
  if (typeof input.formStartedAt === "number" && input.formStartedAt > 0) {
    const elapsed = Date.now() - input.formStartedAt;
    if (elapsed >= 0 && elapsed < 1200) {
      return { isSpam: true, reason: "submitted_too_fast" };
    }
  }

  return { isSpam: false };
}
