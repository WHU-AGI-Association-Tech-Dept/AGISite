import Image from 'next/image';
import Link from 'next/link';
import { departments, events, navigation, works } from '@/data/site';
import WorkCard from '@/components/WorkCard';
import HomeMotion from '@/components/HomeMotion';
import './home.css';

export default function HomePage() {
  return <div className="home-page">
    <HomeMotion />
    <section className="institution-cover" aria-labelledby="cover-title">
      <Image src="/images/campus.webp" alt="武汉大学老图书馆" fill priority sizes="100vw" className="cover-photograph" />
      <div className="cover-shade" aria-hidden="true" />
      <div className="shell cover-heading">
        <p>WUHAN UNIVERSITY</p>
        <h1 id="cover-title" aria-label="武汉大学 AGI 协会"><span>武汉大学</span><Image className="cover-agi-mark" src="/images/agi-monogram-bold-white.svg" alt="" aria-hidden="true" width={900} height={720} priority /><span>协会</span></h1>
        <span>WHU AGI Association</span>
      </div>
    </section>
    <a className="cover-explore" href="#introduction">走近 AGI 协会<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 5.5 8 10.5 13 5.5" stroke="currentColor" strokeWidth="1.75" /></svg></a>

    <section className="campus-section association-overview" id="introduction" aria-labelledby="introduction-title">
      <div className="shell">
        <header className="campus-heading"><h2 id="introduction-title">关于我们</h2><p>About the Association</p></header>
        <p className="association-lead">交流想法，动手实践，一起探索人工智能。</p>
        <p className="association-description">从一篇论文、一个问题，到一个正在实现的想法。<br />我们希望在这里找到同行的人，一起阅读、讨论、做项目，也分享实践中的收获。</p>
        <nav className="association-links" aria-label="协会栏目">{navigation.map(item => <Link key={item.href} href={item.href}>{item.label}<span aria-hidden="true">↗</span></Link>)}</nav>
      </div>
    </section>

    <section className="campus-section campus-news" aria-labelledby="news-title">
      <div className="shell">
        <header className="campus-heading"><h2 id="news-title">近期活动</h2><p>News &amp; Events</p></header>
        <div className="campus-news-grid">
          {events.map((event, index) => <Link className={`campus-story${index === 0 ? ' campus-story-lead' : ''}`} key={event.slug} href={`/events/${event.slug}`}>
            <div className="campus-story-image"><Image src={event.image} alt={`${event.type}概念示意图`} width={960} height={680} sizes="(max-width: 760px) 100vw, 60vw" /></div>
            <div className="campus-story-copy"><span>{event.type} · 活动示意</span><h3>{event.title}</h3><p>{event.summary}</p><small>{event.date} · {event.location}</small></div>
          </Link>)}
        </div>
        <div className="campus-action"><Link className="campus-button" href="/events">查看近期活动</Link></div>
      </div>
    </section>

    <section className="campus-section" aria-labelledby="departments-title">
      <div className="shell academic-layout">
        <div className="academic-intro">
          <header className="campus-heading"><h2 id="departments-title">我们的部门</h2><p>Learn, Build &amp; Share</p></header>
          <div className="academic-copy">
            <p className="academic-lead">找到感兴趣的事，<br />和愿意一起做的人。</p>
            <p>喜欢写代码，可以从一个小项目开始；对研究感兴趣，可以带着读过的论文来讨论。活动组织和内容记录，同样需要你的参与。</p>
            <p>这里先展示技术部与两类参与方向，具体部门设置和职责将由协会补充。</p>
          </div>
          <div><Link className="campus-button" href="/departments">了解各个部门</Link></div>
        </div>
        <div className="academic-columns">
          {departments.map((department) => <article className="academic-column" key={department.id}>
            <Link className="academic-image" href={`/departments#${department.id}`} aria-label={`了解${department.name}`}><Image src={department.image} alt={`${department.name}概念示意图`} width={960} height={680} sizes="(max-width: 760px) 100vw, 50vw" /><span>方向示意</span></Link>
            <h3><Link href={`/departments#${department.id}`}>{department.name}</Link></h3><span>{department.english}</span><p>{department.description}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="showcase-panorama" aria-labelledby="showcase-title">
      <Image src="/images/campus.webp" alt="珞珈山下的武汉大学校园" fill sizes="100vw" />
      <div className="panorama-shade" aria-hidden="true" />
      <div className="shell panorama-copy"><p>Association Showcase</p><h2 id="showcase-title">分享探索中的成果</h2><Link href="/showcase">查看全部成果 <span aria-hidden="true">→</span></Link></div>
    </section>

    <section className="campus-section campus-research" aria-labelledby="featured-title">
      <div className="shell research-layout">
        <div className="research-intro">
          <header className="campus-heading"><h2 id="featured-title">成果展示</h2><p>Selected Work</p></header>
          <p>项目作品、阅读笔记、实验记录。把做过的尝试整理下来，交流方法，也留下还想继续研究的问题。</p>
          <Link className="campus-button" href="/showcase">浏览全部成果</Link>
          <p className="research-note">当前为展示示例，正式成果由成员提交后补充。</p>
        </div>
        <div className="research-columns">
          {works.map(work => <WorkCard key={work.slug} work={work} />)}
          <Link className="contribute-card" href="/member"><span className="contribute-symbol" aria-hidden="true">＋</span><h3>分享你的探索</h3><p>整理项目、笔记与实验记录，<br />从一份成果草稿开始。</p><span className="contribute-link">进入成员空间 <span aria-hidden="true">→</span></span></Link>
        </div>
      </div>
    </section>
    <section className="campus-section association-contact" aria-labelledby="contact-title"><div className="shell"><header className="campus-heading"><h2 id="contact-title">一起参与</h2><p>Stay Curious, Together</p></header><p>带着问题来交流，带着想法来实践。</p><div className="campus-action"><Link className="campus-button" href="/about#contact">联系协会</Link></div></div></section>
  </div>;
}
