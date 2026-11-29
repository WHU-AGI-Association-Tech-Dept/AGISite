import Image from 'next/image';
import Link from 'next/link';
import { navigation, works } from '@/data/site';
import WorkCard from '@/components/WorkCard';
import EventList from '@/components/EventList';

export default function HomePage() {
  return <>
    <section className="home-cover" aria-labelledby="cover-title"><Image src="/images/campus.webp" alt="武汉大学老图书馆" fill priority sizes="100vw" className="cover-photo" /><div className="cover-overlay"></div><div className="shell cover-content"><p className="cover-eyebrow">WHU AGI ASSOCIATION</p><h1 id="cover-title">武汉大学<br /><span>AGI 协会</span></h1><div className="cover-bottom"><p>交流想法，动手实践。<br />一起探索人工智能。</p><a className="cover-explore" href="#introduction">认识我们<span className="down-chevron" aria-hidden="true"></span></a></div></div><span className="cover-caption">珞珈山下，保持好奇</span></section>
    <section className="section intro-section shell" id="introduction"><div className="intro-copy"><p className="eyebrow">About the association</p><h2>找到一起<br />探索的人。</h2><p>一个问题、一篇论文、一个还没完成的想法，都可以成为交流的开始。</p><p>在 AGI 协会，我们希望把阅读中的思考带进讨论，把讨论中的想法带进实践，再把实践中的收获分享给彼此。</p><Link className="text-link" href="/about">了解我们的协会</Link></div><div className="quick-nav">{navigation.map(item => <Link href={item.href} key={item.href}><span>{item.english}</span><h3>{item.label}</h3><p>{item.description}</p><span className="quick-nav-line" aria-hidden="true"></span></Link>)}</div></section>
    <section className="section section-soft"><div className="shell"><div className="section-heading"><div><p className="eyebrow">Made by our members</p><h2>让探索，有迹可循。</h2></div><div className="section-heading-side"><p>项目、阅读与实验，<br />记录每一次尝试。</p><Link className="button button-outline" href="/showcase">浏览全部成果</Link></div></div><div className="work-grid">{works.map(work => <WorkCard key={work.slug} work={work} />)}</div><p className="section-footnote">以上为展示结构示例，正式成果将在成员提交后补充。</p></div></section>
    <section className="section shell"><div className="section-heading"><div><p className="eyebrow">Meet, learn & build</p><h2>下一次，一起参与。</h2></div><Link className="text-link" href="/events">查看近期活动</Link></div><EventList /></section>
    <section className="participate-banner"><div className="shell"><div><p className="eyebrow">Find your place</p><h2>带着你的好奇心来。</h2><p>看看各个部门在做什么，找到自己想参与的事。</p></div><Link className="button button-white" href="/departments">认识我们的部门</Link></div></section>
  </>;
}
