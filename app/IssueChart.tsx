"use client";
import { Card } from "@radix-ui/themes";
import {
  ResponsiveContainer,
  XAxis,
  YAxis,
  BarChart,
  Bar,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface Props {
  open: number;
  closed: number;
  inProgress: number;
}

const bar = (color: string) => ({
  fill: color,
  fillOpacity: 1,
  stroke: color,
  strokeWidth: 1.5,
});

const IssueChart = ({ open, inProgress, closed }: Props) => {
  const data = [
    { label: "Open", value: open, ...bar("#ce2c31") },
    { label: "In Progress", value: inProgress, ...bar("#cc4e00") },
    { label: "Closed", value: closed, ...bar("#6e56cf") },
  ];
  return (
    <Card>
      <div className="h-64 sm:h-96 md:h-125 pt-6 md:pt-0 pr-5 md:pr-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--gray-6)"
              vertical={false}
            />
            <XAxis
              dataKey="label"
              label={{
                value: "Issues Status",
                position: "insideBottom",
              }}
              height={60}
            />
            <YAxis
              width={50}
              label={{
                value: "Number of issues",
                angle: -90,
                position: "insideLeft",
                style: { textAnchor: "middle" },
              }}
            />
            <Tooltip cursor={{ fill: "transparent" }} />
            <Bar
              dataKey="value"
              barSize={"15%"}
              style={{ fill: "var(--accent-5)" }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default IssueChart;
