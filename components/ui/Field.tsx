import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const controlClasses =
  "w-full border border-line bg-transparent px-4 py-3 text-body text-fg placeholder:text-muted/70 transition-colors hover:border-muted focus-visible:border-fg aria-[invalid=true]:border-accent";

interface FieldShellProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Visible label, optional hint and an inline error linked by aria-describedby. */
export function FieldShell({ id, label, required, error, hint, children, className }: FieldShellProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="label-mono text-fg">
        {label}
        {required ? <span className="text-accent"> *</span> : <span className="text-muted"> (optional)</span>}
      </label>
      {children}
      <div className="flex justify-between gap-4">
        {error ? (
          <p id={`${id}-error`} className="text-small text-accent">
            {error}
          </p>
        ) : (
          <span />
        )}
        {hint ? (
          <p id={`${id}-hint`} className="text-small text-muted">
            {hint}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export function describedBy(id: string, error?: string, hint?: boolean): string | undefined {
  const ids = [error ? `${id}-error` : "", hint ? `${id}-hint` : ""].filter(Boolean).join(" ");
  return ids || undefined;
}

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
};

export function Field({ id, label, error, hint, required, className, ...rest }: FieldProps) {
  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint} className={className}>
      <input
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, Boolean(hint))}
        className={cn(controlClasses, "min-h-12")}
        {...rest}
      />
    </FieldShell>
  );
}

type TextAreaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
};

export function TextAreaField({ id, label, error, hint, required, className, ...rest }: TextAreaFieldProps) {
  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint} className={className}>
      <textarea
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, Boolean(hint))}
        className={cn(controlClasses, "min-h-40 resize-y")}
        {...rest}
      />
    </FieldShell>
  );
}

export { controlClasses };
