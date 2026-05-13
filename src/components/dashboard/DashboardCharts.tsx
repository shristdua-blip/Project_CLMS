"use client";

import { Bar, Doughnut, Line } from "react-chartjs-2";
import { COMMON_OPTIONS, PALETTE } from "@/lib/chart";
import { contentService } from "@/services/contentService";

export function QuestionTypeChart() {
  const data = contentService.byType();
  return (
    <Doughnut
      data={{
        labels: data.map((d) => d.type),
        datasets: [
          {
            data: data.map((d) => d.count),
            backgroundColor: PALETTE.series,
            borderColor: "#fff",
            borderWidth: 2
          }
        ]
      }}
      options={{
        ...COMMON_OPTIONS,
        cutout: "62%",
        scales: undefined,
        plugins: {
          ...COMMON_OPTIONS.plugins,
          legend: { ...COMMON_OPTIONS.plugins.legend, position: "right" }
        }
      }}
    />
  );
}

export function DifficultyChart() {
  const data = contentService.byDifficulty();
  return (
    <Bar
      data={{
        labels: ["Easy", "Medium", "Hard"],
        datasets: [
          {
            label: "Questions",
            data: [data.easy, data.medium, data.hard],
            backgroundColor: [PALETTE.success, PALETTE.warning, PALETTE.danger],
            borderRadius: 6,
            maxBarThickness: 48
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

export function SubjectCoverageChart() {
  const data = contentService.bySubject();
  return (
    <Bar
      data={{
        labels: data.map((d) => d.subject.code),
        datasets: [
          {
            label: "Items",
            data: data.map((d) => d.count),
            backgroundColor: data.map((d) => d.subject.color),
            borderRadius: 6,
            maxBarThickness: 38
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

export function ContentStatusChart() {
  const m = contentService.statusCounts();
  return (
    <Doughnut
      data={{
        labels: ["Approved", "In Review", "Submitted", "Draft", "Rejected", "Archived"],
        datasets: [
          {
            data: [
              m.approved,
              m.in_review,
              m.submitted,
              m.draft,
              m.rejected,
              m.archived
            ],
            backgroundColor: [
              PALETTE.success,
              PALETTE.warning,
              PALETTE.info,
              PALETTE.secondary,
              PALETTE.danger,
              "#C4C4D1"
            ],
            borderColor: "#fff",
            borderWidth: 2
          }
        ]
      }}
      options={{
        ...COMMON_OPTIONS,
        cutout: "65%",
        scales: undefined,
        plugins: {
          ...COMMON_OPTIONS.plugins,
          legend: { ...COMMON_OPTIONS.plugins.legend, position: "right" }
        }
      }}
    />
  );
}

export function CreationTrendChart() {
  // Synthetic 12-week trend for the demo.
  const weeks = Array.from({ length: 12 }, (_, i) => `W${i + 1}`);
  const submitted = [12, 18, 14, 22, 28, 24, 31, 26, 30, 34, 29, 37];
  const approved = [8, 11, 10, 16, 19, 18, 23, 21, 25, 26, 24, 30];
  return (
    <Line
      data={{
        labels: weeks,
        datasets: [
          {
            label: "Submitted",
            data: submitted,
            borderColor: PALETTE.info,
            backgroundColor: PALETTE.info + "22",
            fill: true,
            tension: 0.35
          },
          {
            label: "Approved",
            data: approved,
            borderColor: PALETTE.primary,
            backgroundColor: PALETTE.primary + "22",
            fill: true,
            tension: 0.35
          }
        ]
      }}
      options={{
        ...COMMON_OPTIONS,
        plugins: {
          ...COMMON_OPTIONS.plugins,
          legend: { ...COMMON_OPTIONS.plugins.legend, position: "top" }
        }
      }}
    />
  );
}
