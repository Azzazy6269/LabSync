import { z } from 'zod';
import { MAX_PDF_SIZE_BYTES, MAX_PDF_SIZE_MB } from '../constants/projects.constants';

export const projectStatusSchema = z.enum([
  'PENDING_SUPERVISOR_ACKNOWLEDGEMENT',
  'PENDING_ADMIN_APPROVAL',
  'IN_PROGRESS',
  'PENDING_FINAL_APPROVAL',
  'PUBLISHED',
  'REJECTED',
]);

const pdfFileSchema = (requiredMessage: string) =>
  z
    .instanceof(File, { message: requiredMessage })
    .refine((file) => file.type === 'application/pdf', {
      message: 'Only PDF files are allowed',
    })
    .refine((file) => file.size <= MAX_PDF_SIZE_BYTES, {
      message: `File size cannot exceed ${MAX_PDF_SIZE_MB} MB`,
    });

// 1. Submit New Proposal (POST /projects)
export const submitProposalSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Title must be at least 3 characters')
    .max(255, 'Title cannot exceed 255 characters'),
  description: z
    .string()
    .trim()
    .min(10, 'Description must be at least 10 characters'),
  field: z
    .string()
    .trim()
    .min(2, 'Scientific field is required')
    .max(100),
  universityApprovalDoc: pdfFileSchema('University approval PDF is required'),
  feeReceiptDoc: pdfFileSchema('Fee receipt PDF is required'),
});

// 2. Get All Projects Query (GET /projects)
export const getAllProjectsQuerySchema = z.object({
  page: z.coerce.number().int().min(1, 'Page must be at least 1').optional(),
  limit: z.coerce
    .number()
    .int()
    .min(1, 'Limit must be at least 1')
    .max(100, 'Limit cannot exceed 100')
    .optional(),
  status: projectStatusSchema.optional(),
  search: z.string().trim().optional(),
  field: z.string().trim().optional(),
});

// 3. Admin Assign Supervisor (PATCH /projects/:id/admin-assign)
export const adminAssignSupervisorSchema = z.object({
  supervisorId: z.string().uuid('Invalid supervisor ID format (UUID required)'),
});

// 4. Supervisor Acknowledge (PATCH /projects/:id/supervisor-acknowledge)
export const supervisorAcknowledgeSchema = z.object({
  action: z.enum(['ACCEPT', 'REJECT'], {
    message: 'Action must be either ACCEPT or REJECT',
  }),
});

// 5. Submit Final Paper (POST /projects/:id/submit-final)
export const submitFinalPaperSchema = z.object({
  title: z
    .string()
    .trim()
    .max(255, 'Title cannot exceed 255 characters')
    .optional(),
  finalPaperDoc: pdfFileSchema('Final paper PDF document is required'),
});

// 6. Final Approval (PATCH /projects/:id/final-approval)
export const finalApprovalSchema = z.object({
  decision: z.literal('APPROVE', {
    message: 'Decision must be APPROVE',
  }),
  reviewNotes: z.string().trim().optional(),
});

// 7. Admin Reject Proposal (PATCH /projects/:id/admin-reject)
export const adminRejectSchema = z.object({
  rejectionReason: z
    .string()
    .trim()
    .min(3, 'Rejection reason must be at least 3 characters'),
});

// 8. Request Changes on Final Paper (PATCH /projects/:id/request-changes)
export const requestChangesSchema = z.object({
  feedback: z
    .string()
    .trim()
    .min(3, 'Feedback must be at least 3 characters'),
});

// ================= Inferred DTO Types =================
export type SubmitProposalInput = z.infer<typeof submitProposalSchema>;
export type GetAllProjectsQueryInput = z.infer<typeof getAllProjectsQuerySchema>;
export type AdminAssignSupervisorInput = z.infer<typeof adminAssignSupervisorSchema>;
export type SupervisorAcknowledgeInput = z.infer<typeof supervisorAcknowledgeSchema>;
export type SubmitFinalPaperInput = z.infer<typeof submitFinalPaperSchema>;
export type FinalApprovalInput = z.infer<typeof finalApprovalSchema>;
export type AdminRejectInput = z.infer<typeof adminRejectSchema>;
export type RequestChangesInput = z.infer<typeof requestChangesSchema>;