'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

/** The "Report a mistake" Google Form, and its question "Which page is it on?". */
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSeM0rl_Oqq8LQJ3q7Z4T5gBBTWiwtYEnuH8ALNtGcKv4984Bg/viewform';
const PAGE_FIELD = 'entry.545057762';

export const reportUrl = (page: string) => `${FORM}?usp=pp_url&${PAGE_FIELD}=${encodeURIComponent(page)}`;

/**
 * Opens the mistake form with the page already filled in. The link carries the
 * page's path; a click swaps in the full address, including the section the
 * reader is on, so the report says exactly where to look.
 */
export default function ReportMistakeLink({ children, className }: { children: React.ReactNode; className?: string }) {
  const pathname = usePathname() ?? '/';
  return (
    <a
      href={reportUrl(pathname)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={(e) => {
        e.currentTarget.href = reportUrl(window.location.href);
      }}
    >
      {children}
    </a>
  );
}
