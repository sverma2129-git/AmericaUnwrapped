import { buildSearchIndex } from '@/lib/searchIndex';

// The whole index is written to a file when the site is built.
export const dynamic = 'force-static';

export function GET() {
  return Response.json(buildSearchIndex());
}
