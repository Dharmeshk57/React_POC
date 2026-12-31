import { useId, type ComponentProps } from 'react';
import type { FieldError } from 'react-hook-form';

type SelectFieldProps = ComponentProps<'select'> & {
  label: string;
  error?: FieldError;
};

// Same shape as TextField, so every field in the app behaves the same way.
// children are the <option> elements, supplied by the caller.
export default function SelectField({ label, error, id, children, ...selectProps }: SelectFieldProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const errorId = `${selectId}-error`;

  return (
    <div className="w-auto">
      <select
        id={selectId}
        className={`form-select ${error ? 'is-invalid' : ''}`}
        aria-label={label}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...selectProps}
      >
        {children}
      </select>
      {error && (
        <div id={errorId} className="invalid-feedback d-block">
          {error.message}
        </div>
      )}
    </div>
  );
}
