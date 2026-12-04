import Pagination from "@/app/components/Pagination";
import { Issue } from "@/app/generated/prisma/client";
import { Status } from "@/app/generated/prisma/enums";
import prisma from "@/prisma/client";
import { connection } from "next/server";
import IssueActions from "./IssueActions";
import IssueTable, { columnNames } from "./IssueTable";
import { Metadata } from "next";

interface Props {
  searchParams: Promise<{
    status?: Status;
    orderBy?: keyof Issue;
    order: "asc" | "desc";
    page: string;
  }>;
}

const IssuesPage = async ({ searchParams }: Props) => {
  await connection();
  const { status, orderBy, order, page } = await searchParams;

  //sanitizing url input
  const validStatus = Object.values(Status).includes(status!)
    ? status
    : undefined;
  const validOrder = order === "asc" ? "asc" : "desc";
  const validOrderBy = columnNames.includes(orderBy!)
    ? { [orderBy as keyof Issue]: validOrder }
    : undefined;

  const pageSize = 9;
  const curretPage = Number(page) || 1;
  const where = { status: validStatus };

  const issues = await prisma.issue.findMany({
    where,
    orderBy: validOrderBy || { createdAt: "desc" },
    skip: (curretPage - 1) * pageSize,
    take: pageSize,
  });

  const itemCount = await prisma.issue.count({
    where,
  });

  return (
    <>
      <IssueActions />
      <IssueTable
        issues={issues}
        orderBy={orderBy}
        validOrder={validOrder}
        status={status}
      />
      <div className="flex justify-center md:justify-end">
        <Pagination
          currentPage={curretPage}
          pageSize={pageSize}
          itemCount={itemCount}
        />
      </div>
    </>
  );
};

export default IssuesPage;

export const metadata: Metadata = {
  title: "Issues",
  description: "Browse, filter, and manage all issues in your project.",
};
