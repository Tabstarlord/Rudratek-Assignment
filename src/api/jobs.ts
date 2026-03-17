import { JOBS } from "../data/jobs";
import type { Job } from "../types/job";

function sleep(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

export async function fetchJobs(): Promise<Job[]> {
  await sleep(450);
  return JOBS;
}

