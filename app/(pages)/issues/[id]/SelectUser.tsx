"use client";
import { Skeleton } from "@/app/components";
import { Issue, Status, User } from "@/app/generated/prisma/client";
import { Avatar, Card, Flex, Select } from "@radix-ui/themes";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { PiUserCircleDashedLight } from "react-icons/pi";
import toast, { Toaster } from "react-hot-toast";
import { getInitials } from "@/app/lib/utils";

interface Props{
  issue: Issue,
  onChangeIssueStatus: (status:Status)=>void
}

const SelectUser = ({ issue, onChangeIssueStatus }: Props) => {
  const {
    data: users,
    error,
    isLoading,
  } = useQuery({
    queryKey: ["users"],
    queryFn: () => axios.get<User[]>("/api/users").then((res) => res.data),
    staleTime: 60 * 1000,
    retry: 3,
  });

  if (isLoading)
    return (
      <Card size="3">
        <Skeleton />
      </Card>
    );

  if (error) return null;

  return (
    <>
      <Card size="3">
        <Flex direction="column">
          <h3 className="mb-3">Assignee</h3>
          <Select.Root
            defaultValue={issue.assignedToUserId || " "}
            onValueChange={async (user) => {
              user = user.trim();
              const storedIssueStatus = issue.status;
              const condition = user ? "IN_PROGRESS" : "OPEN"
              try {
                onChangeIssueStatus(condition)
                await axios.patch("/api/issues/" + issue.id, {
                  assignedToUserId: user || null,
                  status: condition
                });
              } catch (err) {
                onChangeIssueStatus(storedIssueStatus)
                toast.error("Change could not be save");
              }
            }}
          >
            <Select.Trigger />
            <Select.Content position="popper">
              <Select.Group>
                <Select.Label className="p-0 m-0">Suggestion</Select.Label>
                <Select.Separator />
                <Select.Item value=" ">
                  <div className="flex flex-row gap-2 items-center">
                    <PiUserCircleDashedLight
                      color="gray"
                      opacity={0.9}
                      size="25px"
                    />
                    <span>Unassigned</span>
                  </div>
                </Select.Item>
                {users?.map((user) => {
                  return (
                    <Select.Item key={user.id} value={user.id}>
                      <div className="flex items-center gap-2">
                        <Avatar
                          src={user.image ?? undefined }
                          size="1"
                          radius="full"
                          referrerPolicy="no-referrer"
                          fallback={getInitials(user.name ?? "")}
                          className=" border border-gray-300"
                        ></Avatar>
                        <span className="capitalize">{user.name}</span>
                      </div>
                    </Select.Item>
                  );
                })}
              </Select.Group>
            </Select.Content>
          </Select.Root>
        </Flex>
      </Card>
      <Toaster />
    </>
  );
};

export default SelectUser;
