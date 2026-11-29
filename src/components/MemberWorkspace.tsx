'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { draftCategories, readDrafts, validateDraft, type DemoDraft } from '@/lib/demo';
import { useMember } from './MemberProvider';

const blank = { title: '', category: '项目作品', summary: '', description: '', url: '' };

export default function MemberWorkspace() {
  const { name, ready, signOut } = useMember();
  const [drafts, setDrafts] = useState<DemoDraft[]>([]);
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const storageKey = name ? `agi-demo-drafts-v1:${encodeURIComponent(name)}` : '';

  useEffect(() => {
    setDrafts([]);
    setForm(blank);
    setEditingId(null);
    setMessage('');
    setError('');
    if (!storageKey) return;
    try { setDrafts(readDrafts(localStorage.getItem(storageKey))); }
    catch { setError('当前浏览器无法读取本地草稿。可以填写表单，但保存需要允许浏览器存储。'); }
  }, [storageKey]);

  function persist(next: DemoDraft[]) {
    try { localStorage.setItem(storageKey, JSON.stringify(next)); }
    catch { setError('草稿未保存。浏览器存储不可用或空间不足，请复制内容后重试。'); return false; }
    setDrafts(next);
    return true;
  }

  function save(event: React.FormEvent) {
    event.preventDefault();
    const error = validateDraft(form);
    setMessage('');
    setError(error);
    if (error) return;
    const draft: DemoDraft = { ...form, title: form.title.trim(), summary: form.summary.trim(), url: form.url.trim(), id: editingId ?? crypto.randomUUID(), updatedAt: new Date().toISOString() };
    const next = editingId ? drafts.map(item => item.id === editingId ? draft : item) : [draft, ...drafts];
    if (!persist(next)) return;
    setForm(blank);
    setEditingId(null);
    setMessage('演示稿已保存在当前浏览器。内容尚未提交或公开发布。');
  }

  if (!ready) return <section className="shell page-content"><p role="status">正在载入成员空间…</p></section>;
  if (!name) return <section className="shell empty-state"><p className="eyebrow">Member space</p><h1>先认识一下你。</h1><p>进入演示成员空间后，可以体验成果填写与草稿管理。</p><Link className="button button-primary" href="/login">体验成员登录</Link></section>;

  return <section className="shell page-content member-layout"><aside className="member-sidebar"><p className="eyebrow">Member space</p><h1>你好，{name}。</h1><p>把正在做的事，<br />记录下来。</p><a className="member-sidebar-active" href="#submission">填写成果</a><a href="#drafts">我的演示稿 <span>{drafts.length}</span></a><button className="quiet-link" onClick={signOut}>退出演示</button></aside><div className="member-main"><div className="notice">当前为界面与流程预览。草稿仅保存在当前浏览器，未上传到服务器，也不会出现在公开成果展示中。真实登录、文件上传与审核发布将分块实现。</div><section className="submission-panel" id="submission"><header><p className="eyebrow">Share your work</p><h2>{editingId ? '编辑成果演示稿' : '记录一项新成果'}</h2><p>先讲清楚你做了什么，也可以记录还在探索中的内容。</p></header><form onSubmit={save}>
    <div className="form-row"><label className="field">成果名称 <span className="required">必填</span><input required value={form.title} maxLength={80} onChange={event => setForm({ ...form, title: event.target.value })} placeholder="为你的成果起个名字" /></label><label className="field">成果类型<select value={form.category} onChange={event => setForm({ ...form, category: event.target.value })}>{draftCategories.map(category => <option key={category}>{category}</option>)}</select></label></div>
    <label className="field">一句话摘要 <span className="required">必填</span><textarea required rows={3} maxLength={240} value={form.summary} onChange={event => setForm({ ...form, summary: event.target.value })} placeholder="你希望解决什么问题，做了哪些尝试？" /><span className="field-help">最多 240 字</span></label>
    <label className="field">详细介绍<textarea rows={7} maxLength={10000} value={form.description} onChange={event => setForm({ ...form, description: event.target.value })} placeholder="介绍背景、实现思路、已有进展，或者仍待解决的问题。" /></label>
    <label className="field">作品或代码链接<input type="url" value={form.url} onChange={event => setForm({ ...form, url: event.target.value })} placeholder="https://" /><span className="field-help">可选，填写演示地址或代码仓库地址。</span></label>
    {error && <p className="form-error" role="alert">{error}</p>}{message && <p className="form-success" role="status">{message}</p>}
    <div className="form-actions"><button className="button button-primary" type="submit">保存演示稿</button>{editingId && <button className="button button-outline" type="button" onClick={() => { setForm(blank); setEditingId(null); }}>取消编辑</button>}<span>仅保存到当前浏览器</span></div>
  </form></section><section className="draft-panel" id="drafts"><h2>我的演示稿</h2>{drafts.length === 0 ? <p className="draft-empty">还没有演示稿。填写上方表单，试着记录一项成果。</p> : <div className="draft-list">{drafts.map(draft => <article key={draft.id}><div><span className="draft-category">{draft.category}</span><h3>{draft.title}</h3><p>{draft.summary}</p><small>本地演示稿 · 未发布</small></div><div className="draft-actions"><button className="quiet-link" onClick={() => { const { id, updatedAt, ...form } = draft; setForm(form); setEditingId(id); setError(''); setMessage(''); document.getElementById('submission')?.scrollIntoView(); }}>编辑</button><button className="quiet-link danger" onClick={() => { setError(''); if (persist(drafts.filter(item => item.id !== draft.id))) { if (editingId === draft.id) { setForm(blank); setEditingId(null); } setMessage('演示稿已删除。'); } }}>删除</button></div></article>)}</div>}</section></div></section>;
}
