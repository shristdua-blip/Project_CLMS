import { Card, CardBody, CardHeader } from "./Card";

export function ChartContainer({
  title,
  description,
  action,
  height = 280,
  children
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  height?: number;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader title={title} description={description} action={action} />
      <CardBody>
        <div style={{ height }} className="relative">
          {children}
        </div>
      </CardBody>
    </Card>
  );
}
