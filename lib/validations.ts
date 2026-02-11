import { z } from 'zod';

// Phone number validation for Indian format (10 digits)
const phoneRegex = /^[6-9]\d{9}$/;

export const leadFormSchema = z.object({
    name: z.string()
        .min(2, 'Name must be at least 2 characters')
        .max(100, 'Name must be less than 100 characters'),

    phone: z.string()
        .regex(phoneRegex, 'Please enter a valid 10-digit Indian mobile number'),

    email: z.string()
        .email('Please enter a valid email address'),

    city: z.string()
        .min(2, 'City is required')
        .max(50, 'City must be less than 50 characters'),

    budgetRange: z.enum(['30L - 50L', '50L - 1Cr', '1Cr - 2Cr', '2Cr+'], {
        message: 'Please select a budget range',
    }),

    projectType: z.enum(['Villa', 'Luxury Apartment', 'Full Home Renovation', 'Commercial Space'], {
        message: 'Please select a project type',
    }),

    message: z.string()
        .max(500, 'Message must be less than 500 characters')
        .optional(),
});

export type LeadFormData = z.infer<typeof leadFormSchema>;
