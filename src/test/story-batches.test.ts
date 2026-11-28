import { describe, expect, it } from 'vitest';
import { storyBatches } from '@/lib/story-batches';

describe('bounded multilingual story generation', () => {
  it('keeps all twenty scenes ordered in five bounded requests', () => {
    const batches = storyBatches(20);
    expect(batches.map(batch => batch.length)).toEqual([4, 4, 4, 4, 4]);
    expect(batches.flat().map(page => page.pageNumber)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
  });
  it('keeps the four-scene highlights in one request', () => {
    const batches = storyBatches(4);
    expect(batches).toHaveLength(1);
    expect(batches.flat().map(page => page.pageNumber)).toEqual([1, 8, 14, 20]);
  });
});