import { Button } from "@radix-ui/themes";
import Link from "next/link";
import { MdAdd } from "react-icons/md";
import { Select } from "@radix-ui/themes";
import IssueStatusFilter from "./IssueStatusFilter";
import { Suspense } from "react";

const IssueActions = () => {
  return (
    <div className="flex flex-col gap-5 md:flex-row justify-between mb-3">
      <h1 className="text-3xl md:text-3xl">Issues</h1>
      <div className="flex justify-between gap-2">
        <Suspense
          fallback={
            <Select.Root>
              <Select.Trigger placeholder="Select A Filter" />
            </Select.Root>
          }
        >
          <IssueStatusFilter />
        </Suspense>
        <div>
          <Button asChild>
            <span className="gap-1!">
              <MdAdd fontWeight="800" className="text-base lg:text-lg pr-[-10px]" />
              <Link href="/issues/new">Add issue</Link>
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default IssueActions;
