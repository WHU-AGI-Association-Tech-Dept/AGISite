import Link from 'next/link';
import { events } from '@/data/site';

export default function EventList() {
  return <div className="event-list">{events.map(event => <Link className="event-row" href={`/events/${event.slug}`} key={event.slug}><div className="event-date"><strong>待定</strong><span>活动时间</span></div><div className="event-copy"><p className="eyebrow">{event.type}<span className="example-note">活动示意</span></p><h3>{event.title}</h3><p>{event.summary}</p></div><div className="event-location"><span>{event.location}</span><span className="quiet-link">了解活动</span></div></Link>)}</div>;
}
