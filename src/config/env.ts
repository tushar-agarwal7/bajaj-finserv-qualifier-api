import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
    PORT: z.string().default('3000'),
    GEMINI_API_KEY: z.string().optional(),
    EMAIL: z.string().default('tushar1543.be23@chitkarauniversity.edu.in'),
});

export const env = envSchema.parse(process.env);
