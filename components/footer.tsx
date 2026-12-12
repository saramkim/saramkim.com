import Link from 'next/link';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { contactEmail, webSubtitleUrl } from '@lib/products';
import { Wordmark } from '@components/brand';

export default function Footer() {
  return (
    <footer className='site-footer' id='help'>
      <div className='site-container'>
        <div className='footer-grid'>
          <div className='footer-brand'>
            <Link href='/'><Wordmark /></Link>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </div>
          <nav aria-label='둘러보기'>
            <h2>둘러보기</h2>
            <Link href='/projects'>프로젝트</Link>
            <Link href='/blog'>블로그</Link>
            <Link href='/about'>소개</Link>
            <a href='https://github.com/saramkim'>GitHub <ArrowUpRight size={14} aria-hidden='true' /></a>
          </nav>
          <nav aria-label='도움말과 문의'>
            <h2>도움말과 문의</h2>
            <a href='https://readmos.com/about/'>Readmos 안내 <ArrowUpRight size={14} aria-hidden='true' /></a>
            <Link href='/play-plus/guide'>Play Plus 사용법</Link>
            <Link href='/play-plus#support'>Play Plus 문의</Link>
            <a href={`${webSubtitleUrl}/help`}>WebSubtitle 도움말 <ArrowUpRight size={14} aria-hidden='true' /></a>
          </nav>
          <nav aria-label='정책과 앱 안내'>
            <h2>정책과 앱 안내</h2>
            <Link href='/play-plus/privacy'>Play Plus 개인정보처리방침</Link>
            <Link href='/worktrace'>Worktrace Backup</Link>
          </nav>
        </div>
        <div className='footer-bottom'>
          <span>© {new Date().getFullYear()} saramkim</span>
          <a href='#top'>맨 위로 <ArrowUp size={15} aria-hidden='true' /></a>
        </div>
      </div>
    </footer>
  );
}
