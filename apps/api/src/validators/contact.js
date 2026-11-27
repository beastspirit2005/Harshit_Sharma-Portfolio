import { z } from 'zod';

export const contactSchema = z.object({
  name: z
    .string({ required_error: 'name is required' })
    .trim()
    .min(1, 'name must not be empty')
    .max(100, 'name must be 100 characters or fewer'),

  email: z
    .string({ required_error: 'email is required' })
    .trim()
    .email('email must be a valid email address')
    .max(254, 'email must be 254 characters or fewer'),

  subject: z
    .string()
    .trim()
    .max(200, 'subject must be 200 characters or fewer')
    .optional()
    .default(''),

  message: z
    .string({ required_error: 'message is required' })
    .trim()
    .min(10, 'message must be at least 10 characters')
    .max(5000, 'message must be 5 000 characters or fewer'),

  /* Hidden honeypot field — genuine browsers leave this blank */
  website: z.string().max(200).optional().default(''),
});
