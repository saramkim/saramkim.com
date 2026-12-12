import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { formatContentDate } from '@lib/format';
import type { BlogPostSummary } from '@lib/mdx';

export function PostList({ posts }: { posts: BlogPostSummary[] }) {
  return (
    <div className='post-list'>
      {posts.map((post) => (
        <article key={post.slug}>
          <Link href={`/blog/${post.slug}`} className='article-row'>
            <div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </div>
            <div className='article-date'>
              <time dateTime={post.date}>{formatContentDate(post.date, post.locale)}</time>
              {post.updated && post.updated !== post.date && (
                <span>수정 {formatContentDate(post.updated, post.locale)}</span>
              )}
            </div>
            <ArrowRight size={22} aria-hidden='true' />
          </Link>
        </article>
      ))}
    </div>
  );
}
