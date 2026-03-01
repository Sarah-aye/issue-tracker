import { CustomLink, StatusIssueBadge } from "@/app/components/";
import prisma from "@/prisma/client";
import { Button, Table } from "@radix-ui/themes";
import delay from "delay";
import Link from "next/link";
import { Suspense } from "react";
import IssuesActions from "./list/issuesActions";
import { Issue, Status } from "@prisma/client";
import NextLink from "next/link";
import { ArrowUpIcon } from "@radix-ui/react-icons";
import Pagination from "../components/pagination";

// console.log(process.env.DATABASE_URL);

interface Props {
  searchParams: {
    status?: Status;
    orderBy: keyof Issue;
    page: string;
  };
}

const issuesPage = async ({ searchParams }: Props) => {
  //never forget to await searchParams because it returns a promise
  const params = await searchParams;

  const columns: { label: string; value: keyof Issue; className?: string }[] = [
    { label: "Issue", value: "title" },
    { label: "Status", value: "status", className: "hidden md:table-cell" },
    {
      label: "CreatedAt",
      value: "createdAt",
      className: "hidden md:table-cell",
    },
  ];

  // do not send to the backend anything that is not a valid prisma/client status
  const validStatuses = Object.values(Status);

  const status = validStatuses.includes(params.status as Status)
    ? (params.status as Status)
    : undefined;

  const orderBy = columns.map((column) => column.value).includes(params.orderBy)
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
      <IssuesActions />

      <Table.Root variant="surface">
        <Table.Header>
          <Table.Row>
            {columns.map((column) => (
              <Table.ColumnHeaderCell
                key={column.value}
                className={column.className}
              >
                <NextLink
                  href={{
                    query: { ...params, orderBy: column.value },
                  }}
                >
                  {column.label}
                  {column.value === params.orderBy && (
                    <ArrowUpIcon className="inline" />
                  )}
                </NextLink>
              </Table.ColumnHeaderCell>
            ))}
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {issues.map((issue) => (
            <Table.Row key={issue.id}>
              <Table.Cell>
                <CustomLink href={`/issues/${issue.id}`}>
                  {issue.title}
                </CustomLink>

                <div className="block md:hidden">
                  <StatusIssueBadge status={issue.status}></StatusIssueBadge>
                </div>
              </Table.Cell>

              <Table.Cell className="hidden md:table-cell">
                <StatusIssueBadge status={issue.status}></StatusIssueBadge>
              </Table.Cell>
              <Table.Cell className="hidden md:table-cell">
                {issue.createdAt.toDateString()}
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
      <div className="mt-3">
        <Pagination
          pageSize={pageSize}
          itemCount={issueCount}
          currentPage={page}
        />
      </div>
    </Suspense>
  );
};
export const dynamic = "force-dynamic";

export default issuesPage;
