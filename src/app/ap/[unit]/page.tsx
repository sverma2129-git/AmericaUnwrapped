import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ApPracticePage, { apPracticeMetadata } from '@/components/unit/ApPracticePage';
import { UNITS, getUnit } from '@/data/units';

type Params = Promise<{ unit: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return UNITS.filter((u) => u.guide.apExam).map((u) => ({ unit: u.id }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const unit = getUnit((await params).unit);
  return unit ? apPracticeMetadata(unit) : {};
}

export default async function Page({ params }: { params: Params }) {
  const unit = getUnit((await params).unit);
  if (!unit) notFound();
  return <ApPracticePage unit={unit} />;
}
