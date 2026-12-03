"use client";
import { useSession } from "next-auth/react";
import IssueDetailCard from "./IssueDetailCard";
import { Issue, Status } from "@/app/generated/prisma/client";
import SelectUser from "./SelectUser";
import { useState } from "react";

interface Props {
  issue: Issue;
}

const IssueDetailAside = ({ issue }: Props) => {
  const session = useSession();
  const [issueStatus, setIssueStatus] = useState<Status>(issue.status);
const handleIssueStatus = (status:Status)=>{
    setIssueStatus(status);
}
  return (
    <>
      <IssueDetailCard session={session.data} issueStatus={issueStatus} issue={issue} />
      {session && <SelectUser issue={issue} onChangeIssueStatus={handleIssueStatus}/>}
    </>
  );
};

export default IssueDetailAside;
