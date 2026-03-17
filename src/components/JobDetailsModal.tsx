import * as Dialog from "@radix-ui/react-dialog";
import type { Job } from "../types/job";
import { Badge } from "./Badge";
import { cn } from "../lib/cn";

export function JobDetailsModal({
  job,
  open,
  onOpenChange
}: {
  job: Job | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm" />
        <Dialog.Content
          className={cn(
            "fixed left-1/2 top-1/2 z-50 w-[calc(100vw-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2",
            "rounded-2xl border border-white/10 bg-base-900/80 p-5 shadow-glow outline-none",
            "backdrop-blur-xl"
          )}
        >
          {job ? (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Dialog.Title className="text-lg font-semibold leading-snug">
                    {job.title}
                  </Dialog.Title>
                  <Dialog.Description className="mt-1 text-sm text-white/60">
                    {job.location}
                  </Dialog.Description>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge variant="primary">{job.type}</Badge>
                    <Badge>{job.department}</Badge>
                    <Badge variant="success">ID: {job.id}</Badge>
                  </div>
                </div>

                <Dialog.Close
                  className={cn(
                    "grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5",
                    "text-white/70 transition hover:bg-white/10 hover:text-white",
                    "focus:outline-none focus:ring-4 focus:ring-fuchsia-500/15"
                  )}
                  aria-label="Close"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M18 6L6 18M6 6l12 12"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Dialog.Close>
              </div>

              <div className="mt-5 grid gap-5">
                <section className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <h4 className="text-sm font-semibold text-white">Summary</h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {job.summary}
                  </p>
                </section>

                <div className="grid gap-4 sm:grid-cols-2">
                  <section className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <h4 className="text-sm font-semibold text-white">
                      Responsibilities
                    </h4>
                    <ul className="mt-2 grid gap-2 text-sm text-white/70">
                      {job.responsibilities.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-white/40" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <h4 className="text-sm font-semibold text-white">
                      Requirements
                    </h4>
                    <ul className="mt-2 grid gap-2 text-sm text-white/70">
                      {job.requirements.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-white/40" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              </div>

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-white/50">
                  Dummy listing · Add a real apply flow when connected to an API
                </p>
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className={cn(
                    "inline-flex h-11 items-center justify-center rounded-xl px-4 text-sm font-medium",
                    "bg-gradient-to-r from-fuchsia-500/90 via-indigo-500/90 to-cyan-400/90 text-white",
                    "shadow-glow transition hover:opacity-95 focus:outline-none",
                    "focus:ring-4 focus:ring-fuchsia-500/20"
                  )}
                >
                  Apply (demo)
                </a>
              </div>
            </>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

