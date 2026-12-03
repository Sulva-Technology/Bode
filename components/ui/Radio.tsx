import { cn } from "@/lib/cn";

interface RadioGroupProps {
  name: string;
  legend: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

/** A fieldset of radio buttons drawn as square-cornered segments. */
export function RadioGroup({ name, legend, options, value, onChange, className }: RadioGroupProps) {
  return (
    <fieldset className={cn("flex flex-col gap-2", className)}>
      <legend className="label-mono mb-2 text-fg">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const id = `${name}-${option.value}`;
          return (
            <div key={option.value} className="relative">
              <input
                id={id}
                type="radio"
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
                className="peer absolute inset-0 size-full cursor-pointer appearance-none opacity-0"
              />
              <label
                htmlFor={id}
                className="pointer-events-none inline-flex min-h-11 items-center border border-line px-4 text-small transition-colors peer-checked:border-fg peer-checked:bg-fg peer-checked:text-bg peer-hover:border-muted peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-accent"
              >
                {option.label}
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
