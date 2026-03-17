import type { Job } from "../types/job";
import { Badge } from "./Badge";
import { cn } from "../lib/cn";

export function JobCard({ job, onOpen }: { job: Job; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        "group text-left rounded-2xl border border-white/10 bg-white/5 p-4",
        "transition hover:bg-white/10 hover:border-white/20 focus:outline-none",
        "focus:ring-4 focus:ring-fuchsia-500/15"
      )}
      aria-label={`Open details for ${job.title}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold leading-snug text-white">
            {job.title}
          </h3>
          <p className="mt-1 text-sm text-white/60">{job.location}</p>
        </div>
        <span className="mt-1 text-white/50 transition group-hover:text-white/70">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 18l6-6-6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      <p className="mt-3 overflow-hidden text-sm text-white/70 [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical]">
        {job.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <Badge variant="primary">{job.type}</Badge>
        <Badge>{job.department}</Badge>
      </div>
    </button>
  );
}
