"use client";
import { useSession } from "next-auth/react";
import IssueDetailCard from "./IssueDetailCard";
import { Issue, Status } from "@/app/generated/prisma/client";
import SelectUser from "./SelectUser";
import { useState } from "react";
import MarkClosed from "./MarkClosed";

interface Props {
  issue: Issue;
}

const IssueDetailAside = ({ issue }: Props) => {
  const session = useSession();
  const [issueStatus, setIssueStatus] = useState<Status>(issue.status);
  const handleIssueStatus = (status: Status) => {
    setIssueStatus(status);
  };
  return (
    <>
      <IssueDetailCard
        session={session.data}
        issueStatus={issueStatus}
        issue={issue}
      />
      {session.status === 'authenticated' && (<div>

        <SelectUser issue={issue} onChangeIssueStatus={handleIssueStatus} /><br/>
        <MarkClosed issueId={issue.id} issueStatus={issueStatus} onChangeIssueStatus={handleIssueStatus}/>
      </div>
      )}
    </>
  );
};

export default IssueDetailAside;
