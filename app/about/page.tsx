import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { ContactLinks } from '@components/contact-links';
import { pageMetadata } from '@lib/metadata';

export const metadata = pageMetadata({
  title: '소개',
  socialTitle: '김사람 소개 | saramkim',
  description: '김사람이라는 이름에 담은 뜻과 Readmos, Play Plus, WebSubtitle을 만든 이야기.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className='site-container page-shell'>
      <header className='about-intro'>
        <div>
          <h1 className='page-title'>김사람입니다<span className='full-stop'>.</span></h1>
          <p className='page-description'>
            흔한 성인 ‘김’에 ‘사람’을 붙여 지은 이름입니다. 화면 너머에 있는 저도 당신과 같은 한 사람이라는 뜻을 담았습니다.
          </p>
          <ContactLinks />
        </div>
        <Image className='studio-cat' src='/illustrations/studio.webp' alt='' width={1597} height={974} />
      </header>
      <section className='about-chapter'>
        <h2 className='section-title'>만드는 일</h2>
        <div>
          <p>영상에서 한 문장을 다시 들으려고 재생 막대를 이리저리 옮기곤 했습니다. 자막을 눌러 그 장면으로 바로 돌아갈 수 있으면 좋겠다고 생각했습니다. 그렇게 <Link href='/projects/play-plus'>Play Plus</Link>를 만들었습니다.</p>
          <p>자막 파일이 있어도 열 수 없는 사이트에서는 <Link href='/projects/websubtitle'>WebSubtitle</Link>로 영상 위에 직접 자막을 띄웠습니다.</p>
          <p><Link href='/projects/readmos'>Readmos</Link>에서는 눈으로 읽는 문장과 입으로 읽는 문장을 연결합니다. 영어 단편을 소리 내어 읽으면 목소리를 따라 읽는 구절이 표시됩니다.</p>
          <Link className='text-link' href='/projects'>프로젝트 보기 <ArrowRight size={17} aria-hidden='true' /></Link>
        </div>
      </section>
      <section className='about-chapter'>
        <h2 className='section-title'>쓰는 일</h2>
        <div>
          <p>AI가 영어를 번역해 주는데도 외국어를 배울 이유가 있을까요? 답을 쉽게 얻을 수 있을 때 좋은 질문은 어떻게 찾을까요? 개발을 하면서 마주한 이런 질문들에 대해 씁니다.</p>
          <Link className='text-link' href='/blog'>블로그 읽기 <ArrowRight size={17} aria-hidden='true' /></Link>
        </div>
      </section>
    </div>
  );
}
