import { useId, type ComponentProps } from 'react';
import type { FieldError } from 'react-hook-form';

// ComponentProps<'input'> gives every native input attribute (type, placeholder, onChange...),
// so callers can pass type="date" too. The intersection (&) adds our own props on top.
type TextFieldProps = ComponentProps<'input'> & {
  label: string; // used as aria-label because the compact layout has no visible label
  error?: FieldError; // the error object React Hook Form gives us for this field
  wrapperClassName?: string; // lets the parent decide how wide this field is
};

// React 19: `ref` is a normal prop, so no forwardRef wrapper is needed.
// register('title') returns { name, onChange, onBlur, ref }, which spreads straight in.
export default function TextField({
  label,
  error,
  id,
  wrapperClassName = 'flex-grow-1',
  ...inputProps
}: TextFieldProps) {
  const generatedId = useId(); // unique per instance, safe for SSR and StrictMode
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className={wrapperClassName}>
      <input
        id={inputId}
        className={`form-control ${error ? 'is-invalid' : ''}`}
        aria-label={label}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      />
      {error && (
        <div id={errorId} className="invalid-feedback d-block">
          {error.message}
        </div>
      )}
    </div>
  );
}
