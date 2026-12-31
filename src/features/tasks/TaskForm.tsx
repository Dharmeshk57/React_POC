import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import SelectField from '../../components/form/SelectField';
import TextField from '../../components/form/TextField';
import { PRIORITIES, type NewTask } from './types';
import { taskFormSchema, type TaskFormValues } from './taskSchema';

// Default values for "create". Edit mode passes the task's current values instead.
const emptyValues: TaskFormValues = { title: '', priority: 'Medium', dueDate: '' };

interface TaskFormProps {
  defaultValues?: TaskFormValues;
  submitLabel: string;
  onSubmit: (task: NewTask) => Promise<boolean>; // like Func<NewTask, Task<bool>> in C#; true = saved
  onCancel?: () => void; // optional: only edit mode shows a Cancel button
  className?: string;
}

export default function TaskForm({
  defaultValues = emptyValues,
  submitLabel,
  onSubmit,
  onCancel,
  className = 'mb-4',
}: TaskFormProps) {
  // useForm owns the field state. It is uncontrolled, so typing does not re-render the form.
  // zodResolver runs taskFormSchema on submit and maps its errors to each field.
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues,
  });

  // Only called after the schema passes, so `values` is already valid and trimmed.
  // Because it returns a promise, RHF sets isSubmitting to true until it settles.
  const submit = async (values: TaskFormValues) => {
    // '' from an empty date input becomes undefined, meaning "no due date"
    const saved = await onSubmit({
      title: values.title,
      priority: values.priority,
      dueDate: values.dueDate || undefined,
    });
    if (saved) reset(); // keep the user's input when the save failed
  };

  return (
    <form onSubmit={handleSubmit(submit)} className={className}>
      <div className="d-flex gap-2 align-items-start">
        <TextField
          label="Task title"
          placeholder="What needs doing?"
          error={errors.title}
          {...register('title')}
        />
        <SelectField label="Priority" error={errors.priority} {...register('priority')}>
          {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
        </SelectField>
        <TextField
          type="date"
          label="Due date"
          wrapperClassName="w-auto"
          error={errors.dueDate}
          {...register('dueDate')}
        />
        {/* Disabled while saving, so a double click cannot create the task twice */}
        <button type="submit" className="btn btn-primary text-nowrap" disabled={isSubmitting}>
          {isSubmitting ? 'Saving…' : submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-outline-secondary" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
