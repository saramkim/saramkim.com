import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Captions,
  FileText,
  Info,
  Repeat2,
} from 'lucide-react';
import { BrandIcon } from '@components/brand';
import { JsonLd } from '@components/json-ld';
import { ProductMark } from '@components/product-mark';
import { pageMetadata, playPlusOgImage } from '@lib/metadata';
import { contactEmail, playPlusStoreUrl } from '@lib/products';
import { playPlusSchema } from '@lib/structured-data';
import { shots } from './_guide/shots';
import './product.css';

const description =
  '쿠팡플레이에서 이중 자막, 구간 반복, 자막 저장으로 내 속도에 맞춰 언어를 공부하세요. Play Plus 소개, 설치와 문의 안내.';
export const metadata = pageMetadata({
  title: 'Play Plus — 쿠팡플레이로 언어 공부',
  description,
  path: '/play-plus',
  image: playPlusOgImage,
  imageAlt: 'Play Plus — 보던 쿠팡플레이가, 언어 공부가 됩니다.',
});

const features = [
  {
    icon: Captions,
    guide: 'watch',
    title: '두 언어를 한 화면에',
    description:
      '영어와 한국어 자막을 함께 보거나 필요한 언어만 선택하세요. 자막마다 크기와 위치, 색상을 조절할 수 있습니다.',
  },
  {
    icon: Repeat2,
    guide: 'repeat',
    title: '잘 안 들린 구간만 반복',
    description:
      '현재 자막이나 직접 고른 구간을 반복하세요. 자막 단위로 이동하고 재생 속도를 조절할 수 있습니다. 자주 쓰는 동작에는 단축키를 지정하세요.',
  },
  {
    icon: Bookmark,
    guide: 'save',
    title: '기억하고 싶은 문장 저장',
    description:
      '시간순으로 정리된 자막 목록에서 문장을 클릭하면 해당 장면으로 이동합니다. 마음에 드는 문장은 보관함에 저장해 다시 들어 보세요.',
  },
  {
    icon: FileText,
    guide: 'files',
    title: '내 자막 파일 불러오기',
    description:
      '자막이 없는 영상에는 가지고 있는 자막 파일(SRT, SMI, VTT 등)을 등록하세요. 자막이 영상과 어긋나면 0.1초 단위로 맞출 수 있습니다.',
  },
];

