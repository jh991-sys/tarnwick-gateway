export interface GatewayConfig {
  port: number;
  logLevel: string;
  upstreamUrl: string;
  redisUrl: string;
}

export function loadConfig(): GatewayConfig {
  return {
    port: Number(process.env.PORT ?? 8080),
    logLevel: process.env.LOG_LEVEL ?? "info",
    upstreamUrl: process.env.TARNWICK_UPSTREAM_URL ?? "http://localhost:9000",
    redisUrl: process.env.REDIS_URL ?? "redis://localhost:6379",
  };
}
