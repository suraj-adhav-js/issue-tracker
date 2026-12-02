import prisma from "@/prisma/client";
import { notFound } from "next/navigation";
import IssueDetail from "./IssueDetail";
import IssueDetailCard from "./IssueDetailCard";
import SelectUser from "./SelectUser";
import { getServerSession } from "next-auth";
import authOptions from "@/app/auth/authOptions";
import { cacheTag, cacheLife } from "next/cache";
import { connection } from "next/server";
import { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

const IssueDetailPage = async ({ params }: Props) => {
  // Session depends on cookies, so it stays OUTSIDE the cached function.
  // This is the dynamic part that loading.tsx covers.
  await connection();
  const session = await getServerSession(authOptions);
  const { id } = await params;

  if (Number.isNaN(Number(id))) notFound();

  const issue = await getIssue(Number(id));

  if (!issue) notFound();

  return (
    <div>
      <article className="flex flex-col md:flex-row gap-8">
        <div className="flex-7/10">
          <IssueDetail issue={issue} />
        </div>
        <div className="flex-3/10 flex flex-col gap-3">
          <IssueDetailCard session={session} issue={issue} />
          {session && <SelectUser issue={issue} />}
        </div>
      </article>
    </div>
  );
};

export default IssueDetailPage;

// Same issue for every user, so it can be cached per id
async function getIssue(id: number) {
  "use cache";
  cacheTag(`issue-${id}`);
  cacheLife("hours");

  return prisma.issue.findUnique({ where: { id } });
}

// Tells Next.js the ids at build time, so params is not "dynamic"
export async function generateStaticParams() {
  const issues = await prisma.issue.findMany({
    select: { id: true },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return issues.map((issues) => ({ id: String(issues.id) }));
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { id } = await params;
  if (Number.isNaN(Number(id))) notFound();

  const issue = await getIssue(Number(id));
  if (!issue) notFound();

  return {
    title: issue?.title,
    description: issue?.description.slice(0, 160),
  };
};
