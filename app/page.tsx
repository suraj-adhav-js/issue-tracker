import { Button, Container, Spinner } from "@radix-ui/themes";
import NavBar from "./components/NavBar";
import LatestIssues from "./LatestIssues";
import { Suspense } from "react";

interface Props {
  searchParams: Promise<{ page: string }>;
}

export default async function Home() {
  return (
    <>
      <NavBar />
      <Container size="4" px="4">
        <Suspense
          fallback={
            <div className="flex justify-center items-center">
              <Spinner />
            </div>
          }
        >
          <LatestIssues />
        </Suspense>
      </Container>
    </>
  );
}
