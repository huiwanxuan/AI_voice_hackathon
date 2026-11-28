import { createFileRoute } from '@tanstack/react-router';
import { useRef, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { ArrowDown, ArrowRight, BookOpen, Check, ChevronDown, Clock3, Globe2, Heart, Languages, Leaf, Map, Mic, ShieldCheck, Sparkles, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { JourneyMap, StoryReader } from '@/components/story-reader';
import { acts, journeyPages, languages, scenes, type Language, type StoryPage } from '@/lib/story';
import cover from '@/assets/nezha-cover.asset.json';
import { createStory, illustrateScene } from '@/lib/story.functions';
import { VoiceConversation } from '@/components/voice-conversation';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: '哪吒全景图 · A Little Hero, a Wonderful Journey' },
    { name: 'description', content: 'Open a hand-painted Nezha storybook. Explore four acts and twenty scenes in Mandarin, English, Cantonese and Malay.' },
    { property: 'og:title', content: '哪吒全景图 · A Little Hero, a Wonderful Journey' },
    { property: 'og:description', content: 'A multilingual watercolor adventure of courage, kindness, and finding your way home.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

function Index() {
  const [brief, setBrief] = useState('');
  const [selected, setSelected] = useState<Language[]>(['zh-CN', 'en-SG']);
  const [length, setLength] = useState<4 | 20>(4);
  const [reader, setReader] = useState<{ pages: StoryPage[]; index: number } | null>(null);
  const [map, setMap] = useState(false);
  const [notice, setNotice] = useState('');
  const [voice, setVoice] = useState(false);
  const [stage, setStage] = useState('');
  const [generating, setGenerating] = useState(false);
  const [writtenStory, setWrittenStory] = useState<StoryPage[] | null>(null);
  const [paintNew, setPaintNew] = useState(true);
  const cancelled = useRef(false);
  const generate = useServerFn(createStory);
  const illustrate = useServerFn(illustrateScene);
  const builderRef = useRef<HTMLElement>(null);
  const toggleLanguage = (code: Language) => setSelected(previous => previous.includes(code) ? previous.length > 1 ? previous.filter(l => l !== code) : previous : [...previous, code]);
  const begin = async () => {
    if (!brief.trim()) { setReader({ pages: journeyPages(length), index: 0 }); return; }
    if (generating) return;
    setNotice(''); setWrittenStory(null); setGenerating(true); cancelled.current = false;
    try {
      setStage('1 / 3 · Writing your adventure…');
      const written = await generate({ data: { brief, length, languages: selected } });
      if (cancelled.current) return;
      setWrittenStory(written);
      if (!paintNew) { setReader({ pages: written, index: 0 }); return; }
      const illustrated: StoryPage[] = [];
      for (const [i, page] of written.entries()) {
        setStage(`2 / 3 · Painting scene ${i + 1} of ${written.length}…`);
        const picture = await illustrate({ data: { prompt: page.imagePrompt } });
        if (cancelled.current) return;
        illustrated.push({ ...page, image: picture.image });
      }
      setStage('3 / 3 · Your book is ready to read and listen.');
      setReader({ pages: illustrated, index: 0 });
    } catch (cause) { const text = cause instanceof Error ? cause.message : 'The story could not be completed. Your idea is still here.'; setNotice(text); if (text.includes('payment method')) setPaintNew(false); }
    finally { setGenerating(false); setStage(''); }
  };
  return <>
    <header className="site-header"><div className="brand"><span className="brand-mark"><Leaf size={24} strokeWidth={1.5} /></span><div><div className="brand-name">哪吒全景图</div><div className="brand-caption">Little stories. Limitless wonder.</div></div></div><div className="header-right"><Button className="quiet-link" variant="ghost" onClick={() => setMap(true)}><Map />The journey</Button><span className="header-divider" /><span className="header-language"><Globe2 size={16} />四种语言 · 4 languages</span></div></header>
    <main>
      <section className="hero">
        <img src={cover.url} className="hero-image" alt="Young Nezha riding wind-fire wheels over a turquoise river, surrounded by watercolor mountains and lotus flowers" fetchPriority="high" />
        <div className="hero-copy"><div className="eyebrow"><Sparkles />A little hero. A world of wonder.</div><h1>哪吒全景图</h1><div className="hero-title-en">Every adventure begins<br />with a little courage.</div><p className="hero-subtitle">Follow Nezha through misty mountains, magical seas,<br className="hidden sm:block" /> and a journey of finding his heart.</p><div className="hero-actions"><Button variant="story" onClick={() => builderRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}><BookOpen />Begin your story<ArrowRight /></Button><Button variant="ghost" className="hero-explore" onClick={() => setMap(true)}>Explore the journey<ArrowRight /></Button></div><div className="hero-meta"><span><BookOpen />4 acts · 20 scenes</span><span><Globe2 />4 languages</span><span><Heart />Made for little dreamers</span></div></div>
        <div className="hero-quote">童心不降，浩气长存。</div>
      </section>
      <section className="workshop" ref={builderRef}>
        <div className="section-heading"><div><h2>A story, just for you.</h2><p>A little imagination is all you need.</p></div><span className="small-tag"><ShieldCheck />Gentle adventures for curious hearts</span></div>
        <div className="builder"><div><label className="brief-label" htmlFor="story-brief">What shall we dream up?<span>Optional</span></label><div className="brief-input-wrap"><textarea id="story-brief" className="brief-input" placeholder="Perhaps a brave adventure with a friendly dragon… or a bedtime tale about kindness and magic." maxLength={500} value={brief} disabled={generating} onChange={event => { setBrief(event.target.value); setNotice(''); }} /><span className="brief-counter">{brief.length} / 500</span></div><div className="brief-bottom"><Button variant="paper" className="voice-button" onClick={() => setVoice(true)}><Mic />Tap to talk</Button><span className="voice-status"><span className="status-dot" />GPT Live · Inworld backup</span></div></div>
        <div><div className="builder-label"><Languages />Your story languages</div><div className="language-options">{languages.map(language => <Button key={language.code} variant="language" disabled={generating} aria-pressed={selected.includes(language.code)} onClick={() => toggleLanguage(language.code)}>{selected.includes(language.code) && <Check className="language-check" />}{language.label}</Button>)}</div><div className="builder-label journey-label"><BookOpen />Choose your adventure</div><div className="journey-options"><Button variant="ghost" className="journey-option" disabled={generating} aria-pressed={length === 4} onClick={() => setLength(4)}><span className="radio-dot" /><span className="journey-text"><strong>4-Act Quick Tale</strong><small>4 pages · A little everyday magic</small></span></Button><Button variant="ghost" className="journey-option" disabled={generating} aria-pressed={length === 20} onClick={() => setLength(20)}><span className="radio-dot" /><span className="journey-text"><strong>Full 20-Scene Epic</strong><small>20 pages · The whole adventure</small></span></Button></div><div className="create-row"><span className="create-note">One little hero.<br />So many ways to tell his story.</span><Button variant="story" disabled={generating} onClick={() => void begin()}><Sparkles />{generating ? 'Creating…' : brief.trim() ? 'Create my story' : 'Open my story'}<ArrowRight /></Button></div></div></div>
        {brief.trim() && <label className="illustration-choice"><input type="checkbox" checked={paintNew} disabled={generating} onChange={event => setPaintNew(event.target.checked)} />Paint new illustrations <span>Seedream · Inworld account billing</span></label>}
        {stage && <div className="progress-stage" role="status"><Sparkles />{stage}<Button variant="link" onClick={() => { cancelled.current = true; setStage('Finishing the current step; no more scenes will be generated.'); }}>Stop</Button></div>}
        {notice && <div className="notice" role="status">{notice}{writtenStory && <div className="mt-3"><Button variant="story" onClick={() => setReader({ pages: writtenStory, index: 0 })}><BookOpen />Read my written story</Button><p className="mt-2 text-xs">Your personalized story is ready, paired with the original panoramic artwork.</p></div>}{brief.trim() && !writtenStory && <div className="mt-3"><Button variant="paper" onClick={() => setReader({ pages: journeyPages(length), index: 0 })}><BookOpen />Read the classic journey</Button></div>}</div>}
      </section>
      <section className="journey-section"><div className="journey-inner"><div className="section-heading"><div><h2>Four chapters. One extraordinary heart.</h2><p>A timeless legend, one little adventure at a time.</p></div><Button variant="ghost" className="map-link" onClick={() => setMap(true)}>View the full map<ArrowRight /></Button></div><div className="act-grid">{acts.map((act, index) => <article key={act.name} className="act-card"><Button variant="ghost" className="h-auto w-full flex-col items-stretch gap-0 whitespace-normal p-0 text-left hover:bg-accent" aria-label={`Read Act ${index + 1}: ${act.name}`} onClick={() => setReader({ pages: scenes, index: index * 5 })}><img className="act-image" src={scenes[[1,7,13,19][index] ?? 0]?.image} alt={act.name} loading="lazy" /><div className="act-content"><div className="act-number"><span>ACT {String(index + 1).padStart(2,'0')}</span><span>SCENES {act.range}</span></div><h3>{act.name}</h3><div className="zh-title">{act.zh}</div><p className="act-caption">{act.caption}</p></div></Button></article>)}</div></div></section>
    </main>
    <footer className="footer"><span className="footer-quote">童心不降，浩气长存。</span><span>Woven with wonder. Told with heart.</span><span>Mandarin · English · Cantonese · Malay</span></footer>
    {map && <JourneyMap onClose={() => setMap(false)} onSelect={number => { setMap(false); setReader({ pages: scenes, index: number - 1 }); }} />}
    {reader && <StoryReader pages={reader.pages} startIndex={reader.index} selectedLanguages={selected} onClose={() => setReader(null)} />}
    {voice && <VoiceConversation lang={selected[0] ?? 'zh-CN'} onClose={() => setVoice(false)} onBrief={text => setBrief(text)} />}
  </>;
}
