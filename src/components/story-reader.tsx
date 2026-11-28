import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, Map, Mic, Pause, Play, RotateCcw, Sparkles, Volume2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { acts, languages, scenes, type Language, type StoryPage } from '@/lib/story';
import panorama from '@/assets/nezha-panorama.asset.json';
import type { PageFlip } from 'page-flip';
import { useServerFn } from '@tanstack/react-start';
import { narrateText } from '@/lib/story.functions';
import { VoiceConversation } from '@/components/voice-conversation';

export function JourneyMap({ onClose, onSelect, current }: { onClose: () => void; onSelect: (scene: number) => void; current?: number }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const previous = document.activeElement;
    closeRef.current?.focus();
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); onClose(); }
      if (event.key === 'Tab') {
        const items = document.querySelectorAll<HTMLButtonElement>('.map-dialog button');
        const first = items[0]; const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener('keydown', handler);
    return () => { document.removeEventListener('keydown', handler); if (previous instanceof HTMLElement) previous.focus(); };
  }, [onClose]);
  return <div className="dialog-overlay" onClick={onClose}>
    <section className="map-dialog" role="dialog" aria-modal="true" aria-labelledby="map-title" onClick={event => event.stopPropagation()}>
      <div className="section-heading"><div><h2 id="map-title">The Nezha Journey · 哪吒全景图</h2><p>Four acts. Twenty moments of courage.</p></div><Button ref={closeRef} variant="ghost" size="icon" onClick={onClose} aria-label="Close journey map"><X /></Button></div>
      <img className="panorama" src={panorama.url} alt="Nezha’s twenty-scene journey across misty mountains, the Four Seas, and Chentang Pass" />
      <div className="map-scenes">{scenes.map(scene => <Button key={scene.pageNumber} variant="paper" className="map-scene" aria-current={current === scene.pageNumber} onClick={() => onSelect(scene.pageNumber)}><span>{String(scene.pageNumber).padStart(2,'0')}</span>{scene.sceneTitleZh}{current === scene.pageNumber && <Check />}</Button>)}</div>
    </section>
  </div>;
}

