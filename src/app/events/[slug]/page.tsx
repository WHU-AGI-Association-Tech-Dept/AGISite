import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { events } from '@/data/site';
export function generateStaticParams() { return events.map(event => ({ slug: event.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; return { title: events.find(event => event.slug === slug)?.title ?? '活动详情' }; }
export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = events.find(event => event.slug === slug);
  if (!event) notFound();
  return <article className="shell detail-page"><Link className="breadcrumb" href="/events">近期活动 / {event.type}</Link><header className="detail-heading"><p className="eyebrow">{event.type}<span className="example-note">活动示意</span></p><h1>{event.title}</h1><p>{event.summary}</p></header><div className="detail-body"><div><Image className="detail-cover" src={event.image} alt="活动概念示意图" width={960} height={680} /><section className="prose"><h2>关于活动</h2><p>这里将介绍活动主题、参与方式、议程和需要提前准备的内容。当前内容用于确认活动详情页的排版与信息层级。</p></section></div><aside className="detail-aside"><h2>活动信息</h2><dl><div><dt>时间</dt><dd>{event.date}</dd></div><div><dt>地点</dt><dd>{event.location}</dd></div><div><dt>参与方式</dt><dd>待公布</dd></div></dl><p className="small muted">正式活动发布后补充报名入口。</p><Link className="button button-outline" href="/events">返回活动列表</Link></aside></div></article>;
}
