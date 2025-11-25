// import Redis from 'ioredis';
// import type { SafeRedis } from './safe-redis.types';

// export function createSafeRedisClient(redis: Redis): SafeRedis {
//   return {
//     get: (key) => redis.get(key),
//     set: (key, value) => redis.set(key, value),
//     del: (...keys) => redis.del(...keys),
//     exists: (key) => redis.exists(key),
//     incr: (key) => redis.incr(key),
//     expire: (key, seconds) => redis.expire(key, seconds),
//     ttl: (key) => redis.ttl(key),
//     keys: (pattern) => redis.keys(pattern),
//   };
// }
