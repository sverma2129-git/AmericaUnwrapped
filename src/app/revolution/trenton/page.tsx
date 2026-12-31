import React from 'react';
import type { Metadata } from 'next';
import DecisionSim from '@/components/common/DecisionSim';
import { TRENTON_SIM } from '@/data/revolution/trentonSim';
import { canonical, socialMeta } from '@/lib/social';

const DESCRIPTION =
  'You are General Washington in the winter of 1776. Make four decisions, from the retreat across New Jersey to the aftermath of Trenton, and compare your road with what really happened.';

export const metadata: Metadata = {
  title: 'Winter 1776',
  description: DESCRIPTION,
  ...socialMeta('Winter 1776: a Revolution simulation', DESCRIPTION),
  ...canonical('/revolution/trenton'),
};

export default function TrentonSimPage() {
  return (
    <div className="pb-20">
      <DecisionSim config={TRENTON_SIM} />
    </div>
  );
}
