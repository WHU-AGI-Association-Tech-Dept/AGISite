import Link from 'next/link';
import { navigation, site } from '@/data/site';

export default function Footer() {
  return <footer className="site-footer"><div className="shell">
    <div className="footer-main"><div><span className="footer-wordmark">AGI<span>协会</span></span><p>{site.englishName}</p></div><div className="footer-links">{navigation.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div><p className="footer-note">让好奇心，<br />在交流与实践中继续。</p></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {site.name}</span><div><a href={site.repository} target="_blank" rel="noreferrer">GitHub</a><Link href="/about#contact">联系协会</Link><Link href="/credits">图片署名</Link><span>官网框架预览</span></div></div>
  </div></footer>;
}
