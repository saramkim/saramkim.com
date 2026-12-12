import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ProjectCover } from '@components/project-cover';
import { pageMetadata } from '@lib/metadata';
import { getProjects } from '@lib/mdx';

export const metadata = pageMetadata({
  title: '프로젝트',
  socialTitle: '프로젝트 | saramkim',
  description: 'Readmos, Play Plus, WebSubtitle을 만든 이야기와 각 프로젝트의 사용 방법.',
  path: '/projects',
});

export default function ProjectsPage() {
  return (
    <div className='site-container page-shell'>
      <header className='page-intro'>
        <h1 className='page-title'>프로젝트</h1>
        <p className='page-description'>책을 읽고 영상을 보면서 필요했던 도구를 직접 만들었습니다.</p>
      </header>
      {getProjects().map(({ slug, title, description, meta, websiteUrl, storeUrl }) => (
        <article className='project-entry' key={slug}>
          <Link href={`/projects/${slug}`} aria-label={`${title} 제작 이야기`}>
            <ProjectCover slug={slug} />
          </Link>
          <div>
            <p className='eyebrow'>{meta}</p>
            <h2><Link href={`/projects/${slug}`}>{title}</Link></h2>
            <p className='project-summary'>{description}</p>
            <div className='project-actions'>
              <Link href={`/projects/${slug}`} className='button-primary'>
                제작 이야기 <ArrowRight size={16} aria-hidden='true' />
              </Link>
              {websiteUrl && (
                <Link href={websiteUrl} className='text-link'>
                  {title} 바로가기 <ArrowUpRight size={16} aria-hidden='true' />
                </Link>
              )}
              {storeUrl && (
                <a href={storeUrl} className='text-link install-link'>
                  Chrome에 설치 <ArrowUpRight size={16} aria-hidden='true' />
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
