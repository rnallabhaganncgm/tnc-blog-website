import React from "react";
import LatestNews from "./latest-news";
import { apiClient } from "@/lib/apiClient";
import PinnedArticles from "./pinned-articles";
import MostRead from "./most-read";
import { Post } from "@/types";

const HeroSection = async () => {
  const posts = await apiClient<Post[]>("/api/posts/latest", {
    method: "GET",
    cache: "no-store",
  });

  const pinnedArticles = posts.slice(0, 5);
  const latestNews = posts.slice(5);

  return (
    <section className="grid grid-cols-1 gap-4 w-full items-stretch md:grid-cols-2 lg:grid-cols-[1.2fr_2fr_.75fr]">
      <div className="order-2 md:order-1 lg:order-none">
        <LatestNews posts={latestNews} />
      </div>
      <div className="order-1 md:order-2 lg:order-none">
        <PinnedArticles posts={pinnedArticles} />
      </div>
      <div className="order-3 md:order-4 lg:order-none w-full">
        <div className="space-y-6 mb-5">
          <div className="order-3 md:order-4">
            <div className="bg-muted rounded-2xl p-4 shadow-md text-center">
              <p className="text-sm font-semibold">Advertisement</p>
              <div className="mt-3 aspect-[4/4] bg-gray-200 dark:bg-gray-600 rounded-xl" />
            </div>
          </div>
          <div className="order-4 md:order-3 md:hidden block lg:block">
            <MostRead />
          </div>
        </div>
      </div>
      <div className="order-4 md:order-3 lg:hidden hidden md:block">
            <MostRead />
          </div>
    </section>
  );
};

export default HeroSection;
