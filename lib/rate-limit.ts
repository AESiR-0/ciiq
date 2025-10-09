import { NextRequest } from "next/server";

interface RateLimitOptions {
  interval: number; // Time window in milliseconds
  uniqueTokenPerInterval: number; // Max unique tokens per interval
}

interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
}

// Simple in-memory rate limiter
// In production, use Redis or a proper rate limiting service
const cache = new Map<string, { count: number; resetTime: number }>();

export function rateLimit(options: RateLimitOptions) {
  return {
    async check(
      request: NextRequest,
      limit: number,
      token: string
    ): Promise<RateLimitResult> {
      const key = `${token}:${getClientIP(request)}`;
      const now = Date.now();
      const windowStart = now - options.interval;

      // Clean up expired entries
      for (const [k, v] of cache.entries()) {
        if (v.resetTime < now) {
          cache.delete(k);
        }
      }

      // Get or create entry for this key
      let entry = cache.get(key);
      if (!entry || entry.resetTime < now) {
        entry = {
          count: 0,
          resetTime: now + options.interval
        };
        cache.set(key, entry);
      }

      // Check if limit exceeded
      if (entry.count >= limit) {
        return {
          success: false,
          limit,
          remaining: Math.max(0, limit - entry.count),
          reset: entry.resetTime
        };
      }

      // Increment counter
      entry.count++;
      cache.set(key, entry);

      return {
        success: true,
        limit,
        remaining: Math.max(0, limit - entry.count),
        reset: entry.resetTime
      };
    }
  };
}

function getClientIP(request: NextRequest): string {
  // Try to get IP from various headers
  const forwarded = request.headers.get("x-forwarded-for");
  const realIP = request.headers.get("x-real-ip");
  const cfConnectingIP = request.headers.get("cf-connecting-ip");
  
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  
  if (realIP) {
    return realIP;
  }
  
  if (cfConnectingIP) {
    return cfConnectingIP;
  }
  
  // Fallback to a default IP (in production, this should never happen)
  return "unknown";
}
