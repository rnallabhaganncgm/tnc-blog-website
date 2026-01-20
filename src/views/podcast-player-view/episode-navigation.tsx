import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const EpisodeNavigation = () => {
  return (
    <div className="pt-8 border-t mt-12">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        <Button variant="ghost" asChild className="gap-2">
          <Link href="#">
            <ChevronLeft className="h-4 w-4" />
            Previous Episode
          </Link>
        </Button>

        <Button
          variant="outline"
          className="rounded-full px-8 border-muted-foreground/30"
          asChild
        >
          <Link href="/podcast">Back to Markets Daily</Link>
        </Button>

        <Button variant="ghost" asChild className="gap-2">
          <Link href="#">
            Next Episode
            <ChevronRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
};
