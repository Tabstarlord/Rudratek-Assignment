import { useEffect, useMemo, useState } from "react";
import { fetchJobs } from "./api/jobs";
import type { Job, JobDepartment, JobType } from "./types/job";
import { JobCard } from "./components/JobCard";
import { JobDetailsModal } from "./components/JobDetailsModal";
import { FilterBar } from "./components/FilterBar";
import { cn } from "./lib/cn";

export default function App() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedType, setSelectedType] = useState<JobType | "All">("All");
  const [selectedDepartment, setSelectedDepartment] = useState<
    JobDepartment | "All"
  >("All");
  const [activeJob, setActiveJob] = useState<Job | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchJobs()
      .then((data) => {
        if (cancelled) return;
        setJobs(data);
      })
      .catch((e: unknown) => {
        if (cancelled) return;
        setError(e instanceof Error ? e.message : "Failed to load jobs.");
      })
      .finally(() => {
        if (cancelled) return;
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const departmentOptions = useMemo(() => {
    const unique = new Set<JobDepartment>();
    for (const job of jobs) unique.add(job.department);
    return Array.from(unique).sort();
  }, [jobs]);

  const typeOptions = useMemo(() => {
    const unique = new Set<JobType>();
    for (const job of jobs) unique.add(job.type);
    return Array.from(unique).sort();
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      if (selectedType !== "All" && job.type !== selectedType) return false;
      if (
        selectedDepartment !== "All" &&
        job.department !== selectedDepartment
      ) {
        return false;
      }
      return true;
    });
  }, [jobs, selectedDepartment, selectedType]);

  const activeCountText = useMemo(() => {
    const total = jobs.length;
    const current = filteredJobs.length;
    if (loading) return "Loading…";
    if (error) return "Unable to load";
    if (selectedType === "All" && selectedDepartment === "All") {
      return `${total} roles`;
    }
    return `${current} / ${total} roles`;
  }, [error, filteredJobs.length, jobs.length, loading, selectedDepartment, selectedType]);

  return (
    <div className="min-h-dvh bg-base-950 text-white selection:bg-fuchsia-500/30 selection:text-white">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-48 left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-fuchsia-500/25 via-indigo-500/20 to-cyan-400/20 blur-3xl" />
        <div className="absolute -bottom-64 -left-48 h-[34rem] w-[34rem] rounded-full bg-gradient-to-tr from-cyan-400/15 via-emerald-500/15 to-fuchsia-500/15 blur-3xl" />
      </div>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-base-950/55 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 shadow-glow ring-1 ring-white/10">
              <span className="text-sm font-semibold tracking-wide">
                RT
              </span>
            </div>
            <div>
              <h1 className="text-lg font-semibold leading-tight">
                Rudratek Job Board
              </h1>
              <p className="text-xs text-white/60">
                Find your next role · {activeCountText}
              </p>
            </div>
          </div>

{/* 
          <a
            className={cn(
              "hidden rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm",
              "text-white/80 hover:text-white hover:bg-white/10 sm:inline-flex"
            )}
            href="https://vercel.com/new"
            target="_blank"
            rel="noreferrer"
            title="Deploy to Vercel"
          >
            Deploy
          </a>
          */}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <FilterBar
          departmentOptions={departmentOptions}
          typeOptions={typeOptions}
          selectedDepartment={selectedDepartment}
          selectedType={selectedType}
          onDepartmentChange={setSelectedDepartment}
          onTypeChange={setSelectedType}
          onClear={() => {
            setSelectedDepartment("All");
            setSelectedType("All");
          }}
        />

        <section className="mt-6">
          {error ? (
            <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-4 text-sm text-rose-100">
              {error}
            </div>
          ) : loading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-36 animate-pulse rounded-2xl border border-white/10 bg-white/5"
                />
              ))}
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-base font-semibold">No matching jobs</h2>
              <p className="mt-1 text-sm text-white/60">
                Try a different Type or Department filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} onOpen={() => setActiveJob(job)} />
              ))}
            </div>
          )}
        </section>
      </main>

      <JobDetailsModal
        job={activeJob}
        open={!!activeJob}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) setActiveJob(null);
        }}
      />

      <footer className="border-t border-white/10 bg-base-950/40 py-6">
        <div className="mx-auto max-w-6xl px-4 text-xs text-white/50 sm:px-6">
          Built with React + Tailwind · Dummy data only
        </div>
      </footer>
    </div>
  );
}

