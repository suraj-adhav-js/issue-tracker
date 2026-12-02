"use client";
import issues_tracker from "@/public/issues-tracker.svg";
import {
  Avatar,
  Box,
  Button,
  Container,
  DropdownMenu,
  Flex,
  Text,
} from "@radix-ui/themes";
import { signIn, signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { PiSignOutBold } from "react-icons/pi";
import Skeleton from "./Skeleton";
import { getInitials } from "@/app/lib/utils";
import { HiOutlineMenuAlt3 } from "react-icons/hi";

const NavBar = () => {
  return (
    <nav className="border-b border-gray-200 mb-10">
      <Container size="4" px="4">
        <Flex align={"center"} justify={"between"}>
          <Link
            href="/"
            className="flex flex-row items-center gap-1 font-bold "
          >
            <Image
              src={issues_tracker}
              alt="issues tracker logo"
              className="max-w-50 py-2"
              loading="eager"
            ></Image>
          </Link>

          <div className="flex justify-around gap-6 text-sm md:text-lg">
            <div className="hidden md:block">
              {" "}
              {/* Hiding nav links on mobile */}
              <Suspense fallback={<LinkList currentPath={null} />}>
                <NavLinks />
              </Suspense>
            </div>
            <AuthStatus />
          </div>
        </Flex>
      </Container>
    </nav>
  );
};

const NavLinks = () => {
  const currentPath = usePathname();
  return <LinkList currentPath={currentPath} />;
};

const LinkList = ({ currentPath }: { currentPath?: string | null }) => {
  const links = [
    { label: "Dashboard", href: "/" },
    { label: "Issues", href: "/issues" },
  ];
  return (
    <ul className="flex flex-col md:flex-row gap-1 md:gap-7 my-1.5 md:my-0">
      {links.map((link) => {
        return (
          <li key={link.label}>
            <Link
              href={link.href}
              className={`${
                currentPath === link.href ? "text-zinc-900" : "text-zinc-500 "
              } transition-color`}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

const AuthStatus = () => {
  const { status, data: session } = useSession();

  if (status === "loading") {
    return <Skeleton width="4rem" />;
  }

  if (status === "unauthenticated") {
    return (
      <>
        <Button className="hidden! md:block!" onClick={() => signIn()}>
          {/*sign button for pc*/}
          Sign In
        </Button>
        <div className="md:hidden">
          {/*hambarger menu for mobile*/}
          <DropdownMenu.Root>
            <DropdownMenu.Trigger>
              <Button>
                <HiOutlineMenuAlt3 className="font-bold text-lg" />
              </Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content
              align="end"
              side="bottom"
              sideOffset={8}
              className="min-w-50!"
            >
              <div className="py-1 pl-3">Menu</div>
              <span className="block w-full h-0.75 border-b border-gray-300 mb-2"></span>
              <div className="md:hidden!">
                {" "}
                {/*hidding nav links from dropdown in pc version*/}
                <div className="pl-3">
                  <Suspense fallback={<LinkList currentPath={null} />}>
                    <NavLinks />
                  </Suspense>
                </div>
                <span className="block w-full h-0.75 border-b border-gray-300 mb-2"></span>
              </div>

              <Button className="" onClick={() => signIn()}>
                Sign In
              </Button>
            </DropdownMenu.Content>
          </DropdownMenu.Root>
        </div>
      </>
    );
  }

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        <div>
          <Avatar
            size={"2"}
            radius="full"
            referrerPolicy="no-referrer"
            src={session?.user?.image ?? undefined}
            fallback={getInitials(session?.user?.name ?? "")}
          />
        </div>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="end" side="bottom" sideOffset={8}>
        <Flex gap="3" align="center" className="p-2  ">
          <Avatar
            size="3"
            src={session?.user?.image ?? undefined}
            referrerPolicy="no-referrer"
            radius="full"
            fallback={getInitials(session?.user?.name ?? "")}
          />
          <Box>
            <Text as="div" size="2" weight="bold">
              {session?.user?.name}
            </Text>
            <Text as="div" size="2" color="gray">
              {session?.user?.email}
            </Text>
          </Box>
        </Flex>
        <span className="block w-full h-0.75 border-b border-gray-300 mb-2"></span>
        <div className="md:hidden!">
          {/*hidding nav links from dropdown in pc version*/}
          <div className="pl-3">
            <Suspense fallback={<LinkList currentPath={null} />}>
              <NavLinks />
            </Suspense>
          </div>
          <span className="block w-full h-0.75 border-b border-gray-300 mb-2"></span>
        </div>

        <DropdownMenu.Item>
          <Link
            onClick={() => signOut()}
            href="/api/auth/signin"
            className="flex items-center gap-2"
          >
            <PiSignOutBold />
            Sign Out
          </Link>
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
};

export default NavBar;
