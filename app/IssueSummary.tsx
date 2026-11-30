import React from "react";
import { Status } from "./generated/prisma/enums";
import { Card, Flex } from "@radix-ui/themes";
import Link from "next/link";

interface Props {
  open: number;
  closed: number;
  inProgress: number;
}

const IssueSummary = ({ open, closed, inProgress }: Props) => {
  const items: {
    label: string;
    value: number;
    status: Status;
    color: string;
  }[] = [
    { label: "Open", value: open, status: "OPEN", color: "text-[#ce2c31]" },
    {
      label: "In Progress",
      value: inProgress,
      status: "IN_PROGRESS",
      color: "text-[#6e56cf]",
    },
    { label: "Closed", value: closed, status: "CLOSED", color: "text-[#218358]" },
  ];

  return (  
    <div className="flex border border-gray-300 rounded-lg [&>div:last-child]:border-none">
      {items.map((item) => {
        return (
          <div
            key={item.status}
            className="flex-1 py-3 pl-4 border-r border-gray-300 hover:bg-[#fff5f5]"
          >
            <Link href={`/issues?status=${item.status}`} className="flex gap-3">
              <span className={`text-4xl ${item.color}`}>
                {item.value}
              </span>
              <span className="flex flex-col">
                <h3 className="font-semibold! text-gray-800! text-base">{item.label}</h3>
                <span className="text-xs text-gray-400 -mt-0.5">
                  {item.value === 1 ? "issue" : "issues"}
                </span>
              </span>
            </Link>
          </div>
        );
      })}
    </div>
  );
};

export default IssueSummary;
