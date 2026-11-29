import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageHeading from '@/components/PageHeading';
import { site } from '@/data/site';
export const metadata: Metadata = { title: '关于我们' };

export default function AboutPage() {
  return <><PageHeading english="About us" title="从好奇出发，一起探索。" description="武汉大学 AGI 协会，一个交流想法、开展实践、分享收获的地方。" /><div className="shell about-photograph"><Image src="/images/campus.webp" alt="武汉大学老图书馆" width={1920} height={1285} /></div><section className="section shell split-layout"><h2>我们关注的，<br />也是想一起做的。</h2><div className="prose"><p>人工智能的研究与应用里，总有值得继续追问的问题。我们希望从同学们具体的兴趣出发，让不同背景的人有机会坐下来交流，一起阅读、尝试和协作。</p><h3>交流</h3><p>分享读到的论文、遇到的问题和不同的理解。讨论可以从基础知识开始，也可以围绕一个正在推进的项目展开。</p><h3>实践</h3><p>通过小项目和实验验证想法，在协作中记录过程，分享方法与经验。</p><Link className="text-link" href="/departments">寻找适合自己的参与方式</Link></div></section><section className="section section-soft" id="contact"><div className="shell split-layout"><div><p className="eyebrow">Get in touch</p><h2>保持联系。</h2></div><div className="prose"><p>协会联系方式、招新信息与正式介绍待补充。</p><p>官网开发协作目前在 GitHub 仓库进行。</p><a className="button button-outline" href={site.repository} target="_blank" rel="noreferrer">查看 GitHub 仓库</a></div></div></section></>;
}
