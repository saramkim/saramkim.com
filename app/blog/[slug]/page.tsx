import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import { JsonLd } from '@components/json-ld';
import MDXComponents from '@components/mdx-components';
import { formatContentDate } from '@lib/format';
import { pageMetadata } from '@lib/metadata';
import { getBlogPost, getBlogPosts } from '@lib/mdx';
import { articleSchema } from '@lib/structured-data';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {};
  }

  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.ogImage,
    locale: post.locale === 'ko' ? 'ko_KR' : 'en_US',
    article: {
      publishedTime: `${post.date}T00:00:00Z`,
      modifiedTime: `${post.updated ?? post.date}T00:00:00Z`,
    },
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className='site-container article-shell'>
      <JsonLd data={articleSchema(post)} />
      <Link href='/blog' className='back-link'>
        <ArrowLeft aria-hidden='true' size={16} />
        모든 글
      </Link>

      <article lang={post.locale}>
        <header className='article-header'>
          <h1 className='article-title mt-0'>{post.title}</h1>
          <p className='mt-5 max-w-2xl text-lg leading-8 text-body'>{post.excerpt}</p>
          <div className='mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted'>
            <time dateTime={post.date}>발행 {formatContentDate(post.date, post.locale)}</time>
            {post.updated && post.updated !== post.date && (
              <time dateTime={post.updated}>수정 {formatContentDate(post.updated, post.locale)}</time>
            )}
          </div>
        </header>

        <div className='prose prose-lg max-w-none'>
          <MDXRemote
            source={post.content}
            components={MDXComponents}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </div>
      </article>
      <footer className='article-end'>
        <Link href='/blog' className='text-link'>
          <ArrowLeft size={16} aria-hidden='true' /> 모든 글
        </Link>
        <Link href='/about' className='text-link'>글쓴이 김사람</Link>
      </footer>
    </div>
  );
}
