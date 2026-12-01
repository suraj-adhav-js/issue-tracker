import { getInitials } from "@/app/lib/utils";
import prisma from "@/prisma/client";
import { Avatar, Card, Flex, Heading, Table } from "@radix-ui/themes";
import { connection } from "next/server";
import { FaUserCircle } from "react-icons/fa";
import { Link, StatusBedge } from "./components";
import IssueBlockQuote from "./components/IssueBlockQuote";

const LatestIssues = async () => {
  await connection();
  const issues = await prisma.issue.findMany({
    orderBy: { createdAt: "desc" },
    take: 6,
    include: {
      assignedToUser: true,
    },
  });
  return (
    <Card>
      <Heading size="4" mb="3" ml="3" className="text-gray-800!">
        Latest Issues
      </Heading>
      <Table.Root>
        <Table.Body>
          {issues.map((issue) => {
            return (
              <Table.Row key={issue.id}>
                <Table.RowHeaderCell>
                  <IssueBlockQuote status={issue.status}>
                    <Flex direction="column" align="start" gap="1">
                      <Link href={`/issues/${issue.id}`}>{issue.title}</Link>
                      <StatusBedge status={issue.status} />
                    </Flex>
                  </IssueBlockQuote>
                </Table.RowHeaderCell>
                <Table.Cell>
                  <Flex height={"100%"} justify={"center"} align={"center"}>
                    {issue.assignedToUser ? (
                      <Avatar
                      size="4"
                        radius="full"
                        className="border border-gray-300"
                        src={issue.assignedToUser.image ?? undefined}
                        referrerPolicy="no-referrer"
                        fallback={getInitials(issue.assignedToUser.name ?? "" )}
                      />
                    ) : (
                      <FaUserCircle
                        className="w-full text-gray-300"
                        size="2.8rem"
                      />
                    )}
                  </Flex>
                </Table.Cell>
              </Table.Row>
            );
          })}
        </Table.Body>
      </Table.Root>
    </Card>
  );
};

export default LatestIssues;
