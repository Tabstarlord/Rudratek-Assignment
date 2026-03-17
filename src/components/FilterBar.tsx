import type { JobDepartment, JobType } from "../types/job";
import { cn } from "../lib/cn";
import { Select } from "./Select";

export function FilterBar({
  departmentOptions,
  typeOptions,
  selectedDepartment,
  selectedType,
  onDepartmentChange,
  onTypeChange,
  onClear
}: {
  departmentOptions: JobDepartment[];
  typeOptions: JobType[];
  selectedDepartment: JobDepartment | "All";
  selectedType: JobType | "All";
  onDepartmentChange: (next: JobDepartment | "All") => void;
  onTypeChange: (next: JobType | "All") => void;
  onClear: () => void;
}) {
  const allDepartments = ["All", ...departmentOptions] as const;
  const allTypes = ["All", ...typeOptions] as const;

  const filtersActive = selectedDepartment !== "All" || selectedType !== "All";

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-glow">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
          <Select
            label="Type"
            value={selectedType}
            options={allTypes}
            onChange={onTypeChange}
          />
          <Select
            label="Department"
            value={selectedDepartment}
            options={allDepartments}
            onChange={onDepartmentChange}
          />
        </div>

        <button
          type="button"
          onClick={onClear}
          className={cn(
            "h-11 rounded-xl border px-4 text-sm transition",
            filtersActive
              ? "border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white"
              : "border-white/5 bg-white/5 text-white/40 opacity-60 cursor-not-allowed"
          )}
          disabled={!filtersActive}
        >
          Clear filters
        </button>
      </div>
    </div>
  );
}

