import { z } from 'zod';

export const applicantRegisterSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters').max(100),
  email: z.string().email('Enter a valid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Include at least one uppercase letter')
    .regex(/[0-9]/, 'Include at least one number'),
  country: z.string().min(2, 'Select your country of residence'),
  accountType: z.literal('USER').default('USER')
});

export const companyRegisterSchema = z.object({
  companyName: z.string().min(2, 'Organization name is required').max(120),
  officialEmail: z.string().email('Enter an official organization email'),
  website: z.string().url('Enter a valid https:// website URL'),
  country: z.string().min(2, 'Select headquarters country'),
  city: z.string().min(2, 'Enter headquarters city').optional().default(''),
  industry: z.string().min(2, 'Select your industry sector'),
  description: z.string().min(20, 'Provide a concise organization overview (20+ chars)').max(1500),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Include at least one uppercase letter')
    .regex(/[0-9]/, 'Include at least one number')
});

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required')
});

export const opportunityInputSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters').max(160),
  type: z.enum([
    'INTERNATIONAL_JOB',
    'REMOTE_JOB',
    'INTERNATIONAL_INTERNSHIP',
    'FULLY_FUNDED_SCHOLARSHIP',
    'UNDERGRADUATE_SCHOLARSHIP',
    'MASTERS_SCHOLARSHIP',
    'PHD_SCHOLARSHIP',
    'EXCHANGE_PROGRAM',
    'FREE_CERTIFICATION',
    'FREE_COURSE',
    'FELLOWSHIP',
    'TRAINING_PROGRAM'
  ]),
  organizationName: z.string().min(2).max(120).optional(),
  country: z.string().min(2, 'Country is required'),
  city: z.string().min(2, 'City or location is required'),
  workMode: z.enum(['ON_SITE', 'REMOTE', 'HYBRID']),
  fundingType: z.enum([
    'FULLY_FUNDED',
    'PARTIALLY_FUNDED',
    'PAID_SALARY',
    'PAID_STIPEND',
    'FREE_ACCESS',
    'SELF_FUNDED'
  ]),
  compensationText: z.string().min(2, 'Provide salary, stipend, or funding coverage details'),
  salaryMin: z.number().nullable().optional(),
  salaryMax: z.number().nullable().optional(),
  currency: z.string().default('USD'),
  duration: z.string().min(2, 'Specify duration or employment term'),
  deadline: z.string().min(8, 'Valid application deadline is required'),
  applicationMethod: z.enum(['EXTERNAL', 'INTERNAL']),
  externalUrl: z.string().url('Valid official URL required').nullable().optional(),
  requiredDegree: z.enum(['ANY', 'HIGH_SCHOOL', 'BACHELORS', 'MASTERS', 'PHD']).default('BACHELORS'),
  minimumGpa: z.number().min(0).max(4.0).nullable().optional(),
  eligibleNationalities: z.string().default('ALL'),
  minExperienceYears: z.number().min(0).max(30).default(0),
  fieldOfStudy: z.string().default('ALL'),
  summary: z.string().min(20, 'Summary should be at least 20 characters').max(500),
  description: z.string().min(40, 'Detailed description is required'),
  responsibilities: z.array(z.string()).default([]),
  eligibility: z.array(z.string()).default([]),
  benefits: z.array(z.string()).default([]),
  requiredDocuments: z.array(z.string()).default([]),
  applicationInstructions: z.string().min(10, 'Provide clear application instructions'),
  skills: z.array(z.string()).default([]),
  mandatorySkills: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  isFeatured: z.boolean().optional().default(false)
});

export const internalApplicationSchema = z.object({
  coverLetter: z.string().min(30, 'Cover statement must be at least 30 characters').max(4000),
  cvVersionId: z.string().optional(),
  documents: z
    .array(
      z.object({
        fileName: z.string().min(1).max(180),
        fileType: z.enum(['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']),
        fileSize: z.number().max(5 * 1024 * 1024, 'Each document must be under 5MB')
      })
    )
    .max(5)
    .default([])
});

export const reportOpportunitySchema = z.object({
  reason: z.enum([
    'EXPIRED_LISTING',
    'INACCURATE_FUNDING_OR_SALARY',
    'SUSPICIOUS_OR_FRAUDULENT',
    'BROKEN_OFFICIAL_LINK',
    'DUPLICATE_OPPORTUNITY'
  ]),
  details: z.string().min(10, 'Please share brief verification details (10+ characters)').max(1000)
});

export const newsletterSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  country: z.string().optional().default('Global'),
  interests: z.string().optional().default('All Opportunities')
});

export const paidProjectInputSchema = z.object({
  title: z.string().min(8, 'Project title must be at least 8 characters').max(160),
  summary: z.string().min(25, 'Project summary must be at least 25 characters').max(400),
  description: z.string().min(80, 'Add a detailed project scope (at least 80 characters)').max(12000),
  category: z.string().min(2).max(80),
  budgetType: z.enum(['FIXED', 'HOURLY']),
  budgetMin: z.number().positive().max(1_000_000_000),
  budgetMax: z.number().positive().max(1_000_000_000),
  currency: z.string().regex(/^[A-Z]{3}$/, 'Use a 3-letter currency code').default('USD'),
  duration: z.string().min(2).max(80),
  deadline: z.string().datetime().nullable().optional(),
  skills: z.array(z.string().min(1).max(40)).min(1).max(12)
}).refine((value) => value.budgetMax >= value.budgetMin, {
  message: 'Maximum budget must be greater than or equal to minimum budget.',
  path: ['budgetMax']
});

export const projectProposalSchema = z.object({
  coverLetter: z.string().min(50, 'Proposal must be at least 50 characters').max(5000),
  bidAmount: z.number().positive().max(1_000_000_000),
  deliveryDays: z.number().int().min(1).max(3650)
});
