"use client";

import { Bar, Doughnut, PolarArea, Radar } from "react-chartjs-2";
import { COMMON_OPTIONS, PALETTE } from "@/lib/chart";
import { contentService } from "@/services/contentService";
import { LOS } from "@/mock/taxonomy";

export function SubjectCoverageStacked() {
  const subjects = contentService.bySubject();
  const status = subjects.map(({ subject }) => {
    const all = contentService.listQuestions().filter((q) => q.subjectId === subject.id);
    return {
      label: subject.code,
      color: subject.color,
      approved: all.filter((q) => q.status === "approved").length,
      review: all.filter(
        (q) => q.status === "submitted" || q.status === "in_review"
      ).length,
      rejected: all.filter((q) => q.status === "rejected").length,
      draft: all.filter((q) => q.status === "draft").length
    };
  });
  return (
    <Bar
      data={{
        labels: status.map((s) => s.label),
        datasets: [
          {
            label: "Approved",
            data: status.map((s) => s.approved),
            backgroundColor: PALETTE.success
          },
          {
            label: "In Review",
            data: status.map((s) => s.review),
            backgroundColor: PALETTE.warning
          },
          {
            label: "Draft",
            data: status.map((s) => s.draft),
            backgroundColor: PALETTE.secondary
          },
          {
            label: "Rejected",
            data: status.map((s) => s.rejected),
            backgroundColor: PALETTE.danger
          }
        ]
      }}
      options={{
        ...COMMON_OPTIONS,
        scales: {
          x: { ...COMMON_OPTIONS.scales.x, stacked: true },
          y: { ...COMMON_OPTIONS.scales.y, stacked: true }
        }
      }}
    />
  );
}

export function LoCoverageChart() {
  const cov = contentService.loCoverage().slice(0, 10);
  return (
    <Bar
      data={{
        labels: cov.map((c) => c.lo.code),
        datasets: [
          {
            label: "Questions per LO",
            data: cov.map((c) => c.count),
            backgroundColor: PALETTE.primary,
            borderRadius: 6
          }
        ]
      }}
      options={{
        ...COMMON_OPTIONS,
        indexAxis: "y" as const,
        plugins: { ...COMMON_OPTIONS.plugins, legend: { display: false } }
      }}
    />
  );
}

export function ReviewTurnaroundChart() {
  const data = contentService.reviewTurnaround();
  return (
    <Bar
      data={{
        labels: data.map((d) => d.subject.code),
        datasets: [
          {
            label: "Avg days to decision",
            data: data.map((d) => Number(d.days.toFixed(1))),
            backgroundColor: data.map((d) => d.subject.color),
            borderRadius: 6
          }
        ]
      }}
      options={{
        ...COMMON_OPTIONS,
        plugins: { ...COMMON_OPTIONS.plugins, legend: { display: false } }
      }}
    />
  );
}

export function CognitiveDistributionChart() {
  const data = contentService.byCognitive();
  return (
    <Radar
      data={{
        labels: data.map((d) => d.level),
        datasets: [
          {
            label: "Items",
            data: data.map((d) => d.count),
            backgroundColor: PALETTE.primary + "33",
            borderColor: PALETTE.primary,
            pointBackgroundColor: PALETTE.primary
          }
        ]
      }}
      options={{
        ...COMMON_OPTIONS,
        scales: {
          r: {
            angleLines: { color: "#E6E6EE" },
            grid: { color: "#F0F0F6" },
            pointLabels: { color: "#5C5C6E", font: { size: 11 } },
            ticks: { display: false }
          }
        }
      }}
    />
  );
}

export function QualityPolarChart() {
  return (
    <PolarArea
      data={{
        labels: [
          "Clarity",
          "Distractor Quality",
          "LO Alignment",
          "Difficulty Calibration",
          "Explanation Depth"
        ],
        datasets: [
          {
            data: [82, 74, 91, 68, 78],
            backgroundColor: [
              PALETTE.primary + "AA",
              PALETTE.info + "AA",
              PALETTE.success + "AA",
              PALETTE.warning + "AA",
              PALETTE.danger + "AA"
            ]
          }
        ]
      }}
      options={{
        ...COMMON_OPTIONS,
        scales: {
          r: {
            grid: { color: "#F0F0F6" },
            angleLines: { color: "#E6E6EE" },
            ticks: { display: false }
          }
        }
      }}
    />
  );
}

export function GapAnalysisChart() {
  // % LOs with at least N items
  const counts = LOS.map(
    (l) => contentService.listQuestions().filter((q) => q.loId === l.id).length
  );
  const buckets = [
    { label: "0 items", count: counts.filter((n) => n === 0).length },
    { label: "1–4 items", count: counts.filter((n) => n >= 1 && n <= 4).length },
    { label: "5–9 items", count: counts.filter((n) => n >= 5 && n <= 9).length },
    { label: "10+ items", count: counts.filter((n) => n >= 10).length }
  ];
  return (
    <Doughnut
      data={{
        labels: buckets.map((b) => b.label),
        datasets: [
          {
            data: buckets.map((b) => b.count),
            backgroundColor: [PALETTE.danger, PALETTE.warning, PALETTE.info, PALETTE.success],
            borderColor: "#fff",
            borderWidth: 2
          }
        ]
      }}
      options={{
        ...COMMON_OPTIONS,
        cutout: "62%",
        scales: undefined
      }}
    />
  );
}
