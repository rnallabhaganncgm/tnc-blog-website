import sanitizeHtml from "sanitize-html";

interface BlogContentProps {
  content: string;
}

export const BlogContent = ({ content }: BlogContentProps) => {
  const decodedHTML = content
    .replace(/\\u003C/g, "<")
    .replace(/\\u003E/g, ">")
    .replace(/\\u002F/g, "/");

  const safeHTML = sanitizeHtml(decodedHTML, {
    allowedTags: [
      "p", "b", "i", "em", "strong", "a", "ul", "ol", "li",
      "br", "h1", "h2", "h3", "h4", "h5", "blockquote", "img", "span"
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "title"],
      "*": ["class"]  
    }
  });

  return (
    <article
      className="
        prose prose-lg max-w-none dark:prose-invert
        prose-headings:font-semibold prose-headings:text-foreground
        prose-p:text-muted-foreground
        prose-a:underline-offset-5 prose-a:text-inherit prose-a:decoration-primary prose-a:hover:text-primary
        prose-li:marker:text-primary
      "
      dangerouslySetInnerHTML={{ __html: safeHTML }}
    />
  );
};
