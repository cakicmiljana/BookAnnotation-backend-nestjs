// Requests allowed per minute, used with @Throttle() and UserThrottlerGuard.
const ONE_MINUTE = 60_000;

// per IP address: slows down password guessing
export const AUTH_RATE_LIMIT = { default: { limit: 5, ttl: ONE_MINUTE } };
// per user: each upload stores and indexes a book
export const UPLOAD_RATE_LIMIT = { default: { limit: 10, ttl: ONE_MINUTE } };
// per user: each semantic search calls the embedding provider
export const SEMANTIC_SEARCH_RATE_LIMIT = {
  default: { limit: 30, ttl: ONE_MINUTE },
};
// per user: each analysis calls the language model, which costs money
export const ANALYSIS_RATE_LIMIT = { default: { limit: 10, ttl: ONE_MINUTE } };
