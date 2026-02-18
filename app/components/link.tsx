"use client";

import React from "react";
import NextLink from "next/link";
import { Link as RadixLink } from "@radix-ui/themes";
import { Suspense } from "react";

// children if the label we placed between the Link component
interface props {
  href: string;
  children: string;
}

const CustomLink = ({ href, children }: props) => {
  return (
    <Suspense>
      <RadixLink asChild>
        <NextLink href={href}>{children}</NextLink>
      </RadixLink>
    </Suspense>
  );
};

export default CustomLink;
