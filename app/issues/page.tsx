import prisma from "@/prisma/client";
import { Status } from "@prisma/client";
import { Suspense } from "react";
import IssuesActions from "./list/issuesActions";

import Pagination from "../components/pagination";
import IssueTable, { columnNames, IssueQuery } from "./list/IssueTable";
import { Flex } from "@radix-ui/themes";
import { Metadata } from "next";
// console.log(process.env.DATABASE_URL);

interface Props {
  searchParams: IssueQuery;
}

const issuesPage = async ({ searchParams }: Props) => {
  //never forget to await searchParams because it returns a promise
  const params = await searchParams;

  // do not send to the backend anything that is not a valid prisma/client status
  const validStatuses = Object.values(Status);

  const status = validStatuses.includes(params.status as Status)
    ? (params.status as Status)
    : undefined;

  const orderBy = columnNames.includes(params.orderBy)
    ? { [params.orderBy]: "asc" }
    : undefined;

  const page = parseInt(params.page) || 1;
  const pageSize = 10;
  const issues = await prisma.issue.findMany({
    where: {
      status,
    },
    orderBy,
    skip: (page - 1) * pageSize,
    take: pageSize,
  });

  const issueCount = await prisma.issue.count({
    where: {
      status,
    },
  });

  // columns.map((column) => console.log(column.label));

  return (
    <Suspense>
      <Flex direction="column" gap="3">
        <IssuesActions />
        <IssueTable searchParams={params} issues={issues} />

        <Pagination
          pageSize={pageSize}
          itemCount={issueCount}
          currentPage={page}
        />
      </Flex>
    </Suspense>
  );
};
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Issue-Tracker-Issues page",
  description: "View all the project project issues",
};

export default issuesPage;
