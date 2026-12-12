import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import MDXComponents from '@components/mdx-components';
import { formatContentDate } from '@lib/format';
import { pageMetadata } from '@lib/metadata';
import { getProjectBySlug, getProjects } from '@lib/mdx';
import { ProjectCover } from '@components/project-cover';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  return pageMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
    image: project.ogImage,
    locale: project.locale === 'ko' ? 'ko_KR' : 'en_US',
  });
}

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const stats = [
    project.users ? { label: '사용자', value: project.users } : null,
    project.rating ? { label: '평점', value: project.rating } : null,
  ].filter((stat): stat is { label: string; value: string } => stat !== null);

  return (
    <div className='site-container article-shell'>
      <Link href='/projects' className='back-link'>
        <ArrowLeft aria-hidden='true' size={16} />
        모든 프로젝트
      </Link>

      <article lang={project.locale}>
        <header className='article-header'>
          <div className='case-intro'>
            <div>
              <p className='eyebrow'>{project.meta}</p>
              <h1 className='article-title'>{project.title}</h1>
              <p className='project-summary'>{project.description}</p>
            </div>
            <ProjectCover slug={slug} />
          </div>
          <div className='project-actions'>
            {project.websiteUrl && (
              <Link href={project.websiteUrl} className='button-primary'>
                {project.title} 바로가기 <ArrowUpRight size={16} aria-hidden='true' />
              </Link>
            )}
            {project.storeUrl && (
              <a href={project.storeUrl} className='text-link install-link'>
                Chrome 웹 스토어 <ArrowUpRight size={16} aria-hidden='true' />
              </a>
            )}
          </div>
          {project.statsAsOf && <p className='mt-8 text-sm leading-6 text-muted'>아래 사용자 수와 평점은 {formatContentDate(project.statsAsOf, project.locale)} 기준의 기록입니다. 현재 정보는 Chrome 웹 스토어에서 확인하세요.</p>}

          {stats.length > 0 && (
            <dl className='mt-5 flex flex-wrap gap-x-12 gap-y-5'>
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className='text-sm text-muted'>{stat.label}</dt>
                  <dd className='mt-1 font-semibold'>{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </header>

        <div className='prose prose-lg max-w-none'>
          <MDXRemote
            source={project.content}
            components={MDXComponents}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </div>
        <footer className='article-end'>
          <Link href='/projects' className='text-link'>
            <ArrowLeft size={16} aria-hidden='true' /> 모든 프로젝트
          </Link>
          {project.updated && <time dateTime={project.updated}>수정 {formatContentDate(project.updated, project.locale)}</time>}
        </footer>
      </article>
    </div>
  );
}
