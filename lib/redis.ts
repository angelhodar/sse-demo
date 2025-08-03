import { Redis } from "@upstash/redis"

export const createRedis = () => Redis.fromEnv()
