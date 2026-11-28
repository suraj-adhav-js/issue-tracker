import { StatusBedge } from "@/app/components";
import { Issue, Status } from "@/app/generated/prisma/client";
import { Table } from "@radix-ui/themes";
import Link from "next/link";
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
        <Table.Row className="md:flex">
          {columns.map((column) => {
            //checking active column
            const isActive = column.value === orderBy;

            //If col url has asc converting to desc vice versa
            let nextOrder = "asc";
            if (isActive && validOrder === "asc") {
              //This block only going to run when isActive is true
              nextOrder = "desc";
            }

            return (
              <Table.ColumnHeaderCell
                key={column.value}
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
                  className=""
                >
                  {column.label}
                  <FaArrowUpLong
                    className={`inline-block mb-1 transition-all duration-100 ease-in-out ${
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
        {issues.map((issue) => {
          return (
            <Table.Row key={issue.id} className="md:flex">
              <Table.RowHeaderCell className="md:flex-1">
                <Link href={`/issues/${issue.id}`}>{issue.title}</Link>
                <div className="md:hidden">
                  <StatusBedge status={issue.status} />
                </div>
              </Table.RowHeaderCell>
              <Table.Cell className="hidden md:table-cell md:flex-none md:min-w-32.5 text-center">
                <StatusBedge status={issue.status} />
              </Table.Cell>
              <Table.Cell className="hidden md:table-cell md:flex-none">
                {issue.createdAt.toDateString()}
              </Table.Cell>
            </Table.Row>
          );
        })}
      </Table.Body>
    </Table.Root>
  );
};

const columns = [
  { label: "Issue Name", value: "title", className: "md:flex-1 " },
  {
    label: "Status",
    value: "status",
    className: "hidden md:table-cell md:flex-none md:min-w-32.5 text-center",
  },
  {
    label: "Created At",
    value: "createdAt",
    className: "hidden md:table-cell md:flex-none md:min-w-32.5 text-center",
  },
];

export const columnNames = columns.map((column) => column.value);

export default IssueTable;
