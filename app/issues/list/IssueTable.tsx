import { CustomLink, StatusIssueBadge } from "@/app/components";
import { Issue, Status } from "@prisma/client";
import { ArrowUpIcon } from "@radix-ui/react-icons";
import { Table } from "@radix-ui/themes";
import NextLink from "next/link";
import React from "react";

export interface IssueQuery {
  status?: Status;
  orderBy: keyof Issue;
  page: string;
}

interface Props {
  searchParams: IssueQuery;
  issues: Issue[];
}

const IssueTable = async ({ searchParams, issues }: Props) => {
  const params = await searchParams;

  return (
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
  );
};

const columns: { label: string; value: keyof Issue; className?: string }[] = [
  { label: "Issue", value: "title" },
  { label: "Status", value: "status", className: "hidden md:table-cell" },
  {
    label: "CreatedAt",
    value: "createdAt",
    className: "hidden md:table-cell",
  },
];
export const columnNames = columns.map((column) => column.value);

export default IssueTable;
