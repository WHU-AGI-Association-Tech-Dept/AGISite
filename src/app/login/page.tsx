import Image from 'next/image';
import LoginForm from '@/components/LoginForm';
export const metadata = { title: '成员登录' };
export default function LoginPage() { return <section className="login-layout"><div className="login-visual"><Image src="/images/campus.webp" alt="武汉大学老图书馆" fill sizes="50vw" /><div><p className="eyebrow">WHU AGI ASSOCIATION</p><h2>让想法，<br />在这里生长。</h2></div></div><LoginForm /></section>; }
