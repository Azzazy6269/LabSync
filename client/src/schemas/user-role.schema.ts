import { z } from 'zod';
import { userRoleSchema } from '@/schemas/users.schema';

/** The only user field an admin can change. */
export const changeUserRoleSchema = z.object({
  role: userRoleSchema,
});

export type ChangeUserRoleInput = z.infer<typeof changeUserRoleSchema>;
