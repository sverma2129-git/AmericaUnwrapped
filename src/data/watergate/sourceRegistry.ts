import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import * as ch01 from './registry/ch01';
import * as ch02 from './registry/ch02';
import * as ch04 from './registry/ch04';
import * as ch06 from './registry/ch06';
import * as exam from './registry/exam';

// The Watergate unit's sources and citations. Entries live per chapter in
// ./registry/; the site registry in src/data/site/sources.ts merges every unit.

const CHAPTER_REGISTRIES = [ch01, ch02, ch04, ch06, exam];

export const SOURCE_REGISTRY: SourceRegistryEntry[] = CHAPTER_REGISTRIES.flatMap((r) => r.sources);

export const CITATION_REGISTRY: Record<string, ChapterCitation> = Object.assign({}, ...CHAPTER_REGISTRIES.map((r) => r.citations));
