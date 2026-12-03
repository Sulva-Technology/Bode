import type { SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { controlClasses, describedBy, FieldShell } from "./Field";
import { Icon } from "./Icon";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  id: string;
  label: string;
  options: string[];
  placeholder: string;
  error?: string;
};

export function Select({ id, label, options, placeholder, error, required, className, ...rest }: SelectProps) {
  return (
    <FieldShell id={id} label={label} required={required} error={error} className={className}>
      <div className="relative">
        <select
          id={id}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, error)}
          className={cn(controlClasses, "min-h-12 appearance-none pr-12")}
          {...rest}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <Icon name="arrow-down" size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" />
      </div>
    </FieldShell>
  );
}
