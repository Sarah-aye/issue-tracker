import { Button } from "@radix-ui/themes";
import Link from "next/link";
import Pagination from "./components/pagination";

export default function Home() {
  return (
    <Pagination itemCount={100} pageSize={10} currentPage={2}></Pagination>
  );
}
