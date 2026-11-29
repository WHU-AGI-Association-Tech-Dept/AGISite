'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { navigation, site } from '@/data/site';
import { useMember } from './MemberProvider';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const { name } = useMember();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    };
    const desktop = window.matchMedia('(min-width: 1000px)');
    const resize = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener('keydown', close);
    desktop.addEventListener('change', resize);
    return () => { document.removeEventListener('keydown', close); desktop.removeEventListener('change', resize); };
  }, [open]);
  const memberLink = <Link className="member-link" href={name ? '/member' : '/login'}>{name ? '成员空间' : '成员登录'}</Link>;
  return <header className="site-header">
    <div className="shell header-inner">
      <Link href="/" className="brand" aria-label={`${site.name}首页`} onClick={() => setOpen(false)}>
        <Image className="brand-logo" src="/images/agi-badge.svg" alt="" width={44} height={44} priority />
        <span className="brand-copy"><strong>武汉大学 AGI 协会</strong><small>{site.englishName}</small></span>
      </Link>
      <nav className="desktop-nav" aria-label="主导航">
        {navigation.map(item => <Link key={item.href} href={item.href} aria-current={pathname.startsWith(item.href) ? 'page' : undefined}>{item.label}</Link>)}
        {memberLink}
      </nav>
      <button className="menu-toggle" ref={toggle} type="button" aria-label={open ? '关闭导航' : '打开导航'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}><span></span><span></span><span></span></button>
    </div>
    <nav className="mobile-nav shell" id="mobile-nav" hidden={!open} aria-label="移动端导航">
      {navigation.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={pathname.startsWith(item.href) ? 'page' : undefined}>{item.label}<small>{item.english}</small></Link>)}
      {memberLink}
    </nav>
  </header>;
}
