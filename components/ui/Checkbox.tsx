import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  id: string;
  children: ReactNode;
  error?: string;
};

export function Checkbox({ id, children, error, className, ...rest }: CheckboxProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-start gap-3">
        <span className="relative mt-0.5 grid size-6 shrink-0 place-items-center">
          <input
            id={id}
            type="checkbox"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            className="peer absolute inset-0 size-6 cursor-pointer appearance-none border border-fg bg-transparent checked:border-accent checked:bg-accent aria-[invalid=true]:border-accent"
            {...rest}
          />
          <Icon name="check" size={16} className="pointer-events-none relative text-accent-fg opacity-0 peer-checked:opacity-100" />
        </span>
        <label htmlFor={id} className="pt-0.5 text-small text-fg">
          {children}
        </label>
      </div>
      {error ? (
        <p id={`${id}-error`} className="text-small text-accent">
          {error}
        </p>
      ) : null}
    </div>
  );
}
