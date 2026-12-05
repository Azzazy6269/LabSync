import { z } from 'zod';

export const queryGlobalRagSchema = z.object({  
  query: z
        .string()
        .trim    ()
    .min(3, 'The query should at least contain 3 character    s')
    .max(5000,'The query should not exceed 5000 characters'),
});

export type QueryGlobalRagInput = z.infer<typeof queryGlobalRagSchema>;