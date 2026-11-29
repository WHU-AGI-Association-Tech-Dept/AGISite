import Image from 'next/image';
import Link from 'next/link';
import type { Work } from '@/data/site';

export default function WorkCard({ work }: { work: Work }) {
  return <article className="work-card"><Link className="work-image" href={`/showcase/${work.slug}`} aria-label={`查看${work.title}`}><Image src={work.image} alt={`${work.title}概念示意图`} width={960} height={680} />{work.example && <span className="image-label">示例内容</span>}</Link><div className="work-copy"><div className="work-meta"><span>{work.category}</span><span>{work.author}</span></div><h3><Link href={`/showcase/${work.slug}`}>{work.title}</Link></h3><p>{work.summary}</p><div className="work-bottom"><div className="tags">{work.tags.map(tag => <span key={tag}>{tag}</span>)}</div><Link className="quiet-link" href={`/showcase/${work.slug}`}>查看成果</Link></div></div></article>;
}
