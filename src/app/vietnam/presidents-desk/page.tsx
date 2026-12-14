import React from 'react';
import type { Metadata } from 'next';
import PresidentsDesk from '@/components/vietnam/PresidentsDesk';
import { canonical, socialMeta } from '@/lib/social';

const DESCRIPTION =
  'You are President Johnson. Make the Vietnam War decisions of 1965 to 1968 and compare your road with what really happened.';

export const metadata: Metadata = {
  title: 'The President’s desk',
  description: DESCRIPTION,
  ...socialMeta('The President’s desk: a Vietnam War simulation', DESCRIPTION),
  ...canonical('/vietnam/presidents-desk'),
};

export default function PresidentsDeskPage() {
  return (
    <div className="pb-20">
      <PresidentsDesk />
    </div>
  );
}
