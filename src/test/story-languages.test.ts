import { describe, expect, it, vi } from 'vitest';
import { completeStoryLanguages, type GeneratedSegment } from '@/lib/story-languages';
import type { Language } from '@/lib/story';

const segment = (lang: Language, text = `Original ${lang}`): GeneratedSegment => ({ lang, text, phonetic: '', englishGloss: 'A kind adventure.' });
const selected: Language[] = ['zh-CN', 'en-SG', 'yue-HK', 'ms-MY'];

describe('requested story languages', () => {
  for (const lang of selected) {
    it(`repairs missing ${lang} without losing existing story text`, async () => {
      const existing = selected.filter(code => code !== lang).map(code => segment(code));
      const pages = [1, 8, 14, 20].map(pageNumber => ({ pageNumber, storySegments: existing }));
      const translate = vi.fn(async (code: Language, missing: typeof pages) => ({ pages: missing.map(page => ({ pageNumber: page.pageNumber, segment: segment(code, `Translated scene ${page.pageNumber}`) })) }));
      const result = await completeStoryLanguages(pages, selected, translate);
      expect(translate).toHaveBeenCalledTimes(1);
      expect(translate.mock.calls[0]?.[0]).toBe(lang);
      for (const page of result) {
        expect(page.storySegments.map(item => item.lang)).toEqual(selected);
        expect(page.storySegments.find(item => item.lang === lang)?.text).toBe(`Translated scene ${page.pageNumber}`);
        for (const original of existing) expect(page.storySegments.find(item => item.lang === original.lang)).toEqual(original);
      }
      expect(pages[0]?.storySegments).toEqual(existing);
    });
  }
  it('does not translate already complete pages and removes duplicate/unrequested languages', async () => {
    const translate = vi.fn();
    const pages = [{ pageNumber: 1, storySegments: [...selected.map(code => segment(code)), segment('ms-MY', 'Duplicate')] }];
    const result = await completeStoryLanguages(pages, ['ms-MY', 'yue-HK'], translate);
    expect(translate).not.toHaveBeenCalled();
    expect(result[0]?.storySegments.map(item => item.lang)).toEqual(['ms-MY', 'yue-HK']);
  });
  it('requests only the scenes missing a language', async () => {
    const pages = [{ pageNumber: 1, storySegments: [segment('ms-MY')] }, { pageNumber: 8, storySegments: [segment('en-SG')] }];
    const translate = vi.fn(async () => ({ pages: [{ pageNumber: 8, segment: segment('ms-MY') }] }));
    await completeStoryLanguages(pages, ['ms-MY'], translate);
    expect(translate).toHaveBeenCalledTimes(1);
    expect(translate.mock.calls[0]).toEqual(['ms-MY', [expect.objectContaining({ pageNumber: 8 })]]);
    expect(pages[1]?.storySegments.map(item => item.lang)).toEqual(['en-SG']);
  });
  it.each([
    { pages: [] },
    { pages: [{ pageNumber: 1, segment: segment('en-SG') }] },
    { pages: [{ pageNumber: 8, segment: segment('ms-MY') }] },
    { pages: [{ pageNumber: 1, segment: segment('ms-MY', ' ') }] },
    { pages: [{ pageNumber: 1, segment: segment('ms-MY') }, { pageNumber: 1, segment: segment('ms-MY') }] },
  ])('rejects incomplete or mismatched repairs without unbounded retries: %j', async repair => {
    const translate = vi.fn(async () => repair);
    await expect(completeStoryLanguages([{ pageNumber: 1, storySegments: [segment('en-SG')] }], ['ms-MY'], translate)).rejects.toThrow('Malay translation could not be completed');
    expect(translate).toHaveBeenCalledTimes(1);
  });
});