import { z } from 'zod';

const egyptianPhoneRegex = /^01[0125][0-9]{8}$/;
const nationalIdRegex = /^[0-9]{14}$/;

export const accountStatusSchema = z.enum([
  'PENDING_ADMIN_APPROVAL',
  'APPROVED',
  'REJECTED',
  'SUSPENDED',
]);

export const userRoleSchema = z.enum(['RESEARCHER', 'ADMIN', 'SUPERVISOR','MEMBER']);

// 1. Query Params Schema (GET /users)
export const getAllUsersQuerySchema = z.object({
  page: z.coerce.number().int().min(1, 'Page must be at least 1').optional(),
  limit: z.coerce
    .number()
    .int()
    .min(1, 'Limit must be at least 1')
    .max(100, 'Limit cannot exceed 100')
    .optional(),
  role: z.enum(['ADMIN', 'SUPERVISOR', 'RESEARCHER', 'USER']).optional(),
  status: accountStatusSchema.optional(),
  searchTerm: z.string().trim().optional(),
});

// 2. Update User By ID Schema (PATCH /users/:id)
export const updateUserByIdSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(3, 'Full name must be at least 3 characters long')
      .max(100)
      .optional(),
    phone: z
      .string()
      .trim()
      .regex(
        egyptianPhoneRegex,
        'Please enter a valid Egyptian phone number (11 digits starting with 01)'
      )
      .optional(),
    nationalId: z
      .string()
      .trim()
      .regex(nationalIdRegex, 'National ID must be exactly 14 digits')
      .optional(),
    jobTitle: z
      .string()
      .trim()
      .min(2, 'Job title must be at least 2 characters long')
      .max(100)
      .optional(),
    role: userRoleSchema.optional(),
  })
  .refine(
    (data) =>
      data.fullName !== undefined ||
      data.phone !== undefined ||
      data.nationalId !== undefined ||
      data.jobTitle !== undefined ||
      data.role !== undefined,
    {
      message: 'At least one field must be provided for update',
    }
  );

// 3. Update User Status Schema (PATCH /users/:id/status)
export const updateUserStatusSchema = z.object({
  status: accountStatusSchema,
});

// ================= Inferred DTO Types =================
export type GetAllUsersQueryInput = z.infer<typeof getAllUsersQuerySchema>;
export type UpdateUserByIdInput = z.infer<typeof updateUserByIdSchema>;
export type UpdateUserStatusInput = z.infer<typeof updateUserStatusSchema>;