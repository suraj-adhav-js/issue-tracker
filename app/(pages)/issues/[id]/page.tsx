import prisma from "@/prisma/client";
import { notFound } from "next/navigation";
import IssueDetail from "./IssueDetail";
import IssueDetailCard from "./IssueDetailCard";
import { connection } from "next/server";
import SelectUser from "./SelectUser";
import { getServerSession } from "next-auth";
import authOptions from "@/app/auth/authOptions";
import { Metadata } from "next";
import { cache } from "react";


interface Props {
  params: Promise<{ id: string }>;
}

const IssueDetailPage = async ({ params }: Props) => {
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

const getIssue = cache((id: number) =>{
  return prisma.issue.findUnique({ where: { id } })
});

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { id } = await params;

  if (Number.isNaN(Number(id))) notFound();

  const issue = await getIssue(Number(id));

  return {
    title: issue?.title,
    description: issue?.description.slice(0, 160),
  };
};

