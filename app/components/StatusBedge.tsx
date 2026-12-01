import { Badge } from "@radix-ui/themes";
import { Status } from "../generated/prisma/enums";

interface Props {
  status: Status;
  className?: string
}

const statusMap: Record<
  Status,
  { label: string; color: "red" | "orange" | "blue" }
> = {
  OPEN: { label: "Open", color: "red" },
  IN_PROGRESS: { label: "In Progress", color: "orange" },
  CLOSED: { label: "Closed", color: "blue" },
};

const StatusBedge = ({ status, className }: Props) => {
  return (
    <div >
      <Badge size="2" highContrast variant="soft" color={statusMap[status].color} className={className}>{statusMap[status].label}</Badge>
    </div>
  );
};

export default StatusBedge;
