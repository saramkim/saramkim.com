import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Monitor } from 'lucide-react';
import { HeroPlayer, ScreenBackdrop } from '@components/hero-player';
import { ProductMark } from '@components/product-mark';
import { BrandIcon } from '@components/brand';
import { JsonLd } from '@components/json-ld';
import { playPlusStoreUrl, webSubtitleStoreUrl, webSubtitleUrl } from '@lib/products';
import { websiteSchema } from '@lib/structured-data';

export default function Home() {
  return (
    <>
      <JsonLd data={websiteSchema} />
      <section className='home-hero' data-theme='dark'>
        <ScreenBackdrop />
        <div className='site-container hero-content'>
          <p className='eyebrow'>Chrome 확장 프로그램</p>
          <h1 className='home-title'>
            보던 영상 그대로,
            <br />
            <span>자막만 내 방식대로.</span>
          </h1>
          <nav id='products' aria-label='영상에 맞는 제품 선택' className='product-picker'>
            <Link href='/play-plus'>
              <span>쿠팡플레이에서</span>
              <strong>Play Plus</strong>
            </Link>
            <a href={webSubtitleUrl}>
              <span>다른 웹 영상에서</span>
              <strong>WebSubtitle</strong>
            </a>
          </nav>
        </div>
        <HeroPlayer />
      </section>

      <section className='site-container products-section' aria-labelledby='products-title'>
        <h2 id='products-title' className='product-section-heading'>제품별 기능</h2>
        <article className='product-feature product-feature-play' aria-labelledby='play-title'>
          <div className='product-identity' data-theme='dark'>
            <div className='product-tile-top'>
              <span className='product-category'>COUPANG PLAY · CHROME EXTENSION</span>
            </div>
            <div className='product-visual' aria-hidden='true'>
              <div className='product-visual-bar'>
                <span>00:12:04 — 00:12:11</span>
                <b>A–B ×3</b>
              </div>
              <div className='visual-track'>
                <span />
              </div>
              <p className='visual-line' lang='en'>
                One more time, slowly.
              </p>
              <p className='visual-line'>한 번만 더, 천천히.</p>
            </div>
            <div className='product-tile-brand'>
              <ProductMark product='play-plus' />
              <p className='product-tile-name'>Play Plus</p>
            </div>
          </div>
          <div className='product-description'>
            <h3 id='play-title'>놓친 대사 다시 듣기</h3>
            <p className='product-body'>
              쿠팡플레이에서 영어와 한국어 자막을 함께 볼 수 있습니다. 목록에서 자막을 누르면 그 장면으로 돌아갑니다.
              잘 안 들린 대사는 반복해서 듣고, 다시 볼 문장은 저장해 두세요.
            </p>
            <div className='product-actions'>
              <Link href='/play-plus' className='button-primary'>
                Play Plus 알아보기 <ArrowRight size={17} aria-hidden='true' />
              </Link>
              <a href={playPlusStoreUrl} className='text-link install-link'>
                Chrome에 설치 <ArrowUpRight size={16} aria-hidden='true' />
              </a>
              <p className='install-note'>
                <Monitor size={16} aria-hidden='true' />
                PC의 Chrome에서 설치할 수 있어요
              </p>
            </div>
          </div>
        </article>
        <article className='product-feature product-feature-web' aria-labelledby='web-title'>
          <div className='product-identity' data-theme='dark'>
            <div className='product-tile-top'>
              <span className='product-category'>WEB VIDEO · CHROME EXTENSION</span>
            </div>
            <div className='product-visual' aria-hidden='true'>
              <div className='product-visual-bar'>
                <span>search · file · translate</span>
                <b>sync +0.5s</b>
              </div>
              <p>14</p>
              <p>00:03:12,400 --&gt; 00:03:15,100</p>
              <p className='visual-line mt-2'>기차가 곧 도착합니다.</p>
            </div>
            <div className='product-tile-brand'>
              <ProductMark product='websubtitle' />
              <p className='product-tile-name'>WebSubtitle</p>
            </div>
          </div>
          <div className='product-description'>
            <h3 id='web-title'>내 자막으로 웹 영상 보기</h3>
            <p className='product-body'>
              지원되는 웹 영상에서 자막 파일을 열거나 자막을 검색해 띄울 수 있습니다.
              대사보다 자막이 먼저 나오면 시간을 맞추고, 번역이 필요하면 브라우저 안에서 다른 언어로 바꿔 보세요.
            </p>
            <div className='product-actions'>
              <a href={webSubtitleUrl} className='button-primary'>
                WebSubtitle 사이트 <ArrowUpRight size={17} aria-hidden='true' />
              </a>
              <a href={webSubtitleStoreUrl} className='text-link install-link'>
                Chrome에 설치 <ArrowUpRight size={16} aria-hidden='true' />
              </a>
              <p className='install-note'>
                <Monitor size={16} aria-hidden='true' />
                PC의 Chrome에서 설치할 수 있어요
              </p>
            </div>
          </div>
        </article>
      </section>

      <section id='help' className='site-container help-section' aria-labelledby='help-title'>
        <div>
          <h2 id='help-title' className='section-title'>
            사용하다 막히셨나요?
          </h2>
        </div>
        <div className='help-links'>
          <Link href='/play-plus#support' className='help-link'>
            <div>
              <strong>Play Plus 문의</strong>
              <span>사용 중 겪은 문제나 개선 의견을 알려주세요.</span>
            </div>
            <ArrowRight size={20} aria-hidden='true' />
          </Link>
          <a href={`${webSubtitleUrl}/help`} className='help-link'>
            <div>
              <strong>WebSubtitle 도움말</strong>
              <span>전용 사이트에서 사용법과 문제 해결을 확인하세요.</span>
            </div>
            <ArrowUpRight size={20} aria-hidden='true' />
          </a>
        </div>
      </section>

      <section className='maker-section'>
        <div className='site-container maker-inner'>
          <div className='maker-avatar' aria-hidden='true'>
            <BrandIcon />
          </div>
          <div className='maker-copy'>
            <h2>안녕하세요, 김사람입니다.</h2>
            <p>제가 만든 것들과 만들면서 든 생각을 여기에 남깁니다.</p>
          </div>
          <Link href='/about' className='text-link'>
            만드는 사람과 기록 <ArrowRight size={17} aria-hidden='true' />
          </Link>
        </div>
      </section>
    </>
  );
}
