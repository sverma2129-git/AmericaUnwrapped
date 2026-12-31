import React from 'react';
import type { Metadata } from 'next';
import DecisionSim from '@/components/common/DecisionSim';
import { MISSILE_CRISIS } from '@/data/sixties/missileCrisis';
import { canonical, socialMeta } from '@/lib/social';

const DESCRIPTION =
  'You are President Kennedy. Make four decisions from the Cuban Missile Crisis, October 1962, and compare your road with what really happened.';

export const metadata: Metadata = {
  title: 'Thirteen days in October',
  description: DESCRIPTION,
  ...socialMeta('Thirteen days in October: a Cuban Missile Crisis simulation', DESCRIPTION),
  ...canonical('/sixties/missile-crisis'),
};

export default function MissileCrisisPage() {
  return (
    <div className="pb-20">
      <DecisionSim config={MISSILE_CRISIS} />
    </div>
  );
}
