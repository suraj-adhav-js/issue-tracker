"use client";
import { Button, Theme } from "@radix-ui/themes";
import { useSearchParams, useRouter } from "next/navigation";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { MdOutlineKeyboardDoubleArrowLeft } from "react-icons/md";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";

interface Props {
  itemCount: number;
  pageSize: number;
  currentPage: number;
}

const Pagination = ({ itemCount, pageSize, currentPage }: Props) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const totalPage = Math.ceil(itemCount / pageSize);

  const changePage = (page: Number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    router.push("?" + params.toString());
  };

  if (totalPage <= 1) return null;

  return (
    <Theme accentColor="gray" asChild>
      <div className="flex justify-end mt-5">
        <div className="flex gap-2 items-center">
          <Button
            size={{ initial: "1", md: "2" }}
            variant="outline"
            disabled={currentPage === 1}
            onClick={() => changePage(1)}
          >
            <MdOutlineKeyboardDoubleArrowLeft className="text-gray-700 md:text-lg" />
          </Button>
          <Button
            size={{ initial: "1", md: "2" }}
            variant="outline"
            disabled={currentPage === 1}
            onClick={() => changePage(currentPage - 1)}
          >
            <MdOutlineKeyboardArrowLeft className="text-gray-700 md:text-lg" />
          </Button>
          <span className="text-gray-700 text-xs md:text-base ">
            Page {currentPage} of {totalPage}{" "}
          </span>
          <Button
            size={{ initial: "1", md: "2" }}
            variant="outline"
            disabled={currentPage === totalPage}
            onClick={() => changePage(currentPage + 1)}
          >
            <MdOutlineKeyboardArrowRight className="text-gray-700 md:text-lg" />
          </Button>
          <Button
            size={{ initial: "1", md: "2" }}
            variant="outline"
            disabled={currentPage === totalPage}
            onClick={() => changePage(totalPage)}
          >
            <MdOutlineKeyboardDoubleArrowRight className="text-gray-700 md:text-lg" />
          </Button>
        </div>
      </div>
    </Theme>
  );
};

export default Pagination;
