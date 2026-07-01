import fs from 'fs';
import path from 'path';
import { compileMDX } from 'next-mdx-remote/rsc';
import { ReactNode } from 'react';

const contentDir = path.join(process.cwd(), 'src/content');

export interface PostFrontmatter {
  title: string;
  order?: number;
  [key: string]: unknown;
}

export interface Post {
  slug: string;
  frontmatter: PostFrontmatter;
  content: ReactNode;
}

/**
 * Reads and compiles an MDX file from the src/content directory by its slug.
 */
export async function getPostBySlug(slug: string): Promise<Post | null> {
  const fileName = slug.endsWith('.mdx') ? slug : `${slug}.mdx`;
  const filePath = path.join(contentDir, fileName);
  
  if (!fs.existsSync(filePath)) {
    return null;
  }
  
  try {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    
    const { content, frontmatter } = await compileMDX<PostFrontmatter>({
      source: fileContent,
      options: { 
        parseFrontmatter: true 
      },
    });
    
    return {
      slug: slug.replace(/\.mdx$/, ''),
      frontmatter,
      content,
    };
  } catch (error) {
    console.error(`Error reading post with slug ${slug}:`, error);
    return null;
  }
}

/**
 * Retrieves all MDX posts from the src/content directory, sorted by order.
 */
export async function getAllPosts(): Promise<Post[]> {
  if (!fs.existsSync(contentDir)) {
    return [];
  }

  const files = fs.readdirSync(contentDir);
  
  const posts = await Promise.all(
    files
      .filter((file) => file.endsWith('.mdx'))
      .map(async (file) => {
        const slug = file.replace(/\.mdx$/, '');
        return getPostBySlug(slug);
      })
  );
  
  // Filter out nulls and sort by order (ascending)
  return (posts.filter((post) => post !== null) as Post[])
    .sort((a, b) => {
      const orderA = a.frontmatter.order ?? Infinity;
      const orderB = b.frontmatter.order ?? Infinity;
      return orderA - orderB;
    });
}
