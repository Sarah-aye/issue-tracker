import { CustomLink, StatusIssueBadge } from "@/app/components/";
import prisma from "@/prisma/client";
import { Button, Table } from "@radix-ui/themes";
import delay from "delay";
import Link from "next/link";
import { Suspense } from "react";
import IssuesActions from "./list/issuesActions";
import { Status } from "@prisma/client";

// console.log(process.env.DATABASE_URL);

interface Props {
  searchParams: { status?: Status };
}

const issuesPage = async ({ searchParams }: Props) => {
  //never forget to await searchParams because it returns a promise
  const params = await searchParams;

  // do not send to the backend anything that is not a valid prisma/client status
  const validStatuses = Object.values(Status);

  const status = validStatuses.includes(params.status as Status)
    ? (params.status as Status)
    : undefined;
  const issues = await prisma.issue.findMany({
    where: {
      status,
    },
  });

  return (
    <Suspense>
      <IssuesActions />

      <Table.Root variant="surface">
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeaderCell>Issues</Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="hidden md:table-cell">
              Status
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="hidden md:table-cell">
              Created
            </Table.ColumnHeaderCell>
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
    </Suspense>
  );
};
export const dynamic = "force-dynamic";

export default issuesPage;
