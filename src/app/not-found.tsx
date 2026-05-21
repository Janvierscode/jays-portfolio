import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="section-shell grid min-h-[70vh] place-items-center py-24 text-center">
      <div>
        <p className="text-sm uppercase text-primary">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-normal sm:text-6xl">
          This signal drifted.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
          The page you are looking for is not in the current portfolio orbit.
        </p>
        <Button asChild className="mt-8" variant="magnetic" size="lg">
          <Link href="/">
            <ArrowLeft className="size-4" />
            Back home
          </Link>
        </Button>
      </div>
    </section>
  );
}
