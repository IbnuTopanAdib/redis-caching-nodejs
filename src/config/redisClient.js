import Redis from "ioredis";
import { REDIS_HOST, REDIS_PORT, REDIS_PASSWORD } from "./env.js";

const redis = new Redis({
  host: REDIS_HOST,
  port: REDIS_PORT,
  password: REDIS_PASSWORD,
  db: 0,
  reconnectOnError: (err) => {
    console.error("[Redis reconnectOnError]", err);
    return true;
  },
});

redis.on("connect", () => console.log("redis connected"));
redis.on("error", (error) => console.log(error));

export default redis;