import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { formatContentDate } from '@lib/format';
import { pageMetadata } from '@lib/metadata';
import { getBlogPosts } from '@lib/mdx';

export const metadata = pageMetadata({
  title: '글',
  socialTitle: '글 | saramkim',
  description: '개발, AI, 언어와 생각하는 일에 관해 김사람이 쓴 글.',
  path: '/blog',
});

export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <div className='site-container page-shell'>
      <header className='page-intro'>
        <h1 className='page-title'>글</h1>
        <p className='page-description'>개발과 AI, 언어에 관해 씁니다.</p>
      </header>

      <div className='divide-y divide-line border-y border-line'>
        {posts.map((post) => (
          <article key={post.slug}>
            <Link href={`/blog/${post.slug}`} className='article-row group'>
              <div>
                <time className='text-sm tabular-nums text-muted' dateTime={post.date}>
                  {formatContentDate(post.date, post.locale)}
                </time>
                {post.updated && post.updated !== post.date && (
                  <span className='ml-3 text-xs text-muted'>수정 {formatContentDate(post.updated, post.locale)}</span>
                )}
              </div>
              <div>
                <h2 className='text-2xl font-semibold tracking-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4'>
                  {post.title}
                </h2>
                <p className='mt-2 max-w-2xl leading-7 text-body'>{post.excerpt}</p>
              </div>
              <ArrowUpRight className='hidden text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:block' aria-hidden='true' size={20} />
            </Link>
          </article>
        ))}
      </div>
      <a href='https://saramkim.github.io/' className='text-link mt-8'>
        예전 블로그 <ArrowUpRight size={16} aria-hidden='true' />
      </a>
    </div>
  );
}
