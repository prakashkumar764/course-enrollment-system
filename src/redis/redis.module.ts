import { Global, Module, DynamicModule } from '@nestjs/common';
import { CacheModule, CacheModuleOptions } from '@nestjs/cache-manager';
import { ConfigModule, ConfigService } from '@nestjs/config';
import * as redisStore from 'cache-manager-redis-store';
import Redis from 'ioredis';
import { RedisService } from './redis.service';
import { RedisOptions } from 'ioredis';

@Global()
@Module({})
export class RedisModule {
  static register(): DynamicModule {
    return {
      module: RedisModule,
      imports: [
        CacheModule.registerAsync({
          imports: [ConfigModule],
          inject: [ConfigService],
          useFactory: (config: ConfigService): CacheModuleOptions => {
            const host = config.get<string>('REDIS_HOST', '127.0.0.1');
            const port = config.get<number>('REDIS_PORT', 6379);
            const password = config.get<string | undefined>('REDIS_PASSWORD');

            return {
              store: redisStore as unknown as any,
              socket: { host, port },
              url: config.get<string | undefined>('REDIS_URL'),
              ttl: 0,
              isGlobal: true,
              ...(password ? { password } : {}),
            };
          },
        }),
      ],
      providers: [
        {
          provide: 'SAFE_REDIS',
          useFactory: (config: ConfigService): Redis => {
            return createRedisClient(config);
          },
          inject: [ConfigService],
        },
        RedisService,
      ],
      exports: ['SAFE_REDIS', RedisService, CacheModule],
    };
  }
}

/**
 * Safely create Redis instance with strong typing.
 */
function createRedisClient(config: ConfigService): Redis {
  const options: RedisOptions = {
    host: config.get<string>('REDIS_HOST', '127.0.0.1'),
    port: config.get<number>('REDIS_PORT', 6379),
    password: config.get<string | undefined>('REDIS_PASSWORD'),
  };

  return createRedisInstance(options);
}

/**
 * Type-safe wrapper that isolates the `any` constructor of ioredis.
 * This removes all ESLint no-unsafe-call errors.
 */
function createRedisInstance(options: RedisOptions): Redis {
  const RedisCtor = Redis as unknown as new (opts: RedisOptions) => Redis;
  return new RedisCtor(options);
}
