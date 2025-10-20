import { config } from "dotenv";

config();

export const {
    PORT,
    NODE_ENV,
    REDIS_HOST,
    REDIS_PORT,
    REDIS_PASSWORD
} = process.env