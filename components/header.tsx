'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Wordmark } from '@components/brand';
import { ThemeToggle } from '@components/theme-toggle';

const navLinks = [
  { name: '홈', href: '/' },
  { name: '프로젝트', href: '/projects' },
  { name: '블로그', href: '/blog' },
  { name: '소개', href: '/about' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className='site-header'>
      <a href='#main-content' className='skip-link'>본문으로 건너뛰기</a>
      <div className='site-container header-inner'>
        <Link href='/' className='home-link'><Wordmark /></Link>
        <nav aria-label='주요 탐색'>
          {navLinks.map(({ name, href }) => {
            const current = pathname === href || pathname.startsWith(`${href}/`) ||
              (href === '/projects' && pathname.startsWith('/play-plus'));
            return (
              <Link key={href} href={href} aria-current={current ? 'page' : undefined}>
                {name}
              </Link>
            );
          })}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
