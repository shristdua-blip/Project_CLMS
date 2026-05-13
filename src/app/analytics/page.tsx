import { PageHeader } from "@/components/shell/PageHeader";
import { AnalyticsCard } from "@/components/ui/AnalyticsCard";
import { ChartContainer } from "@/components/ui/ChartContainer";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { contentService } from "@/services/contentService";
import {
  CognitiveDistributionChart,
  GapAnalysisChart,
  LoCoverageChart,
  QualityPolarChart,
  ReviewTurnaroundChart,
  SubjectCoverageStacked
} from "@/components/analytics/AnalyticsCharts";
import { LOS } from "@/mock/taxonomy";

export const metadata = { title: "Analytics · CLMS" };

export default function AnalyticsPage() {
  const counts = contentService.statusCounts();
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const approvedRate = Math.round((counts.approved / total) * 100);

  const gaps = LOS.filter(
    (l) =>
      contentService.listQuestions().filter((q) => q.loId === l.id).length < 3
  );

  return (
    <div>
      <PageHeader
        title="Content Analytics"
        description="Visibility into authoring throughput, curriculum coverage, review hygiene and content quality."
        crumbs={[{ label: "Assessments" }, { label: "Analytics" }]}
        actions={
          <>
            <button className="btn-outline btn-sm">
              <Icon name="download" size={14} /> Export
            </button>
            <button className="btn-outline btn-sm">
              <Icon name="filter" size={14} /> Date range
            </button>
          </>
        }
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <AnalyticsCard
          label="Approval Rate"
          value={`${approvedRate}%`}
          delta={4}
          icon="success"
          tone="success"
        />
        <AnalyticsCard
          label="Avg Review Time"
          value="3.2d"
          delta={-12}
          deltaLabel="faster vs last month"
          icon="clock"
          tone="info"
        />
        <AnalyticsCard
          label="Coverage Gaps"
          value={gaps.length}
          hint="LOs with <3 items"
          icon="alert"
          tone="warn"
        />
        <AnalyticsCard
          label="Quality Score"
          value="82/100"
          delta={3}
          icon="sparkle"
          tone="primary"
        />
      </section>

      <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChartContainer
            title="Status mix by subject"
            description="How each subject is progressing through the review pipeline"
            height={320}
          >
            <SubjectCoverageStacked />
          </ChartContainer>
        </div>
        <ChartContainer
          title="LO coverage (Top 10)"
          description="Most-served learning outcomes"
          height={320}
        >
          <LoCoverageChart />
        </ChartContainer>
      </section>

      <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartContainer
          title="Review turnaround"
          description="Average days from submitted to decision"
          height={280}
        >
          <ReviewTurnaroundChart />
        </ChartContainer>
        <ChartContainer
          title="Cognitive distribution"
          description="Bloom's taxonomy coverage"
          height={280}
        >
          <CognitiveDistributionChart />
        </ChartContainer>
        <ChartContainer
          title="Quality dimensions"
          description="Reviewer-weighted scores"
          height={280}
        >
          <QualityPolarChart />
        </ChartContainer>
      </section>

      <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartContainer
          title="LO gap analysis"
          description="Distribution of items per learning outcome"
          height={280}
        >
          <GapAnalysisChart />
        </ChartContainer>
        <Card className="lg:col-span-2">
          <CardHeader
            title="LOs needing attention"
            description={`${gaps.length} outcomes have fewer than 3 published items`}
            action={
              <span className="chip">
                <Icon name="alert" size={12} /> Coverage gap
              </span>
            }
          />
          <CardBody className="max-h-[300px] overflow-y-auto">
            <ul className="divide-y divide-surface-border">
              {gaps.map((l) => {
                const count = contentService
                  .listQuestions()
                  .filter((q) => q.loId === l.id).length;
                return (
                  <li
                    key={l.id}
                    className="flex items-center justify-between gap-2 py-2.5 text-sm"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs text-ink-muted">
                        <span className="font-mono font-semibold text-ink">
                          {l.code}
                        </span>
                        <span>·</span>
                        <span>{count} items</span>
                      </div>
                      <div className="line-clamp-1 text-ink">
                        {l.description}
                      </div>
                    </div>
                    <button className="btn-outline btn-sm whitespace-nowrap">
                      <Icon name="plus" size={12} /> Author
                    </button>
                  </li>
                );
              })}
            </ul>
          </CardBody>
        </Card>
      </section>
    </div>
  );
}
