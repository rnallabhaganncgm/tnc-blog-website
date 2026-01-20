import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { BookOpen, StickyNote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiClient } from "@/lib/apiClient";
import { Post } from "@/types";
import { getReadTime, humanizeDate } from "@/lib/utils";
import Link from "next/link";
import SectionHeader from "@/components/section-header";

const EditorsChoice = async () => {
  const posts: Post[] = await apiClient(
    "/api/posts/category/editors-news?limit=4",
    {
      method: "GET",
      cache: "no-store",
    }
  );

  if (!posts || posts.length === 0) return null;

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  return (
    <div className="mx-auto">
      <div className="flex justify-between items-center mb-8">
        <SectionHeader title="Editors" subTitle="Editors" />
        <Button
          variant="outline"
          className="flex items-center gap-2 rounded-md border border-black px-3 py-2 text-sm"
        >
          More Articles <StickyNote />
        </Button>
      </div>
      <div
        className="
          grid grid-cols-1 gap-5
          md:flex md:overflow-x-auto md:snap-x md:snap-mandatory md:pb-4
          lg:grid lg:grid-cols-4 lg:overflow-visible
          scrollbar-hide
        "
      >
        {posts.map((post, index) => (
          <div
            key={index}
            className="
              md:w-1/2 md:flex-shrink-0 md:snap-start
              lg:w-auto
            "
          >
            <Card className="rounded-xl overflow-hidden p-0 border h-full">
              <CardHeader className="p-[0.88rem]">
                <div className="relative h-48 w-full">
                  <Image
                    src={post.thumbnail_url || "/assets/placeholder.jpg"}
                    alt={post.post_title}
                    fill
                    className="object-cover rounded-2xl"
                  />
                </div>
              </CardHeader>
              <CardContent className="px-4 pt-2 pb-0">
                <Link
                  href={post.slug}
                  className="block text-base font-medium mb-2 hover:text-primary line-clamp-2"
                >
                  {post.post_title}
                </Link>
              </CardContent>
              <CardFooter className="px-4 pb-4">
                <div className="flex items-center justify-between w-full text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <span>{humanizeDate(post.post_date)}</span>
                    <span className="mx-1">•</span>
                    <span>{formatDate(post.post_date)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    <span>{getReadTime(post.post_content)}</span>
                  </div>
                </div>
              </CardFooter>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EditorsChoice;
