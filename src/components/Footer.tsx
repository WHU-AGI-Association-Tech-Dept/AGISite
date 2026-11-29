import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/data/site';

export default function Footer() {
  return <footer className="site-footer"><div className="shell">
    <Link className="footer-identity" href="/" aria-label={`${site.name}首页`}><Image src="/images/agi-monogram.svg" alt="" width={80} height={80} /><span><strong>{site.name}</strong><small>{site.englishName}</small></span></Link>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {site.name}</span><a href={site.repository} target="_blank" rel="noreferrer">GitHub</a><Link href="/about#contact">联系协会</Link><Link href="/credits">图片署名</Link><span>官网框架预览</span></div>
  </div></footer>;
}
