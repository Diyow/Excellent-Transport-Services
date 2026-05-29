'use client';

import { useRouter, usePathname } from 'next/navigation';

export default function ScrollLink({ href, className, children, onClick }) {
  const router = useRouter();
  const pathname = usePathname();

  const smoothScrollToHash = (hash) => {
    const id = (hash || '').replace('#', '');
    const el = typeof document !== 'undefined' ? document.getElementById(id) : null;
    if (!el) return;
    const headerEl = typeof document !== 'undefined' ? document.querySelector('header') : null;
    const headerHeight = headerEl?.offsetHeight || 0;
    const y = el.getBoundingClientRect().top + window.pageYOffset - headerHeight - 8;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const handleNavClick = (e) => {
    e.preventDefault();
    if (onClick) onClick();

    if (href.startsWith('/#')) {
      const hash = href.substring(href.indexOf('#'));
      if (pathname === '/') {
        smoothScrollToHash(hash);
      } else {
        router.push(href);
        setTimeout(() => smoothScrollToHash(hash), 120);
      }
    } else {
      router.push(href);
    }
  };

  return (
    <a href={href} className={className} onClick={handleNavClick}>
      {children}
    </a>
  );
}
