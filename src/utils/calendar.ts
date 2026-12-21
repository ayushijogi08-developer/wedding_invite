import { INVITE_DATA, type InviteEvent } from '../data/invite';

function toIcsUtc(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export function downloadWeddingIcs(ev?: InviteEvent) {
  const start = new Date(ev?.startIso ?? INVITE_DATA.countdownTargetIso);
  const end = new Date(start.getTime() + (ev ? 4 : 10) * 60 * 60 * 1000);
  const dtStart = toIcsUtc(start);
  const dtEnd = toIcsUtc(end);

  const summary = ev?.name ?? `Wedding of ${INVITE_DATA.groom} & ${INVITE_DATA.bride}`;
  const location = ev?.address ?? INVITE_DATA.events[1]?.address ?? INVITE_DATA.city;
  const uid = `${ev?.id ?? 'wedding'}-rohan-kritika-2027@wedding.local`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${INVITE_DATA.groom} and ${INVITE_DATA.bride}//Wedding Invitation//EN`,
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtStart}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${summary}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${INVITE_DATA.introLine} ${INVITE_DATA.groom} & ${INVITE_DATA.bride}.`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${ev ? ev.id : `${INVITE_DATA.groom}-and-${INVITE_DATA.bride}-Wedding`}.ics`;
  link.click();
  URL.revokeObjectURL(url);
}
