import Link from 'next/link';
export default function NotFound() { return <section className="empty-state shell"><p className="eyebrow">Page not found</p><h1>这个页面还没有内容。</h1><p>可以回到首页，继续了解协会。</p><Link className="button button-primary" href="/">返回首页</Link></section>; }
