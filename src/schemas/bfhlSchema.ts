import { z } from 'zod';

export const bfhlSchema = z.object({
    fibonacci: z.number().int().nonnegative().optional(),
    prime: z.array(z.number().int()).optional(),
    lcm: z.array(z.number().int()).optional(),
    hcf: z.array(z.number().int()).optional(),
    AI: z.string().optional(),
}).strict().refine(data => {
    const keys = Object.keys(data).filter(key => data[key as keyof typeof data] !== undefined);
    return keys.length === 1;
}, {
    message: "Request must contain exactly one of: fibonacci, prime, lcm, hcf, AI",
});
