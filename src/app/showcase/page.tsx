import type { Metadata } from 'next';
import PageHeading from '@/components/PageHeading';
import ShowcaseGrid from '@/components/ShowcaseGrid';
export const metadata: Metadata = { title: '成果展示' };
export default function ShowcasePage() {
  return <><PageHeading english="Showcase" title="把每一次尝试，留下来。" description="在这里分享项目作品、阅读记录与实验探索。" /><section className="shell page-content"><ShowcaseGrid /></section></>;
}
