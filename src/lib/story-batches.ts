import { journeyPages } from './story';

// Bound multilingual output size without changing the canonical journey.
export function storyBatches(length: 4 | 20) {
  const pages = journeyPages(length);
  const batches = [];
  for (let start = 0; start < pages.length; start += 4) {
    batches.push(pages.slice(start, start + 4));
  }
  return batches;
}