export function StoryReader({ pages, selectedLanguages, onClose, startIndex = 0 }: { pages: StoryPage[]; selectedLanguages: Language[]; onClose: () => void; startIndex?: number }) {
  const [index, setIndex] = useState(startIndex);
  const [showMap, setShowMap] = useState(false);
  const [hints, setHints] = useState(false);
  const [translation, setTranslation] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [message, setMessage] = useState('');
  const [voice, setVoice] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const narrationRevision = useRef(0);
  const getNarration = useServerFn(narrateText);
  const hostRef = useRef<HTMLDivElement>(null);
  const readerRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const flipRef = useRef<PageFlip | null>(null);
  const page = pages[index] ?? pages[0];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.speechSynthesis?.cancel();
      narrationRevision.current++;
      audioRef.current?.pause();
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, []);

  useEffect(() => {
    let stopped = false;
    const container = hostRef.current;
    if (!container) return;
    const mount = document.createElement('div');
    container.appendChild(mount);
    import('page-flip').then(({ PageFlip: Flip }) => {
      if (stopped) return;
      const book = new Flip(mount, {
        width: window.innerWidth, height: window.innerHeight, size: 'fixed',
        minWidth: 280, maxWidth: 5000, minHeight: 400, maxHeight: 5000,
        usePortrait: true, autoSize: false, showCover: false, drawShadow: true,
        maxShadowOpacity: 0.35, flippingTime: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 850,
        startPage: startIndex, mobileScrollSupport: false,
      });
      book.on('flip', event => setIndex(event.data));
      const paperPages = pages.map(page => {
        const paper = document.createElement('div'); paper.className = 'reader-paper-page';
        const image = document.createElement('img'); image.className = 'reader-paper-image'; image.src = page.image; image.alt = page.title;
        paper.appendChild(image); mount.appendChild(paper); return paper;
      });
      book.loadFromHTML(paperPages);
      flipRef.current = book;
    }).catch(() => { setMessage('Paper turns are unavailable. You can still use Previous and Next.'); });
    return () => { stopped = true; flipRef.current?.destroy(); flipRef.current = null; mount.remove(); };
  }, [pages, startIndex]);

  const narrate = async () => {
    if (!page) return;
    const revision = ++narrationRevision.current;
    audioRef.current?.pause();
    window.speechSynthesis?.cancel();
    setMessage('');
    const segments = page.storySegments.filter(segment => selectedLanguages.includes(segment.lang));
    setPlaying(true); setAudioLoading(true);
    try { for (const segment of segments) {
      if (narrationRevision.current !== revision) return;
      setAudioLoading(true);
      const result = await getNarration({ data: { text: segment.text.slice(0,1900), lang: segment.lang } });
      if (narrationRevision.current !== revision) return;
      setAudioLoading(false);
      if (result.audio) {
        const audio = new Audio(result.audio); audioRef.current = audio;
        await new Promise<void>((resolve,reject) => { audio.onended = () => resolve(); audio.onerror = () => reject(new Error('Narration could not be played.')); audio.onpause = () => resolve(); audio.play().catch(reject); });
      } else {
        if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') throw new Error('This language needs an installed device voice. Inworld currently provides Mandarin and English voices.');
        await new Promise<void>((resolve,reject) => {
          const speech = new SpeechSynthesisUtterance(segment.text);
          speech.lang = segment.lang === 'en-SG' ? 'en-GB' : segment.lang;
          speech.rate = 0.86;
          const voice = window.speechSynthesis.getVoices().find(v => v.lang.toLowerCase() === speech.lang.toLowerCase()) ?? window.speechSynthesis.getVoices().find(v => v.lang.split('-')[0] === speech.lang.split('-')[0]);
          if (voice) speech.voice = voice;
          if (!voice) { reject(new Error('This language needs an installed device voice. Inworld currently provides Mandarin and English voices.')); return; }
          speech.onend = () => resolve();
          speech.onerror = () => reject(new Error('Your device could not play this language.'));
          window.speechSynthesis.speak(speech);
        });
      }
    } } catch (cause) { if (narrationRevision.current === revision) setMessage(cause instanceof Error ? cause.message : 'Narration was unavailable.'); }
    finally { if (narrationRevision.current === revision) { setPlaying(false); setAudioLoading(false); } }
  };
  useEffect(() => { narrationRevision.current++; audioRef.current?.pause(); window.speechSynthesis?.cancel(); setPlaying(false); setAudioLoading(false); if (autoPlay) void narrate(); }, [index, autoPlay]);

  const go = (target: number) => {
    if (target < 0 || target >= pages.length) return;
    if (flipRef.current) { target === index + 1 ? flipRef.current.flipNext() : target === index - 1 ? flipRef.current.flipPrev() : flipRef.current.turnToPage(target); }
    else setIndex(target);
  };
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (showMap || voice || event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') go(index + 1);
      if (event.key === 'ArrowLeft') go(index - 1);
      if (event.key === 'Tab') {
        const items = Array.from(readerRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])') ?? []).filter(item => item.offsetParent !== null);
        const first = items[0]; const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [index, showMap, voice, onClose]);
  if (!page) return null;
  const segments = page.storySegments.filter(segment => selectedLanguages.includes(segment.lang) || (translation && segment.lang === 'en-SG'));
  return <section ref={readerRef} className="reader" role="dialog" aria-modal="true" aria-labelledby="reader-scene-title">
    <img src={page.image} className="reader-picture" alt={page.title} />
    <div ref={hostRef} className="page-flip-host" />
    <header className="reader-top"><div className="brand"><span className="brand-mark"><Sparkles size={21} /></span><div><div className="brand-name">哪吒全景图</div><div className="brand-caption">{acts[page.actNumber - 1]?.name}</div></div></div><Button ref={closeRef} variant="paper" onClick={onClose}><X />Close book</Button></header>
    <article className="story-overlay" aria-live="polite">
      <div className="story-kicker">ACT {page.actNumber} · SCENE {String(page.pageNumber).padStart(2,'0')} · {page.location}</div>
      <h2 id="reader-scene-title">{page.sceneTitleZh}</h2>
      {hints && <p className="phonetic">{selectedLanguages.includes('yue-HK') ? page.jyutping : page.phonetic}</p>}
      <p className="text-xs text-muted-foreground">{page.title}</p>
      <div className="story-segments">{segments.map(segment => <div className="story-segment" key={segment.lang}><span className="lang-pill" data-lang={segment.lang}>{languages.find(l => l.code === segment.lang)?.short}</span><div><p lang={segment.lang}>{segment.text}</p>{hints && 'phonetic' in segment && typeof segment.phonetic === 'string' && <p className="phonetic">{segment.phonetic}</p>}{translation && segment.lang !== 'en-SG' && 'englishGloss' in segment && typeof segment.englishGloss === 'string' && <p className="text-xs text-muted-foreground">{segment.englishGloss}</p>}</div></div>)}</div>
      <div className="reader-tools"><div className="tool-group"><Button variant="paper" onClick={() => { if (playing) { narrationRevision.current++; audioRef.current?.pause(); window.speechSynthesis?.cancel(); setPlaying(false); setAudioLoading(false); } else void narrate(); }}><span>{playing ? <Pause /> : <Volume2 />}</span>{audioLoading ? 'Preparing…' : playing ? 'Pause' : 'Listen'}</Button><Button variant="paper" size="icon" title="Replay narration" aria-label="Replay narration" onClick={() => void narrate()}><RotateCcw /></Button><Button variant="paper" onClick={() => { narrationRevision.current++; audioRef.current?.pause(); window.speechSynthesis?.cancel(); setPlaying(false); setVoice(true); }}><Mic />Ask Nezha</Button></div><div className="tool-group"><label><input type="checkbox" checked={hints} onChange={e => setHints(e.target.checked)} />Phonetics</label><label><input type="checkbox" checked={translation} onChange={e => setTranslation(e.target.checked)} />Translation</label><label><input type="checkbox" checked={autoPlay} onChange={e => setAutoPlay(e.target.checked)} />Auto-play</label></div></div>
      {message && <p className="reader-message" role="status">{message}</p>}
    </article>
    <nav className="reader-nav" aria-label="Story pages"><Button variant="paper" disabled={index === 0} onClick={() => go(index - 1)}><ArrowLeft />Previous</Button><div className="reader-progress"><span>{index + 1} / {pages.length}</span><Button variant="paper" size="icon" title="Journey map" aria-label="Open journey map" onClick={() => setShowMap(true)}><Map /></Button></div>{index === pages.length - 1 ? <Button variant="story" onClick={() => go(0)}><RotateCcw />Start over</Button> : <Button variant="story" onClick={() => go(index + 1)}>Next<ArrowRight /></Button>}</nav>
    {showMap && <JourneyMap current={page.pageNumber} onClose={() => setShowMap(false)} onSelect={number => { const target = pages.findIndex(p => p.pageNumber === number); if (target >= 0) { go(target); setShowMap(false); } else { setMessage('This scene is part of the Full 20-Scene Epic. Close this book to choose the full journey.'); setShowMap(false); } }} />}
    {voice && <VoiceConversation lang={selectedLanguages[0] ?? 'zh-CN'} sceneNumber={page.pageNumber} onClose={() => setVoice(false)} />}
  </section>;
}