import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getBlogPosts } from '@lib/mdx';
import { formatContentDate } from '@lib/format';
import { pageMetadata } from '@lib/metadata';
import { contactEmail } from '@lib/products';
import { BrandIcon } from '@components/brand';

const description =
  '김사람이라는 이름을 쓰는 이유와 Play Plus, WebSubtitle을 만들면서 겪은 일들.';
export const metadata = pageMetadata({
  title: '만드는 사람',
  socialTitle: '만드는 사람 | saramkim',
  description,
  path: '/about',
});

export default function AboutPage() {
  const posts = getBlogPosts();
  return (
    <div className='site-container page-shell'>
      <header className='about-intro'>
        <div>
          <h1 className='page-title'>
            안녕하세요,
            <br />
            김사람입니다.
          </h1>
          <p className='page-description'>
            흔한 성인 ‘김’에 ‘사람’을 붙여 지은 이름입니다. 화면 너머에 있는 저도 당신과 같은 한 사람이라는 뜻을 담았습니다.
          </p>
          <p className='mt-4 text-lg leading-8 text-body'>만나서 반갑습니다.</p>
          <div className='mt-8 flex flex-wrap gap-6'>
            <a href='https://github.com/saramkim' className='text-link'>
              GitHub <ArrowUpRight size={17} aria-hidden='true' />
            </a>
            <a href={`mailto:${contactEmail}`} className='text-link'>
              {contactEmail}
              <ArrowUpRight size={17} aria-hidden='true' />
            </a>
          </div>
        </div>
        <div className='about-monogram' aria-hidden='true'>
          <BrandIcon />
        </div>
      </header>
      <section className='about-section' aria-labelledby='stories-title'>
        <div className='section-heading'>
          <div>
            <h2 id='stories-title' className='section-title'>
              만들면서 겪은 일
            </h2>
          </div>
          <Link href='/projects' className='text-link'>
            제작 사례 모두 보기 <ArrowRight size={17} aria-hidden='true' />
          </Link>
        </div>
        <div className='story-links'>
          <Link href='/projects/play-plus' className='help-link'>
            <div>
              <strong>Play Plus</strong>
              <span>한 문장을 다시 들으려고 재생 막대를 앞뒤로 옮기는 게 번거로웠습니다. 그래서 자막을 누르면 그 장면으로 돌아가게 했습니다.</span>
            </div>
            <ArrowRight size={19} aria-hidden='true' />
          </Link>
          <Link href='/projects/websubtitle' className='help-link'>
            <div>
              <strong>WebSubtitle</strong>
              <span>자막 파일은 있는데 영상을 보던 사이트에는 파일을 열 곳이 없었습니다. 그 자막을 영상 위에 띄우는 일부터 시작했습니다.</span>
            </div>
            <ArrowRight size={19} aria-hidden='true' />
          </Link>
        </div>
      </section>
      <section className='about-section' aria-labelledby='writing-title'>
        <div className='section-heading'>
          <div>
            <h2 id='writing-title' className='section-title'>
              쓴 글
            </h2>
          </div>
          <Link href='/blog' className='text-link'>
            모든 글 보기 <ArrowRight size={17} aria-hidden='true' />
          </Link>
        </div>
        <div className='mt-8 divide-y divide-line border-y border-line'>
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className='article-row group'>
              <time className='text-sm text-muted' dateTime={post.date}>
                {formatContentDate(post.date, post.locale)}
              </time>
              <div>
                <h3 className='text-xl font-semibold group-hover:underline'>{post.title}</h3>
                <p className='mt-2 leading-7 text-body'>{post.excerpt}</p>
              </div>
              <ArrowRight className='hidden md:block' size={19} aria-hidden='true' />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
