import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import './components.css';

interface BaseFieldProps {
  label: string;
  helperText?: string;
  error?: string;
}

export interface InputProps extends BaseFieldProps, InputHTMLAttributes<HTMLInputElement> {}

export interface TextAreaProps
  extends BaseFieldProps, TextareaHTMLAttributes<HTMLTextAreaElement> {}

function ErrorIcon() {
  return (
    <svg className="gy-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 4.75v3.75M8 11v.25" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Input({ label, helperText, error, id, className, ...rest }: InputProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const helperId = helperText ? `${fieldId}-helper` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [helperId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="gy-field">
      <label className="gy-field__label" htmlFor={fieldId}>
        {label}
      </label>
      <input
        {...rest}
        id={fieldId}
        className={['gy-field__control', className ?? ''].filter(Boolean).join(' ')}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
      />
      {helperText && (
        <span id={helperId} className="gy-field__helper">
          {helperText}
        </span>
      )}
      {error && (
        <span id={errorId} className="gy-field__error" role="alert">
          <ErrorIcon />
          <span>{error}</span>
        </span>
      )}
    </div>
  );
}

export function TextArea({ label, helperText, error, id, className, ...rest }: TextAreaProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const helperId = helperText ? `${fieldId}-helper` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [helperId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="gy-field">
      <label className="gy-field__label" htmlFor={fieldId}>
        {label}
      </label>
      <textarea
        {...rest}
        id={fieldId}
        className={['gy-field__control gy-field__control--textarea', className ?? '']
          .filter(Boolean)
          .join(' ')}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
      />
      {helperText && (
        <span id={helperId} className="gy-field__helper">
          {helperText}
        </span>
      )}
      {error && (
        <span id={errorId} className="gy-field__error" role="alert">
          <ErrorIcon />
          <span>{error}</span>
        </span>
      )}
    </div>
  );
}
