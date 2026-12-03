import 'dotenv/config'; // reads the .env file and puts its value into process.env
import { z } from 'zod';

const envSchema = z.object({
    // values from .env are always text, so it force "3000" into the number 3000
    PORT: z.coerce.number().default(3000),
});

export const env = envSchema.parse(process.env);