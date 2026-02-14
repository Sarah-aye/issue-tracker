"use client";

import { Button, TextField } from "@radix-ui/themes";
// import SimpleMDE from "react-simplemde-editor";
import "easymde/dist/easymde.min.css";
import dynamic from "next/dynamic";

const NewIssuePage = () => {
  // unless the input is done dynamically, the bug is persistent
  const SimpleMDE = dynamic(() => import("react-simplemde-editor"), {
    ssr: false,
  });
  return (
    <div className="max-w-xl space-y-3 ">
      <TextField.Root placeholder="Title" />

      <SimpleMDE placeholder="Description" />
      <Button type="submit">Create New Issue</Button>
    </div>
  );
};

export default NewIssuePage;
