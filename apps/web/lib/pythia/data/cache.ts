/**
 * Caching Layer
 * In-memory cache for external API responses to minimize network calls
 */

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  expiresAt: number;
}

class DataCache {
  private cache: Map<string, CacheEntry<any>> = new Map();

  /**
   * Get cached data if it exists and hasn't expired
   */
  get<T>(key: string): T | null {
    const entry = this.cache.get(key);

    if (!entry) {
      return null;
    }

    // Check if expired
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return null;
    }

    return entry.data as T;
  }

  /**
   * Set cached data with TTL in milliseconds
   */
  set<T>(key: string, data: T, ttlMs: number): void {
    const entry: CacheEntry<T> = {
      data,
      timestamp: Date.now(),
      expiresAt: Date.now() + ttlMs,
    };

    this.cache.set(key, entry);
  }

  /**
   * Clear specific cache entry
   */
  delete(key: string): void {
    this.cache.delete(key);
  }

  /**
   * Clear all cache entries
   */
  clear(): void {
    this.cache.clear();
  }

  /**
   * Clear expired entries
   */
  clearExpired(): void {
    const now = Date.now();
    const keysToDelete: string[] = [];

    for (const [key, entry] of this.cache.entries()) {
      if (now > entry.expiresAt) {
        keysToDelete.push(key);
      }
    }

    for (const key of keysToDelete) {
      this.cache.delete(key);
    }
  }

  /**
   * Get cache size
   */
  size(): number {
    return this.cache.size;
  }

  /**
   * Get cache statistics
   */
  stats(): { size: number; entries: Array<{ key: string; age: number; ttl: number }> } {
    const now = Date.now();
    const entries = Array.from(this.cache.entries()).map(([key, entry]) => ({
      key,
      age: now - entry.timestamp,
      ttl: entry.expiresAt - now,
    }));

    return {
      size: this.cache.size,
      entries,
    };
  }
}

// Singleton instance
const cache = new DataCache();

// Periodically clear expired entries (every 5 minutes)
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    cache.clearExpired();
  }, 5 * 60 * 1000);
}

// Cache TTL constants (in milliseconds)
export const CacheTTL = {
  SCHEDULE: 60 * 60 * 1000, // 1 hour - schedules don't change often
  ODDS: 5 * 60 * 1000, // 5 minutes - odds change frequently
  STATS: 24 * 60 * 60 * 1000, // 24 hours - stats update daily
  GAME_DETAIL: 10 * 60 * 1000, // 10 minutes - game analysis
} as const;

/**
 * Generate cache key for schedules
 */
export function getScheduleCacheKey(date: string, league: "nfl" | "cfb" | "all"): string {
  return `schedule:${league}:${date}`;
}

/**
 * Generate cache key for odds
 */
export function getOddsCacheKey(
  league: "nfl" | "cfb",
  homeTeam: string,
  awayTeam: string,
  date: string
): string {
  const normalizedHome = homeTeam.toLowerCase().replace(/\s+/g, "-");
  const normalizedAway = awayTeam.toLowerCase().replace(/\s+/g, "-");
  return `odds:${league}:${normalizedHome}:${normalizedAway}:${date}`;
}

/**
 * Generate cache key for team stats
 */
export function getStatsCacheKey(league: "nfl" | "cfb", teamId: string, season: number): string {
  return `stats:${league}:${teamId}:${season}`;
}

/**
 * Generate cache key for game detail
 */
export function getGameDetailCacheKey(gameId: string): string {
  return `game:${gameId}`;
}

export default cache;
