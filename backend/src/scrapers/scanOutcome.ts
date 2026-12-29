import type { ScanSummary } from "./index";

// Shared scan outcome rule, used by the background worker
// (workers/scanWorker.ts) and by the synchronous fallback in
// controllers/scanController.ts when Redis is down, so both paths
// record the same lastScanStatus on the competitor: no results at
// all counts as failed, some failed/blocked sources counts as
// partial, and anything else is a success.
export function scanOutcome(
  summary: Pick<ScanSummary, "results">
): "success" | "partial" | "failed" {
  if (summary.results.length === 0) return "failed";
  const failed = summary.results.filter(
    (r) => r.outcome === "failed" || r.outcome === "blocked"
  ).length;
  if (failed === 0) return "success";
  if (failed < summary.results.length) return "partial";
  return "failed";
}
