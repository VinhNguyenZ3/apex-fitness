import Navbar from "@/components/Navbar";
import WorkoutsClient from "@/components/WorkoutsClient";
import { Suspense } from "react";

export default function WorkoutsPage() {
  return (
    <>
      <Navbar />
      <Suspense>
        <WorkoutsClient />
      </Suspense>
    </>
  );
}
