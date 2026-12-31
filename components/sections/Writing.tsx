import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

export interface Post {
  slug: string;
  title: string;
  publishedAt: string;
  readingTime: string;
  topic?: string;
}

function month(date: string) {
  const d = new Date(date);
  const name = d.toLocaleString("es", { month: "short", timeZone: "UTC" }).replace(".", "");
  return `${name[0].toUpperCase()}${name.slice(1)} ${d.getUTCFullYear()}`;
}

export default function Writing({ posts, total }: { posts: Post[]; total: number }) {
  return (
    <section id="writing" className="screen-line-top screen-line-bottom scroll-mt-16">
      <SectionHeader title="Blog" count={total}>
        <a
          href="/blog"
          className="group inline-flex items-center gap-1.5 border border-border bg-bg px-2.5 py-1 font-mono text-[11px] text-muted pixel-shadow-sm transition-colors hover:border-lily/60 hover:text-lily"
        >
          <span>Ver todo</span>
          <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
        </a>
      </SectionHeader>
      <div>
        {posts.map((post) => (
          <a
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex items-start justify-between gap-4 border-b border-line px-3 py-3.5 transition-colors last:border-b-0 hover:bg-accent-muted sm:px-5 sm:py-4"
          >
            <div className="min-w-0">
              <h3 className="text-sm font-medium text-fg transition-colors group-hover:text-lily">{post.title}</h3>
              <p className="mt-0.5 font-mono text-[11px] text-dim">
                {[month(post.publishedAt), post.topic, post.readingTime].filter(Boolean).join(" · ")}
              </p>
            </div>
            <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-dim transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lily" />
          </a>
        ))}
      </div>
    </section>
  );
}
