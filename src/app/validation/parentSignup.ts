import { z } from 'zod';

const zipCodeSchema = z
  .string({ required_error: 'Zip code is required' })
  .trim()
  .min(1, 'Zip code is required')
  .regex(/^\d+$/, 'Zip code must be numeric only');

const emailSchema = z
  .string({ required_error: 'Valid email is required' })
  .trim()
  .min(1, 'Valid email is required')
  .email('Valid email is required');

export const parentSignupStep2Schema = z
  .object({
    firstName: z.string().trim().min(1, 'First name is required'),
    lastName: z.string().trim().min(1, 'Last name is required'),
    email: emailSchema,
    phone: z.string().trim().min(1, 'Phone number is required'),
    phoneType: z.string().trim().min(1, 'Phone type is required'),
    plannedChildCount: z.coerce.number().min(1, 'Planned child count is required'),
    password: z
      .string()
      .min(6, 'Password must be at least 6 characters')
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).+$/,
        'Password must contain at least 1 uppercase, 1 lowercase, and 1 special character',
      ),
    confirmPassword: z.string().min(1, 'Confirm password is required'),
    street: z.string().trim().min(1, 'Street address is required'),
    unit: z.string().optional(),
    city: z.string().trim().min(1, 'City is required'),
    state: z.string().trim().min(1, 'State is required'),
    zipCode: zipCodeSchema,
    preferredLanguage: z.string().trim().min(1, 'Preferred language is required'),
    translationLanguage: z.string().trim().min(1, 'Translation language is required'),
    hasAdditionalGuardian: z.enum(['yes', 'no']),
    guardian2FirstName: z.string().optional(),
    guardian2LastName: z.string().optional(),
    guardian2Relationship: z.string().optional(),
    guardian2Email: z.string().optional(),
    guardian2Phone: z.string().optional(),
    guardian2PhoneType: z.string().optional(),
  })
  .superRefine((val, ctx) => {
    if (val.confirmPassword !== val.password) {
      ctx.addIssue({
        code: 'custom',
        path: ['confirmPassword'],
        message: 'Passwords do not match',
      });
    }
  });

export type ParentSignupStep2Values = z.infer<typeof parentSignupStep2Schema>;

