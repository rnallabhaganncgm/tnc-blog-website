import { Separator } from "@/components/ui/separator";
import { Post } from "@/types";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Reply } from "lucide-react";

interface PinnedArticlesProps {
  posts: Post[];
}

// Helper to strip HTML tags
const stripHtml = (htmlString: string): string => {
  if (!htmlString) return "";
  return htmlString.replace(/<[^>]*>/g, "").replace(/\n/g, " ").trim();
};

const PinnedArticles = ({ posts }: PinnedArticlesProps) => {
  const mainPost = posts[0];

  // Example: get formatted date/time
  const postDate = new Date(mainPost.post_date);
  const formattedDate = postDate.toLocaleDateString();
  const formattedTime = postDate.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="p-4 sm:p-6 sm:pt-0 sm:pb-0 border-t lg:border-t-0 lg:border-l lg:border-r border-border flex flex-col h-full">
      <h1 className="text-2xl font-bold text-center mb-5">
        <Link
          href={`/${mainPost.slug}`}
          className="hover:underline hover:text-primary transition-colors"
        >
          {mainPost.post_title}
        </Link>
      </h1>

      {/* 🖼️ Main pinned article (styled like your card) */}
      <Link
        href={`/${mainPost.slug}`}
        className="block w-full max-w-full bg-white rounded-3xl overflow-hidden shadow-lg transition-transform hover:scale-[1.01] duration-200"
      >
        {/* Image Section */}
        <div className="relative aspect-video sm:aspect-[4/3] md:aspect-[5/3] overflow-hidden">
          {mainPost.thumbnail_url ? (
            <Image
              src={mainPost.thumbnail_url}
              alt={mainPost.post_title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 50vw"
              unoptimized
            />
          ) : (
            <div className="bg-gray-200 w-full h-full" />
          )}
        </div>

        {/* Content Overlay Section */}
        <div className="p-4 sm:p-5 bg-[#1C1C1E] -mt-6 sm:-mt-8 rounded-t-2xl relative z-10 space-y-3">
          {/* Category + Title + Icon */}
          <div className="flex justify-between items-start gap-3">
            <div className="flex-1 space-y-2">
              <span className="text-primary font-medium text-sm">
                {mainPost.category_name}
              </span>
              <p className="text-sm font-normal line-clamp-2 text-background">
                {mainPost.excerpt
                  ? mainPost.excerpt
                  : stripHtml(mainPost.post_content).slice(0, 120) + "..."}
              </p>
            </div>
            <Reply
              className="text-gray-400 w-6 h-6 sm:w-8 sm:h-8 shrink-0 "
              style={{ transform: "scaleX(-1)" }}
            />
          </div>

          {/* Timing + Date */}
          <div className="flex justify-between items-center text-sm text-gray-400 font-medium">
            <span>{formattedTime} ago</span>
            <span>{formattedDate}</span>
          </div>
        </div>
      </Link>


      {/* 📰 Remaining articles (unchanged) */}
      <div className="space-y-5 mt-5">
        {posts.slice(1, 4).map((a, i) => (
          <div key={a.ID}>
            <article className="space-y-2">
              <Link
                href={`/${a.slug}`}
                className="text-lg font-medium leading-tight hover:text-primary transition-colors duration-200"
              >
                {a.post_title}
              </Link>
              <p className="text-gray-600 text-sm line-clamp-2 mt-2">
                {a.excerpt
                  ? a.excerpt
                  : stripHtml(a.post_content).slice(0, 150) + "..."}
              </p>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className="text-gray-400 text-[0.8125rem]">
                    {new Date(a.post_date).toLocaleTimeString(undefined, {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}{" "}
                    ago
                  </span>
                  <span className="text-gray-400 text-[0.8125rem]">•</span>
                  <span className="text-primary text-[0.8125rem]">
                    {a.category_name}
                  </span>
                </div>
                <span className="text-gray-400 text-[0.8125rem]">
                  {new Date(a.post_date).toLocaleDateString()}
                </span>
              </div>
            </article>
            {i !== posts.length - 1 && (
              <Separator className="mt-3 bg-[#00000033]" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PinnedArticles;
