'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMember } from './MemberProvider';

export default function LoginForm() {
  const [value, setValue] = useState('');
  const { name, ready, signIn } = useMember();
  const router = useRouter();
  return <div className="login-card"><p className="eyebrow">Member access</p><h1>你好，<br />一起做点什么。</h1><p>在成员空间记录和分享你的成果。</p><div className="notice">当前为交互预览，尚未接入真实账号系统。请使用演示名称体验，无需提供账号密码。</div>{ready && name ? <div><p>你已作为「{name}」进入演示。</p><Link className="button button-primary full-width" href="/member">继续进入成员空间</Link></div> : <form onSubmit={event => { event.preventDefault(); signIn(value); router.push('/member'); }}><label className="field">演示名称<input value={value} maxLength={24} onChange={event => setValue(event.target.value)} placeholder="怎么称呼你？" autoComplete="off" /></label><button className="button button-primary full-width" type="submit">体验成员空间</button></form>}<Link className="quiet-link login-back" href="/">返回协会首页</Link></div>;
}
