import Image from "next/image";
import { BookOpen } from "lucide-react";
import { apiClient } from "@/lib/apiClient";
import { Post } from "@/types";
import Link from "next/link";
import { humanizeDate, getReadTime } from "@/lib/utils";

interface NewsItem {
  id: number;
  image: string;
  title: string;
  timeAgo: string;
  readTime: string;
  slug: string;
}

interface NewsCardData {
  title: string;
  slug: string;
  featured: NewsItem | null;
  related: NewsItem[];
}

interface NewsCardProps {
  featured: NewsItem;
  related: NewsItem[];
}

const NewsCard = ({ featured, related }: NewsCardProps) => {
  return (
    <div className="relative h-full flex flex-col rounded-3xl p-6 shadow-sm border border-border bg-background">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 z-50">
        <div className="h-[10px] w-[100px] bg-primary rounded-full" />
      </div>

      <div className="flex flex-col flex-1">
        <div className="mb-6">
          <Link href={featured.slug}>
            <div className="rounded-2xl overflow-hidden mb-4">
              <Image
                src={featured.image}
                alt={featured.title}
                width={560}
                height={320}
                className="w-full h-48 object-cover"
              />
            </div>
          </Link>

          <Link href={featured.slug}>
            <h1 className="text-foreground text-lg md:text-xl font-bold leading-tight mb-2 hover:text-primary">
              {featured.title}
            </h1>
          </Link>

          <div className="flex justify-between text-muted-foreground text-sm">
            <span>{humanizeDate(featured.timeAgo)}</span>
            <span className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              {getReadTime(featured.readTime)}
            </span>
          </div>
        </div>

        <div className="space-y-5">
          {related.map((item) => (
            <div key={item.id} className="flex gap-4">
              <Link
                href={item.slug}
                className="w-28 h-20 rounded-xl overflow-hidden flex-shrink-0"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  width={120}
                  height={80}
                  className="w-full h-full object-cover"
                />
              </Link>

              <div className="flex flex-col justify-between flex-1">
                <Link href={item.slug}>
                  <h2 className="text-sm font-semibold line-clamp-3 hover:text-primary">
                    {item.title}
                  </h2>
                </Link>

                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{humanizeDate(item.timeAgo)}</span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3 h-3" />
                    {getReadTime(item.readTime)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const MobileNewsCard = ({ title, related }: { title: string; related: NewsItem[] }) => {
  return (
    <div className="rounded-2xl border border-border bg-background p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium">{title}</h3>
        <span className="text-sm text-muted-foreground cursor-pointer">
          View more
        </span>
      </div>

      <div className="space-y-4">
        {related.map((item) => (
          <Link
            key={item.id}
            href={item.slug}
            className="flex gap-3 items-start"
          >
            <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={item.image}
                alt={item.title}
                width={56}
                height={56}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1">
              <p className="text-sm font-medium leading-snug line-clamp-2">
                {item.title}
              </p>

              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>{humanizeDate(item.timeAgo)}</span>
                <span className="flex items-center gap-1">
                  <BookOpen className="w-3 h-3" />
                  {getReadTime(item.readTime)}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};


const categories = [
  { title: "Bitcoin News", slug: "bitcoin-news" },
  { title: "Ethereum News", slug: "ethereum-news" },
  { title: "Altcoin News", slug: "altcoin-news" },
];

export default async function NewsCategory() {
  const newsCards: NewsCardData[] = await Promise.all(
    categories.map(async (cat) => {
      const posts: Post[] = await apiClient(
        `/api/posts/category/${cat.slug}?limit=4`,
        { method: "GET", cache: "no-store" }
      );

      if (!posts?.length) {
        return { title: cat.title, slug: cat.slug, featured: null, related: [] };
      }

      const [featuredPost, ...relatedPosts] = posts;

      return {
        title: cat.title,
        slug: cat.slug,
        featured: {
          id: featuredPost.ID,
          image: featuredPost.thumbnail_url || "/placeholder.png",
          title: featuredPost.post_title,
          timeAgo: featuredPost.post_date,
          readTime: featuredPost.post_content,
          slug: featuredPost.slug,
        },
        related: relatedPosts.map((post) => ({
          id: post.ID,
          image: post.thumbnail_url || "/placeholder.png",
          title: post.post_title,
          timeAgo: post.post_date,
          readTime: post.post_content,
          slug: post.slug,
        })),
      };
    })
  );

  return (
    <div className="w-full px-4">
      <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory md:hidden scrollbar-hide">
        {newsCards.map(
          (card) =>
            card.featured && (
              <div
                key={card.slug}
                className="min-w-[320px] snap-start"
              >
                <MobileNewsCard
                  title={card.title}
                  related={[card.featured, ...card.related]}
                />
              </div>
            )
        )}
      </div>
      <div
        className="
          hidden md:flex flex-col gap-8
          md:flex-row md:overflow-x-auto md:space-x-6 md:gap-0 md:snap-x md:snap-mandatory
          lg:grid lg:grid-cols-2 xl:grid-cols-3 lg:gap-6
        "
      >
        {newsCards.map(
          (card) =>
            card.featured && (
              <div
                key={card.slug}
                className="
                  flex flex-col h-full
                  md:min-w-[420px] md:max-w-[420px] md:snap-start
                  lg:min-w-0 lg:max-w-none
                "
              >
                <h2 className="text-2xl md:text-3xl font-normal text-center mb-6">
                  {card.title}
                </h2>

                <NewsCard featured={card.featured} related={card.related} />
              </div>
            )
        )}
      </div>
    </div>
  );
}
