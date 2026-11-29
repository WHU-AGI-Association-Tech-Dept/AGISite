import type { Metadata } from 'next';
import PageHeading from '@/components/PageHeading';
import { departments } from '@/data/site';
export const metadata: Metadata = { title: '我们的部门' };

export default function DepartmentsPage() {
  return <><PageHeading english="Our departments" title="不同的兴趣，共同的探索。" description="从技术实践到学术交流，找到想一起做的事。" /><section className="shell page-content"><p className="notice">当前为部门页面框架。除技术部外，其余为示例方向，正式名称、职责及负责人待协会确认。</p><div className="department-list">{departments.map(department => <article className="department-row" id={department.id} key={department.id}><div><p className="eyebrow">{department.english}</p><h2>{department.name}</h2></div><div><p className="department-description">{department.description}</p><div className="tags">{department.topics.map(topic => <span key={topic}>{topic}</span>)}</div><p className="muted small">{department.note}</p></div><span className="department-symbol" aria-hidden="true">{department.id === 'technology' ? '</>' : department.id === 'research' ? '[ ]' : '( )'}</span></article>)}</div></section></>;
}
