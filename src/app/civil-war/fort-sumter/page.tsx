import React from 'react';
import type { Metadata } from 'next';
import DecisionSim from '@/components/common/DecisionSim';
import { FORT_SUMTER } from '@/data/civil-war/fortSumter';
import { canonical, socialMeta } from '@/lib/social';

const DESCRIPTION =
  'You are President Lincoln. Make four decisions from March and April 1861, from your first speech to the call for troops, and compare your road with what really happened.';

export const metadata: Metadata = {
  title: 'Fort Sumter',
  description: DESCRIPTION,
  ...socialMeta('Fort Sumter: a Civil War simulation', DESCRIPTION),
  ...canonical('/civil-war/fort-sumter'),
};

export default function FortSumterPage() {
  return (
    <div className="pb-20">
      <DecisionSim config={FORT_SUMTER} />
    </div>
  );
}
