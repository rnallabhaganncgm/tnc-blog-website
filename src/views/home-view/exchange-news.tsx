import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookOpen, StickyNote } from "lucide-react";
import { apiClient } from "@/lib/apiClient";
import { Post } from "@/types";
import { humanizeDate, getReadTime } from "@/lib/utils";
import SectionHeader from "@/components/section-header";

export default async function ExchangeNews() {

  const posts: Post[] = await apiClient("/api/posts/category/exchange-news?limit=5", {
    method: "GET",
    cache: "no-store",
  });

  if (!posts || posts.length === 0) {
    return (
      <div className="py-20 text-center text-gray-500 text-lg">
        No exchange news articles available 😕
      </div>
    );
  }

  const featuredPost = posts[0];
  const sidePosts = posts.slice(1);

  return (
    <div className="w-full mx-auto p-4 md:p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <SectionHeader title="Exchange" subTitle="Exchange News" />
        <Button
          variant="outline"
          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm "
        >
          More Articles <StickyNote />
        </Button>
      </div>

      {/* Mobile top featured card */}
      <div className="xl:hidden mb-6">
        <FeaturedCard post={featuredPost} />
      </div>

      {/* Grid layout */}
      <div className="xl:grid xl:grid-cols-10 gap-5">
        
        {/* Center featured */}
        <div className="hidden xl:block xl:col-span-4">
          <FeaturedCard post={featuredPost} />
        </div>
        {/* Left side cards */}
        <div className="hidden xl:flex xl:flex-col xl:col-span-3 gap-5">
          {sidePosts.slice(0, 2).map((post) => (
            <SideCard key={post.ID} post={post} />
          ))}
        </div>



        {/* Right side cards */}
        <div className="hidden xl:flex xl:flex-col xl:col-span-3 gap-5">
          {sidePosts.slice(2).map((post) => (
            <SideCard key={post.ID} post={post} />
          ))}
        </div>

        {/* Mobile & Tablet layout */}
        <div className="xl:hidden">
          {/* Tablet grid */}
          <div className="hidden md:grid md:grid-cols-2 gap-5">
            {sidePosts.map((post) => (
              <SideCard key={post.ID} post={post} />
            ))}
          </div>

          {/* Mobile stack */}
          <div className="flex flex-col md:hidden gap-5">
            {sidePosts.map((post) => (
              <SideCard key={post.ID} post={post} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function stripHtml(htmlString: string): string {
  if (!htmlString) return "";
  return htmlString.replace(/<[^>]*>/g, "").replace(/\n/g, " ").trim();
}

function FeaturedCard({ post }: { post: Post }) {
  return (
    <div className="border border-border overflow-hidden h-full p-4 flex flex-col justify-between space-y-10">
      <Link
        href={post.slug}
        className="relative block h-[20rem]  overflow-hidden rounded-2xl flex-shrink-0"
      >
        <Image
          src={post.thumbnail_url || "/placeholder.png"}
          alt={post.post_title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </Link>

      <div className="flex flex-col flex-1 justify-between px-4 space-y-4">
        <div className="space-y-4">
          <Link href={post.slug} className="hover:text-primary block">
            <h2 className="text-2xl font-medium line-clamp-2">{post.post_title}</h2>
          </Link>
          <p className="text-secondary-text text-base line-clamp-3 mt-5">
            {post.excerpt || stripHtml(post.post_content).slice(0, 160) + "..."}
          </p>
        </div>

        <div className="flex justify-between text-sm pt-4 text-muted-foreground">
          <span>{humanizeDate(post.post_date)}</span>
          <div className="flex items-center gap-2 mt-2 sm:mt-0">
            <BookOpen className="w-4 h-4" />
            <span>{getReadTime(post.post_content)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SideCard({ post }: { post: Post }) {
  return (
    <div className="rounded-lg overflow-hidden">
      <Link
        href={post.slug}
        className="relative block h-[11.5rem] overflow-hidden rounded-2xl"
      >
        <Image
          src={post.thumbnail_url || "/placeholder.png"}
          alt={post.post_title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </Link>
      <div className="p-4">
        <Link href={post.slug} className="hover:text-primary block">
          <h2 className="text-xl font-medium mb-4 line-clamp-2">{post.post_title}</h2>
        </Link>
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>{humanizeDate(post.post_date)}</span>
          <div className="flex items-center gap-2 mt-2 sm:mt-0">
            <BookOpen className="w-4 h-4" />
            <span>{getReadTime(post.post_content)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
