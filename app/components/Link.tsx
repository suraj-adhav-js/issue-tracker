import NextLink from "next/link";
import { Link as RedixLink } from "@radix-ui/themes";
import { ReactNode } from "react";

import type { ComponentProps } from "react";

type NextLinkProps = ComponentProps<typeof NextLink>;

interface Props {
  href: NextLinkProps["href"];
  children: ReactNode;
  className?: string
}

const Link = ({ href, children, className }: Props) => {
  return (
    <RedixLink asChild  underline="hover">
      <NextLink className={className} href={href} style={{ textTransform: "capitalize" }}>
        {children}
      </NextLink>
    </RedixLink>
  );
};

export default Link;
