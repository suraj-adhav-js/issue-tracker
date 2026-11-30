"use client";
import { Card } from "@radix-ui/themes";
import { ResponsiveContainer, XAxis, YAxis, BarChart, Bar } from "recharts";

interface Props {
  open: number;
  closed: number;
  inProgress: number;
}

const IssueChart = ({ open, inProgress, closed }: Props) => {
  const data = [
    { label: "Open", value: open },
    { label: "In Progress", value: inProgress },
    { label: "Closed", value: closed },
  ];
  return (
    <Card>
      <ResponsiveContainer width="100%" height={500}>
        <BarChart data={data}>
          <XAxis dataKey="label" />
          <YAxis />
          <Bar dataKey="value" barSize={"15%"} style={{fill: "var(--accent-5)"}}/>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default IssueChart;
