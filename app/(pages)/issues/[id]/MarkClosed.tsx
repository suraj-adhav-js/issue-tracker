"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Card, Flex, Heading, Text } from "@radix-ui/themes";
import { FaCircleCheck } from "react-icons/fa6";
import { Status } from "@/app/generated/prisma/enums";
import axios from "axios";
import { Issue } from "@/app/generated/prisma/client";
import toast, { Toaster } from "react-hot-toast";

interface Props {
  issueId: number;
  onChangeIssueStatus: (status: Status) => void;
  issueStatus: Status;
}

const CloseIssueCard = ({
  issueId,
  onChangeIssueStatus,
  issueStatus,
}: Props) => {
  console.log(issueStatus);
  const isClosed = issueStatus === "CLOSED" ? true : false;
  const [isSubmitting, setSubmitting] = useState(false);
  const storingState = issueStatus;

  const closeIssue = async () => {
    try {
      setSubmitting(true);
      onChangeIssueStatus(isClosed ? "OPEN" : "CLOSED");
      await axios.patch(`/api/issues/${issueId}`, {
        status: isClosed ? "OPEN" : "CLOSED",
      });
    } catch (error) {
      toast.error("Change could not be save");
      onChangeIssueStatus(storingState);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div
        className={`border border-dashed border-gray-300 ${isClosed && "bg-blue-50"}  rounded-lg p-5.5`}
      >
        <Flex direction="column" gap="3">
          <Flex align="center" gap="3">
            <span
              className={`size-2 rounded-full  ${isClosed ? "bg-blue-500" : "bg-orange-500"} ring-4  ${isClosed ? "ring-blue-100" : "ring-orange-100"} `}
            />
            <h3>Mark Status</h3>
          </Flex>

          <p className="text-sm text-gray-500!">
            {isClosed
              ? "This issue is closed. Reopen it if the problem comes back."
              : "Fixed and verified? Close this issue to take it off the issue Open or In Progress list"}
          </p>

          <Button
            size="2"
            variant="outline"
            color={isClosed ? "blue" : "gray" }
            loading={isSubmitting}
            onClick={closeIssue}
            className="w-full"
          >
            {isClosed ? "Reopen issue" : "Close issue" }
          </Button>
        </Flex>
      </div>
      <Toaster />
    </>
  );
};

export default CloseIssueCard;
