"use client";

import { Select } from "@radix-ui/themes";
import React from "react";

const AsigneeSelect = () => {
  return (
    <Select.Root>
      <Select.Trigger placeholder="Asignee..." />
      <Select.Content>
        <Select.Group>
          <Select.Label>Selection</Select.Label>
          <Select.Item value="1">Sarah John</Select.Item>
        </Select.Group>
      </Select.Content>
    </Select.Root>
  );
};

export default AsigneeSelect;
