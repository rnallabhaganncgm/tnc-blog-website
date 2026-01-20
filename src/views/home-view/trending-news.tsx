import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { apiClient } from "@/lib/apiClient";
import { Post } from "@/types";
import Link from "next/link";

export default async function TrendingNews() {
  const posts: Post[] = await apiClient("/api/posts/latest", {
    method: "GET",
    cache: "no-store",
  });

  if (!posts || posts.length === 0) {
    return (
      <div className="py-20 text-center text-gray-500 text-lg">
        No trending news available 😕
      </div>
    );
  }

  const featuredPost = posts[0];
  const sidePosts = posts.slice(1, 5);

  return (
    <div className="relative overflow-hidden">
      <div className="px-4 md:px-12 py-12 md:py-16 w-full">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 md:mb-12 flex items-center">
          <span className="w-2 h-5 bg-[#09c1bf] mr-2 inline-block"></span>
          Trending News
        </h1>
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="rounded-lg overflow-hidden mb-6">
              <Link href={featuredPost.slug || "#"}>
                <Image
                  src={featuredPost.thumbnail_url || "/placeholder.png"}
                  alt={featuredPost.post_title}
                  width={640}
                  height={360}
                  className="w-full h-fit object-contain"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </Link>
            </div>

            <h2 className="text-primary text-3xl font-medium mb-4">
              {featuredPost.post_title}
            </h2>

            <p className="text-[#FFFFFF80] text-lg font-light">
              {featuredPost.excerpt ||
                stripHtml(featuredPost.post_content).slice(0, 120) + "..."}
            </p>
          </div>
          <div className="flex flex-col">
            <h3 className="text-4xl font-medium text-[#FFFFFF3B] mb-8">
              More article
            </h3>
            <div className="space-y-2 2xl:space-y-9">
              {sidePosts.map((post) => (
                <ArticleLink key={post.ID} post={post} />
              ))}
            </div>
          </div>
        </div>
        <div className="md:hidden">
          <div className="rounded-xl overflow-hidden mb-6">
            <Image
              src={featuredPost.thumbnail_url || "/placeholder.png"}
              alt={featuredPost.post_title}
              width={640}
              height={360}
              className="w-full h-auto object-cover"
            />
          </div>

          <h2 className="text-primary text-xl font-semibold mb-3">
            {featuredPost.post_title}
          </h2>

          <p className="text-[#FFFFFF80] text-sm mb-5">
            {featuredPost.excerpt ||
              stripHtml(featuredPost.post_content).slice(0, 110) + "..."}
          </p>

          <Link
            href={featuredPost.slug || "#"}
            className="inline-flex items-center gap-2 border border-white/70 px-5 py-2 rounded-md text-sm font-medium hover:bg-white hover:text-black transition"
          >
            View Details
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
      <div className="hidden lg:absolute right-0 top-5 h-full lg:flex items-center pointer-events-none">
        <div className="transform -rotate-90 origin-center translate-x-70 2xl:translate-x-80">
          <span className="text-6xl 2xl:text-7xl font-bold tracking-widest opacity-20 uppercase">
            TheNewsCrypto
          </span>
        </div>
      </div>
    </div>
  );
}

function ArticleLink({ post }: { post: Post }) {
  return (
    <div className="border-b border-[#d9d9d9]/20 pb-6">
      <div className="flex justify-between items-center">
        <Link
          href={post.slug || "#"}
          className="text-lg font-normal pr-4 hover:text-primary"
        >
          {post.post_title}
        </Link>
        <ArrowRight className="text-[#d9d9d9] flex-shrink-0 mr-8" />
      </div>
    </div>
  );
}

function stripHtml(htmlString: string): string {
  if (!htmlString) return "";
  return htmlString.replace(/<[^>]*>/g, "").replace(/\n/g, " ").trim();
}
