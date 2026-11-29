import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { works } from '@/data/site';
export function generateStaticParams() { return works.map(work => ({ slug: work.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; return { title: works.find(work => work.slug === slug)?.title ?? '成果详情' }; }
export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = works.find(work => work.slug === slug);
  if (!work) notFound();
  return <article className="shell detail-page"><Link className="breadcrumb" href="/showcase">成果展示 / {work.category}</Link><header className="detail-heading"><p className="eyebrow">{work.category}<span className="example-note">示例内容</span></p><h1>{work.title}</h1><p>{work.summary}</p><div className="detail-byline"><span>{work.author}</span><div className="tags">{work.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></header><Image className="detail-cover" src={work.image} alt={`${work.title}概念示意图`} width={1200} height={800} /><div className="detail-body"><section className="prose"><h2>关于这项成果</h2><p>{work.description}</p><h2>接下来可以展示什么</h2><p>问题与背景、实现思路、演示截图、代码仓库和参与成员。具体字段可以在后续讨论中继续确定。</p></section><aside className="detail-aside"><p className="eyebrow">Share your work</p><h2>你也有想分享的成果？</h2><p>进入成员空间，体验成果提交流程。</p><Link className="button button-primary" href="/member">进入成员空间</Link><p className="small muted">当前为交互预览，提交内容不会公开发布。</p></aside></div></article>;
}
