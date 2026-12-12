import { ArrowUpRight } from 'lucide-react';
import { PostList } from '@components/post-list';
import { pageMetadata } from '@lib/metadata';
import { getBlogPosts } from '@lib/mdx';

export const metadata = pageMetadata({
  title: '블로그',
  socialTitle: '블로그 | saramkim',
  description: '개발, AI, 언어와 생각하는 일에 관해 김사람이 쓴 글.',
  path: '/blog',
});

export default function BlogPage() {
  const posts = getBlogPosts();
  const years = [...new Set(posts.map((post) => post.date.slice(0, 4)))];

  return (
    <div className='site-container page-shell blog-index'>
      <header className='page-intro'>
        <h1 className='page-title'>블로그</h1>
        <p className='page-description'>개발과 언어, AI 시대에 생각하는 일에 관해 씁니다.</p>
      </header>
      {years.map((year) => (
        <section key={year} className='year-group' aria-labelledby={`year-${year}`}>
          <h2 id={`year-${year}`}>{year}</h2>
          <PostList posts={posts.filter((post) => post.date.startsWith(year))} />
        </section>
      ))}
      <a href='https://saramkim.github.io/' className='text-link mt-10'>
        예전 블로그 <ArrowUpRight size={16} aria-hidden='true' />
      </a>
    </div>
  );
}
