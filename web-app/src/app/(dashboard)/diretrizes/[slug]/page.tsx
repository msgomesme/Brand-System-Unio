import { getPostBySlug } from "@/lib/mdx";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function DiretrizPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="content-container">
      <header className="content-header">
        {post.frontmatter.order && (
          <span className="content-number">
            Section {String(post.frontmatter.order).padStart(2, '0')}
          </span>
        )}
        <h1 className="content-title">
          {post.frontmatter.title}
        </h1>
      </header>
      <div className="mdx-content">
        {post.content}
      </div>
    </article>
  );
}

export async function generateStaticParams() {
  const { getAllPosts } = await import("@/lib/mdx");
  const posts = await getAllPosts();
  
  return posts.map((post) => ({
    slug: post.slug,
  }));
}
