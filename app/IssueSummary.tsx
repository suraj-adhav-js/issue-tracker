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
    { label: "Open", value: open, status: "OPEN", color: "text-red-600" },
    {
      label: "In Progress",
      value: inProgress,
      status: "IN_PROGRESS",
      color: "text-orange-600",
    },
    { label: "Closed", value: closed, status: "CLOSED", color: "text-blue-600" },
  ];

  return (  
    <div className="flex gap-2 md:gap-5 justify-between">
      {items.map((item) => {
        return (
          <div
            key={item.status}
            className="flex-1 py-2 px-1 md:p-3 flex justify-center border border-gray-300 hover:bg-[#fff5f5] rounded-lg"
          >
            <Link href={`/issues?status=${item.status}`} className="flex items-center gap-2 md:gap-2.5">
              <span className={`text-2xl md:text-4xl ${item.color}`}>
                {item.value}
              </span>
              <span className="flex flex-col">
                <h3 className="font-semibold! text-gray-800! text-xs md:text-base!">{item.label}</h3>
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
