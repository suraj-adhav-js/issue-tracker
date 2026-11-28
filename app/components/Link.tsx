import NextLink from "next/link";
import { Link as RedixLink } from "@radix-ui/themes";
import { ReactNode } from "react";

import type { ComponentProps } from "react";

type NextLinkProps = ComponentProps<typeof NextLink>;

interface Props {
  href: NextLinkProps["href"];
  children: ReactNode;
}

const Link = ({ href, children }: Props) => {
  return (
    <RedixLink asChild  underline="hover">
      <NextLink href={href} style={{ textTransform: "capitalize" }}>
        {children}
      </NextLink>
    </RedixLink>
  );
};

export default Link;
