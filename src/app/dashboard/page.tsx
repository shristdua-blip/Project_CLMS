import Link from "next/link";
import { PageHeader } from "@/components/shell/PageHeader";
import { AnalyticsCard } from "@/components/ui/AnalyticsCard";
import { ChartContainer } from "@/components/ui/ChartContainer";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import {
  ContentStatusChart,
  CreationTrendChart,
  DifficultyChart,
  QuestionTypeChart,
  SubjectCoverageChart
} from "@/components/dashboard/DashboardCharts";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { ReviewQueue } from "@/components/dashboard/ReviewQueue";
import { contentService } from "@/services/contentService";
import { LOS, SUBJECTS } from "@/mock/taxonomy";
import { Icon } from "@/components/ui/Icon";

export const metadata = { title: "Dashboard · CLMS" };

export default function DashboardPage() {
  const counts = contentService.statusCounts();
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <div>
      <PageHeader
        title="Curriculum Intelligence Dashboard"
        description="A live view of authoring velocity, review hygiene and curriculum coverage across the CLMS."
        crumbs={[{ label: "Dashboard" }]}
        actions={
          <>
            <button className="btn-outline btn-sm">
              <Icon name="download" size={14} /> Export
            </button>
            <Link href="/content/create" className="btn-primary btn-sm">
              <Icon name="plus" size={14} /> New Item
            </Link>
          </>
        }
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <AnalyticsCard
          label="Total Questions"
          value={total}
          delta={8}
          icon="library"
          tone="primary"
        />
        <AnalyticsCard
          label="Approved"
          value={counts.approved}
          delta={12}
          icon="success"
          tone="success"
        />
        <AnalyticsCard
          label="Pending Review"
          value={counts.submitted + counts.in_review}
          delta={-3}
          icon="clock"
          tone="warn"
        />
        <AnalyticsCard
          label="Rejected"
          value={counts.rejected}
          delta={2}
          icon="alert"
          tone="danger"
        />
        <AnalyticsCard
          label="Subjects"
          value={SUBJECTS.length}
          hint="Across all boards"
          icon="book"
          tone="info"
        />
        <AnalyticsCard
          label="Learning Outcomes"
          value={LOS.length}
          hint="Curriculum-aligned"
          icon="tree"
          tone="neutral"
        />
      </section>

      <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChartContainer
            title="Authoring & Approval Trend"
            description="Submitted vs approved items, last 12 weeks"
            height={300}
            action={
              <span className="chip">
                <Icon name="sparkle" size={12} /> Live
              </span>
            }
          >
            <CreationTrendChart />
          </ChartContainer>
        </div>
        <ChartContainer
          title="Content Status"
          description="Workflow snapshot"
          height={300}
        >
          <ContentStatusChart />
        </ChartContainer>
      </section>

      <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartContainer
          title="Question Type Distribution"
          description="Variety across the bank"
          height={280}
        >
          <QuestionTypeChart />
        </ChartContainer>
        <ChartContainer
          title="Difficulty Mix"
          description="Balance of easy / medium / hard"
          height={280}
        >
          <DifficultyChart />
        </ChartContainer>
        <ChartContainer
          title="Subject Coverage"
          description="Items per subject"
          height={280}
        >
          <SubjectCoverageChart />
        </ChartContainer>
      </section>

      <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader
              title="Review Queue"
              description="Items waiting on reviewer action"
              action={
                <Link
                  href="/content/review"
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  View all
                </Link>
              }
            />
            <CardBody>
              <ReviewQueue />
            </CardBody>
          </Card>
        </div>
        <Card>
          <CardHeader
            title="Recent Activity"
            description="Cross-team timeline"
          />
          <CardBody>
            <ActivityFeed />
          </CardBody>
        </Card>
      </section>
    </div>
  );
}
