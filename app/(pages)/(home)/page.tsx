import { Button, Container, Spinner } from "@radix-ui/themes";
import NavBar from "../../components/NavBar";
import LatestIssues from "../../LatestIssues";
import { Suspense } from "react";
import IssueSummary from "../../IssueSummary";
import prisma from "@/prisma/client";
import { connection } from "next/server";
import IssueChart from "../../IssueChart";
import { Metadata } from "next";
interface Props {
  searchParams: Promise<{ page: string }>;
}

export default async function Home() {
  await connection();
  const open = await prisma.issue.count({
    where: { status: "OPEN" },
  });
  const closed = await prisma.issue.count({
    where: { status: "CLOSED" },
  });
  const inProgress = await prisma.issue.count({
    where: { status: "IN_PROGRESS" },
  });

  return (
    <div className="flex flex-col md:flex-row gap-13">
      <div className="flex-6/10 flex flex-col gap-5">
        <IssueSummary open={open} closed={closed} inProgress={inProgress} />
        <IssueChart open={open} closed={closed} inProgress={inProgress} />
      </div>

      <div className="flex-4/10">
        <LatestIssues />
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Keep better track of your project issues. Issue Tracker is a web application that helps teams manage their project issues easily and smoothly.",
};
