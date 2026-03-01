import { Issue, Status } from "@prisma/client";
import { Card, Flex, Text } from "@radix-ui/themes";
import Link from "next/link";
import React from "react";

interface Props {
  open: number;
  inProgress: number;
  closed: number;
}

const IssueSummary = ({ open, inProgress, closed }: Props) => {
  const containers: {
    label: string;
    value: number;
    status: Status;
  }[] = [
    { label: "Open Issues", value: open, status: "OPEN" },
    { label: "In Progress", value: inProgress, status: "IN_PROGRESS" },
    { label: "closed", value: closed, status: "CLOSED" },
  ];
  return (
    <Flex gap="3">
      {containers.map((container) => (
        <Card key={container.label}>
          <Flex direction="column" gap="3">
            <Link
              href={`/issues?status=${container.status}`}
              className="font-medium text-sm"
            >
              {container.label}
            </Link>
            <Text className="font-bold">{container.value}</Text>
          </Flex>
        </Card>
      ))}
    </Flex>
  );
};

export default IssueSummary;
