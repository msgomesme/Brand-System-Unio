import React from 'react';
import { Layout } from "@/components/Layout";
import { getAllPosts } from "@/lib/mdx";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const posts = await getAllPosts();
  const sidebarItems = posts.map(post => ({
    slug: post.slug,
    title: post.frontmatter.title,
    order: post.frontmatter.order,
  }));

  return (
    <Layout sidebarItems={sidebarItems}>
      {children}
    </Layout>
  );
}
