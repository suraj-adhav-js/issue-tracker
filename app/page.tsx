import { Button, Container, Spinner } from "@radix-ui/themes";
import NavBar from "./components/NavBar";
import LatestIssues from "./LatestIssues";
import { Suspense } from "react";
import IssueSummary from "./IssueSummary";
import prisma from "@/prisma/client";
import { connection } from "next/server";
import IssueChart from "./IssueChart";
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
    <>
      <NavBar />
      <Container size="4" px="4">
        <div className="flex gap-13">
          <div className="flex-6/10 flex flex-col gap-5">
            <IssueSummary open={1} closed={2} inProgress={3} />
            <IssueChart open={open} closed={closed} inProgress={inProgress} />
          </div>

          <div className="flex-4/10">
            <Suspense
              fallback={
                <div className="flex justify-center items-center">
                  <Spinner />
                </div>
              }
            >
              <LatestIssues />
            </Suspense>
          </div>
        </div>
      </Container>
    </>
  );
}
