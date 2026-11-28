import { z } from 'zod';
import { languages, type Language } from './story';

export const storyLanguageSchema = z.enum(['zh-CN', 'en-SG', 'yue-HK', 'ms-MY']);
export const storySegmentSchema = z.object({
  text: z.string().trim().min(1), lang: storyLanguageSchema,
  phonetic: z.string(), englishGloss: z.string(),
});
export type GeneratedSegment = z.infer<typeof storySegmentSchema>;
type LanguagePage = { pageNumber: number; storySegments: GeneratedSegment[] };
const translationsSchema = z.object({ pages: z.array(z.object({
  pageNumber: z.number().int(), segment: storySegmentSchema,
})) });

// Repair only omitted translations; never replace the personalized narrative
// with a different scene or silently drop a selected language.
export async function completeStoryLanguages<T extends LanguagePage>(
  pages: T[], requested: Language[],
  translate: (lang: Language, missing: T[]) => Promise<unknown>,
): Promise<T[]> {
  const completed = pages.map(page => ({ ...page, storySegments: [...page.storySegments] }));
  const ordered = [...new Set(requested)];
  for (const lang of ordered) {
    const missing = completed.filter(page => !page.storySegments.some(segment => segment.lang === lang));
    if (!missing.length) continue;
    const name = languages.find(language => language.code === lang)?.name ?? lang;
    const parsed = translationsSchema.safeParse(await translate(lang, missing));
    if (!parsed.success) throw new Error(`The ${name} translation could not be completed. Please try creating your story again; your idea is still here.`);
    const translated = parsed.data.pages;
    if (translated.length !== missing.length || new Set(translated.map(page => page.pageNumber)).size !== missing.length ||
      translated.some(page => page.segment.lang !== lang || !missing.some(original => original.pageNumber === page.pageNumber))) {
      throw new Error(`The ${name} translation could not be completed. Please try creating your story again; your idea is still here.`);
    }
    for (const page of missing) {
      const translation = translated.find(item => item.pageNumber === page.pageNumber);
      if (translation) page.storySegments.push(translation.segment);
    }
  }
  return completed.map(page => ({ ...page, storySegments: ordered.map(lang => {
    const segment = page.storySegments.find(item => item.lang === lang);
    if (!segment) throw new Error('A selected language could not be completed. Your idea is still here.');
    return segment;
  }) }));
}