import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ContactLinks } from '@components/contact-links';
import { JsonLd } from '@components/json-ld';
import { PostList } from '@components/post-list';
import { ProjectCover } from '@components/project-cover';
import { getBlogPosts, getProjects } from '@lib/mdx';
import { websiteSchema } from '@lib/structured-data';

export default function Home() {
  const projects = getProjects().slice(0, 3);
  const posts = getBlogPosts().slice(0, 3);

  return (
    <div className='site-container home-page'>
      <JsonLd data={websiteSchema} />
      <section className='studio'>
        <div className='studio-intro'>
          <h1>
            안녕하세요,<br />
            <span className='signature'>김사람</span>입니다<span className='full-stop'>.</span>
          </h1>
          <p>
            읽고 듣는 즐거움을 더하는 도구를 만들고,<br />
            개발과 언어, AI에 대한 생각을 글로 씁니다.
          </p>
          <ContactLinks />
        </div>
        <Image
          className='studio-cat'
          src='/illustrations/studio.webp'
          width={1597}
          height={974}
          alt='주황색 헤드폰을 쓰고 노트북으로 작업하는 검은 고양이'
          preload
        />
      </section>

      <section id='products' className='home-section' aria-labelledby='projects-title'>
        <div className='section-heading'>
          <h2 id='projects-title' className='section-title'>프로젝트</h2>
          <Link className='text-link' href='/projects'>
            <span className='sr-only'>프로젝트 </span>전체 보기 <ArrowRight size={18} aria-hidden='true' />
          </Link>
        </div>
        <div className='project-shelf'>
          {projects.map(({ title, slug, websiteUrl, description }) => (
            <Link key={slug} href={websiteUrl ?? `/projects/${slug}`} className='project-link'>
              <ProjectCover slug={slug} />
              <h3>{title} <ArrowUpRight size={21} aria-hidden='true' /></h3>
              <p>{description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className='home-section' aria-labelledby='posts-title'>
        <div className='section-heading'>
          <h2 id='posts-title' className='section-title'>최근 글</h2>
          <Link className='text-link' href='/blog'>
            <span className='sr-only'>블로그 </span>전체 보기 <ArrowRight size={18} aria-hidden='true' />
          </Link>
        </div>
        <PostList posts={posts} />
      </section>
    </div>
  );
}
