import { z } from 'zod';
import { PRIORITIES } from './types';

// The schema is the single source of truth for validation rules.
// It is a runtime value (checked when the form submits), while the TypeScript
// type below is erased at build time. Like FluentValidation rules plus a DTO.
export const taskFormSchema = z.object({
  // trim() runs before the checks, so "   " fails min(1)
  title: z
    .string()
    .trim()
    .min(1, { error: 'Enter a task title.' })
    .max(100, { error: 'Keep the title under 100 characters.' }),
  priority: z.enum(PRIORITIES, { error: 'Choose a priority.' }),
  // An empty date input gives '', which means "no due date"
  dueDate: z.union([z.literal(''), z.iso.date({ error: 'Use a valid date.' })]),
});

// z.infer derives the type from the schema, so the rules and the type cannot drift apart
export type TaskFormValues = z.infer<typeof taskFormSchema>;
