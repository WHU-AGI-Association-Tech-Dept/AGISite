'use client';

import { useState } from 'react';
import { works } from '@/data/site';
import { filterWorks } from '@/lib/demo';
import WorkCard from './WorkCard';

export default function ShowcaseGrid() {
  const [category, setCategory] = useState('');
  const [query, setQuery] = useState('');
  const filtered = filterWorks(works, query, category);
  return <><div className="filter-bar"><div className="filter-tabs" role="group" aria-label="成果类型">{['', ...new Set(works.map(work => work.category))].map(value => <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}>{value || '全部成果'}</button>)}</div><label className="search-field"><span className="sr-only">搜索成果</span><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="6" /><path d="m15 15 5 5" /></svg><input type="search" placeholder="搜索名称、标签" value={query} onChange={event => setQuery(event.target.value)} /></label></div>
    <p className="result-count" role="status">共 {filtered.length} 项成果<span>当前展示为页面结构示例</span></p>
    {filtered.length ? <div className="work-grid">{filtered.map(work => <WorkCard work={work} key={work.slug} />)}</div> : <div className="empty-state"><h2>没有找到相关成果</h2><p>换一个关键词，或查看全部成果。</p><button className="button button-outline" onClick={() => { setQuery(''); setCategory(''); }}>查看全部成果</button></div>}
  </>;
}
