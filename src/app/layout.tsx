import type { Metadata } from 'next';
import { site } from '@/data/site';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { MemberProvider } from '@/components/MemberProvider';
import './globals.css';

export const metadata: Metadata = { title: { default: site.name, template: `%s | ${site.name}` }, description: site.description, icons: { icon: '/icon.svg' } };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="zh-CN" data-scroll-behavior="smooth"><body><a className="skip-link" href="#main">跳到主要内容</a><MemberProvider><Header /><main id="main">{children}</main><Footer /></MemberProvider></body></html>;
}
