import { StatusBedge, Link } from "@/app/components";
import { Issue, Status } from "@/app/generated/prisma/client";
import { Table } from "@radix-ui/themes";
import { FaArrowUpLong } from "react-icons/fa6";

interface Props {
  issues: Issue[];
  orderBy?: string;
  validOrder?: string;
  status?: Status;
}

const IssueTable = ({ issues, status, orderBy, validOrder }: Props) => {
  return (
    <Table.Root variant="surface">
      <Table.Header>
        <Table.Row>
          {columns.map((column) => {
            // checking active column
            const isActive = column.value === orderBy;

            // if the url has asc, switch to desc and vice versa
            const nextOrder = isActive && validOrder === "asc" ? "desc" : "asc";

            return (
              <Table.ColumnHeaderCell
                key={column.value}
                justify={column.justify}
                className={column.className}
              >
                <Link
                  href={{
                    query: {
                      status,
                      orderBy: column.value,
                      order: nextOrder,
                    },
                  }}
                >
                  {column.label}
                  <FaArrowUpLong
                    className={`inline-block mb-1 ml-1 transition-all duration-100 ease-in-out ${
                      isActive
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-1"
                    } ${isActive && validOrder === "desc" ? "rotate-180" : ""}`}
                  />
                </Link>
              </Table.ColumnHeaderCell>
            );
          })}
        </Table.Row>
      </Table.Header>

      <Table.Body>
        {issues.map((issue) => (
          <Table.Row key={issue.id}>
            {/* max-w-0 lets the cell shrink, so truncate can kick in */}
            <Table.RowHeaderCell className="max-w-0">
              <div className="truncate" title={issue.title}>
                <Link href={`/issues/${issue.id}`}>{issue.title}</Link>
              </div>

              {/* badge under the title on mobile only */}
              <div className="md:hidden mt-1">
                <StatusBedge status={issue.status} />
              </div>
            </Table.RowHeaderCell>

            <Table.Cell
              justify="center"
              className="hidden md:table-cell whitespace-nowrap"
            >
              <StatusBedge status={issue.status} />
            </Table.Cell>

            <Table.Cell
              justify="end"
              className="hidden md:table-cell whitespace-nowrap"
            >
              {issue.createdAt.toDateString()}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
};

const columns: {
  label: string;
  value: keyof Issue;
  justify: "start" | "center" | "end";
  className?: string;
}[] = [
  // takes all the leftover space, pushing the other two columns to the right
  {
    label: "Issue Name",
    value: "title",
    justify: "start",
    className: "w-full",
  },
  {
    label: "Status",
    value: "status",
    justify: "center",
    className: "hidden md:table-cell whitespace-nowrap",
  },
  {
    label: "Created At",
    value: "createdAt",
    justify: "end",
    className: "hidden md:table-cell whitespace-nowrap",
  },
];

export const columnNames = columns.map((column) => column.value);

export default IssueTable;
