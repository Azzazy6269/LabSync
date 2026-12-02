import { z } from 'zod';

// 1. Get Messages Query Schema
export const getMessagesQuerySchema = z.object({
  limit: z.coerce
    .number()
    .int()
    .min(1, 'Limit must be at least 1')
    .max(100, 'Limit cannot exceed 100')
    .optional(),
  before: z.string().uuid('Invalid before cursor format').optional(),
  after: z.string().uuid('Invalid after cursor format').optional(),
});

// 2. Send Message Schema (Text and/or Draft Paper Attachment)
export const sendMessageSchema = z
  .object({
    content: z.string().trim().optional(),
    title: z
      .string()
      .trim()
      .max(255, 'Title cannot exceed 255 characters')
      .optional(),
    attachment: z.instanceof(File).optional(),
  })
  .refine(
    (data) => Boolean(data.content && data.content.trim().length > 0) || Boolean(data.attachment),
    {
      message: 'Message content or an attached file is required',
      path: ['content'],
    }
  );

// 3. Edit Message Schema
export const editMessageSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, 'Message content cannot be empty'),
});

// ================= Inferred DTO Types =================
export type GetMessagesQueryInput = z.infer<typeof getMessagesQuerySchema>;
export type SendMessageInput = z.infer<typeof sendMessageSchema>;
export type EditMessageInput = z.infer<typeof editMessageSchema>;