export default function PlayPlusPage() {
  return (
    <>
      <JsonLd data={playPlusSchema} />
      <section className='play-hero site-container'>
        <Link href='/#products' className='back-link'>
          <ArrowLeft size={16} aria-hidden='true' /> 프로젝트
        </Link>
        <div className='play-hero-grid'>
          <div>
            <div className='play-brand'>
              <ProductMark product='play-plus' />
              Play Plus
            </div>
            <h1>
              쿠팡플레이에서
              <br />
              한 문장씩, 내 속도로.
            </h1>
            <p className='play-intro'>
              영어와 한국어 자막을 함께 켜고, 잘 안 들린 대사만 반복해서 들어 보세요. 나중에 복습할 문장은 보관함에 모아 둘 수 있어요.
            </p>
            <div className='play-actions'>
              <a href={playPlusStoreUrl} className='button-primary install-link'>
                Chrome에 Play Plus 설치 <ArrowUpRight size={17} aria-hidden='true' />
              </a>
              <Link href='/play-plus/guide#watch' className='text-link'>
                자막 두 개 띄우는 법 <ArrowRight size={16} aria-hidden='true' />
              </Link>
            </div>
            <p className='mt-5 text-sm leading-6 text-muted'>PC의 Chrome에서 설치해 쿠팡플레이에서 사용합니다.</p>
          </div>
          <div className='play-library'>
            <div className='play-library-cat' aria-hidden='true'>
              <BrandIcon />
              <svg viewBox='0 0 300 90' fill='currentColor'>
                <path d='M35 30Q38 49 52 51Q38 54 35 72Q32 54 17 51Q32 49 35 30Z' />
                <path d='M248 29q6-9 10-19m0 30q10-7 23-10m-18 22 14 2' fill='none' stroke='currentColor' strokeWidth='5' strokeLinecap='round' />
              </svg>
            </div>
            <Image src={shots.librarySaved.src} alt={shots.librarySaved.alt} className='play-library-shot' preload />
          </div>
        </div>
      </section>
      <section id='features' className='site-container play-section' aria-labelledby='features-title'>
        <h2 id='features-title' className='section-title'>자막과 구간 반복</h2>
        <ul className='play-features'>
          {features.map(({ icon: Icon, title, description: body, guide }) => (
            <li key={title}>
              <Link href={`/play-plus/guide#${guide}`}>
                <Icon size={26} aria-hidden='true' />
                <h3>{title}</h3>
                <ArrowRight size={18} aria-hidden='true' />
                <p>{body}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className='play-setup' aria-labelledby='setup-title'>
        <div className='site-container play-section'>
          <div className='play-setup-heading'>
            <h2 id='setup-title' className='section-title'>Play Plus 시작하기</h2>
            <Link href='/play-plus/guide#start' className='text-link'>
              화면으로 따라 하기 <ArrowRight size={16} aria-hidden='true' />
            </Link>
          </div>
          <ol className='play-steps'>
            <li>
              <h3>
                <span aria-hidden='true'>1</span>Chrome에 설치
              </h3>
              <p>Chrome 웹 스토어에서 Play Plus를 추가합니다.</p>
            </li>
            <li>
              <h3>
                <span aria-hidden='true'>2</span>쿠팡플레이에서 재생
              </h3>
              <p>영상을 열고 브라우저의 Play Plus 아이콘을 눌러 시작합니다.</p>
            </li>
            <li>
              <h3>
                <span aria-hidden='true'>3</span>내게 맞게 조절
              </h3>
              <p>자막과 재생 설정을 조절하며 시청하세요.</p>
            </li>
          </ol>
          <p className='play-tip'>
            <Info size={18} aria-hidden='true' />
            <span>자막이 두 번 겹쳐 보이면 쿠팡플레이의 기본 자막을 꺼주세요.</span>
          </p>
          <p className='play-compatibility'>
            쿠팡플레이 이용에는 해당 서비스의 계정과 이용 조건이 적용됩니다. Play Plus는 쿠팡플레이와 공식적인
            관계가 없는 독립 확장 프로그램입니다.
          </p>
        </div>
      </section>
      <section id='support' className='site-container play-section play-support' aria-labelledby='support-title'>
        <div>
          <h2 id='support-title' className='section-title'>
            도움말과 문의
          </h2>
          <p className='mt-5 max-w-lg leading-8 text-body'>
            문제가 생겼거나 개선할 점이 있다면 이메일로 알려주세요. 설치한 확장 프로그램 버전과 문제가 생긴
            상황을 함께 적어주시면 확인에 도움이 됩니다.
          </p>
          <p className='mt-3 max-w-lg text-sm leading-7 text-muted'>
            계정 정보, 비밀번호나 민감한 개인정보는 보내지 마세요.
          </p>
          <a className='text-link mt-6' href={`mailto:${contactEmail}`}>
            {contactEmail}
            <ArrowUpRight size={17} aria-hidden='true' />
          </a>
        </div>
        <div>
          <Link href='/play-plus/guide' className='help-link'>
            <div>
              <strong>기본 사용법</strong>
              <span>패널 열기부터 자막 조절·반복·문장 저장까지</span>
            </div>
            <ArrowRight size={19} aria-hidden='true' />
          </Link>
          <Link href='/play-plus/updates/2.0' className='help-link'>
            <div>
              <strong>2.0 변경 안내</strong>
              <span>달라진 화면과 기능, 기존 설정·자료 안내</span>
            </div>
            <ArrowRight size={19} aria-hidden='true' />
          </Link>
          <a href={playPlusStoreUrl} className='help-link install-link'>
            <div>
              <strong>Chrome 웹 스토어</strong>
              <span>설치와 공개 버전 정보</span>
            </div>
            <ArrowUpRight size={19} aria-hidden='true' />
          </a>
          <Link href='/play-plus/privacy' className='help-link'>
            <div>
              <strong>개인정보처리방침</strong>
              <span>처리하는 정보와 보관·삭제 안내</span>
            </div>
            <ArrowRight size={19} aria-hidden='true' />
          </Link>
          <Link href='/projects/play-plus' className='help-link'>
            <div>
              <strong>만들게 된 이야기</strong>
              <span>개발 배경과 제작 과정</span>
            </div>
            <ArrowRight size={19} aria-hidden='true' />
          </Link>
        </div>
      </section>
    </>
  );
}
