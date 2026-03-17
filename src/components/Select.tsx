import { cn } from "../lib/cn";

export function Select<T extends string>({
  label,
  value,
  options,
  onChange
}: {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (next: T) => void;
}) {
  return (
    <label className="grid gap-1">
      <span className="text-xs text-white/60">{label}</span>
      <div className="relative">
        <select
          className={cn(
            "h-11 w-full appearance-none rounded-xl border border-white/10 bg-white/5 px-3 pr-10",
            "text-sm text-white/90 outline-none transition",
            "hover:bg-white/10 focus:border-white/20 focus:ring-4 focus:ring-fuchsia-500/15"
          )}
          value={value}
          onChange={(e) => onChange(e.target.value as T)}
        >
          {options.map((opt) => (
            <option key={opt} value={opt} className="bg-base-900">
              {opt}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/60">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7 10l5 5 5-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </label>
  );
}

