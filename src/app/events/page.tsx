import type { Metadata } from 'next';
import PageHeading from '@/components/PageHeading';
import EventList from '@/components/EventList';
export const metadata: Metadata = { title: '近期活动' };
export default function EventsPage() {
  return <><PageHeading english="Upcoming events" title="让交流，从见面开始。" description="论文共读、项目交流与技术实践。下一次活动，从这里了解。" /><section className="shell page-content"><p className="notice">以下为活动页面示例，活动时间、地点与报名方式待正式发布。</p><EventList /></section></>;
}
