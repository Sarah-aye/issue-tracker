import { Button } from "@radix-ui/themes";
import Link from "next/link";
import Pagination from "./components/pagination";
import LatestIssues from "./LatestIssues";

export default async function Home({
  searchParams,
}: {
  searchParams: { page: string };
}) {
  const params = await searchParams;
  return (
    <LatestIssues />
    // <Pagination
    //   itemCount={100}
    //   pageSize={10}
    //   currentPage={parseInt(params.page)}
    // ></Pagination>
  );
}
