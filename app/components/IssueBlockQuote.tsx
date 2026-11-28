import { Blockquote } from "@radix-ui/themes";
import { Status } from "../generated/prisma/enums";
import { ReactNode } from "react";

interface Props {
  status: Status;
  className?: string;
  children: ReactNode;
}

const statusMap: Record<
  Status,
  { label: string; color: "red" | "orange" | "green" }
> = {
  OPEN: { label: "Open", color: "red" },
  IN_PROGRESS: { label: "In Progress", color: "orange" },
  CLOSED: { label: "Closed", color: "green" },
};

const IssueBlockQuote = ({ status, className, children }: Props) => {
  return (
    <Blockquote color={statusMap[status].color} className={className}>{children}</Blockquote>
  );
};

export default IssueBlockQuote;
