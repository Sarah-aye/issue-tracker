import { Button } from "@radix-ui/themes";
import { Link } from "@radix-ui/themes";

export default function Home() {
  return (
    <div className="text-zinc-900">
      <Button>
        <Link href="/issues/new" className="">
          New Issue
        </Link>
      </Button>
    </div>
  );
}
