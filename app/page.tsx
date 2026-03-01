import { Button } from "@radix-ui/themes";
import Link from "next/link";
import Pagination from "./components/pagination";
import LatestIssues from "./LatestIssues";
import IssueSummary from "./IssueSummary";
import prisma from "@/prisma/client";
import IssueChart from "./IssueChart";

export default async function Home({
  searchParams,
}: {
  searchParams: { page: string };
}) {
  const params = await searchParams;
  const open = await prisma.issue.count({ where: { status: "OPEN" } });
  const inProgress = await prisma.issue.count({
    where: { status: "IN_PROGRESS" },
  });
  const closed = await prisma.issue.count({ where: { status: "CLOSED" } });
  return (
    <IssueChart open={open} inProgress={inProgress} closed={closed} />
    // <LatestIssues />
    // <Pagination
    //   itemCount={100}
    //   pageSize={10}
    //   currentPage={parseInt(params.page)}
    // ></Pagination>
  );
}
