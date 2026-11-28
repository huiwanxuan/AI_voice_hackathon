import { useEffect, useRef, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { Mic, MicOff, PhoneOff, Play, Send, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLiveVoice, type LiveEvent } from '@/hooks/use-live-voice';
import { useInworldRecorder } from '@/hooks/use-inworld-recorder';
import { askNezha, narrateText } from '@/lib/story.functions';
import type { Language } from '@/lib/story';

export function VoiceConversation({ onClose, onBrief, sceneNumber, lang = 'zh-CN' }: { onClose: () => void; onBrief?: (text: string) => void; sceneNumber?: number; lang?: Language }) {
  const [backup, setBackup] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [answer, setAnswer] = useState('');
  const [question, setQuestion] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [seconds, setSeconds] = useState<number | null>(null);
  const [providerCreated, setProviderCreated] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const textRef = useRef('');
  const ask = useServerFn(askNezha);
  const narrate = useServerFn(narrateText);
  const onEvent = (event: LiveEvent) => {
    if (event.type === 'gateway.session.created') setProviderCreated(true);
    if (typeof event.usage?.seconds === 'number') setSeconds(event.usage.seconds);
    if (event.type === 'session.input_transcript.delta' && typeof event['delta'] === 'string') {
      textRef.current += event['delta']; setTranscript(textRef.current);
    }
    if (event.type === 'session.output_transcript.delta' && typeof event['delta'] === 'string') setAnswer(previous => previous + event['delta']);
    if (['app.error','gateway.error'].includes(event.type)) setBackup(true);
  };
  const call = useLiveVoice({ onEvent, url: `/api/live?lang=${lang}${sceneNumber ? `&scene=${sceneNumber}` : ''}` });
  const sendQuestion = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    setTranscript(trimmed); setQuestion(trimmed);
    if (!sceneNumber) { onBrief?.(trimmed.slice(0,500)); return; }
    setBusy(true); setError('');
    try {
      const result = await ask({ data: { question: trimmed, sceneNumber, lang } });
      setAnswer(result.text);
      const speech = await narrate({ data: { text: result.text.slice(0,1900), lang } });
      if (speech.audio) {
        audio.current?.pause(); const player = new Audio(speech.audio); audio.current = player; await player.play();
      } else if ('speechSynthesis' in window) { const utterance = new SpeechSynthesisUtterance(result.text); utterance.lang = lang; window.speechSynthesis.speak(utterance); }
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Nezha could not answer just now.'); }
    finally { setBusy(false); }
  };
  const recorder = useInworldRecorder(text => void sendQuestion(text), lang);
  useEffect(() => {
    const previousFocus = document.activeElement;
    closeRef.current?.focus();
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.stopPropagation(); call.stop(); onClose(); }
      if (event.key === 'Tab') {
        const items = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), audio[controls], [tabindex]:not([tabindex="-1"])') ?? []).filter(item => item.offsetParent !== null);
        const first = items[0]; const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('keydown',key);
      audio.current?.pause();
      window.speechSynthesis?.cancel();
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [onClose, call.stop]);
  const canStart = call.status === 'idle' || call.status === 'closed';
  return <div className="dialog-overlay"><section ref={dialogRef} className="voice-dialog" role="dialog" aria-modal="true" aria-labelledby="voice-title"><div className="section-heading"><div><h2 id="voice-title">A little chat with Nezha</h2><p>{sceneNumber ? `Your question · Scene ${sceneNumber}` : 'What adventure shall we dream up?'}</p></div><Button ref={closeRef} variant="ghost" size="icon" aria-label="Close voice conversation" onClick={() => { call.stop(); onClose(); }}><X /></Button></div>
    <div className="voice-engine"><span className="status-dot" />{backup ? 'Inworld Voice Backup' : call.status === 'connected' ? 'GPT Live Active' : 'GPT Live'}<span className="ml-auto text-xs text-muted-foreground">{backup ? 'Ready to record' : call.status}</span></div>
    <audio ref={call.audioRef} controls className="live-audio" />
    {transcript && <div className="voice-caption"><span>You</span><p>{transcript}</p></div>}
    {answer && <div className="voice-caption"><span>Nezha</span><p>{answer}</p></div>}
    {call.error && <div className="notice">{call.error} Inworld voice backup is available below.</div>}
    {(error || recorder.error) && <p role="alert" className="reader-message">{error || recorder.error}</p>}
    <div className="voice-actions">{!backup ? <><Button variant="story" disabled={!canStart} onClick={() => { textRef.current = ''; setTranscript(''); setAnswer(''); setProviderCreated(false); setSeconds(null); call.start(); }}><Mic />Start conversation</Button><Button variant="paper" disabled={canStart || call.status === 'stopping'} onClick={call.stop}><PhoneOff />End call</Button><Button variant="paper" size="icon" aria-label={call.muted ? 'Unmute microphone' : 'Mute microphone'} disabled={call.status !== 'connected'} onClick={() => call.setMuted(!call.muted)}>{call.muted ? <MicOff /> : <Mic />}</Button>{call.playbackBlocked && <Button variant="paper" onClick={call.resumePlayback}><Play />Play voice</Button>}</> : <Button variant="story" disabled={recorder.transcribing || busy || call.status === 'stopping'} onClick={() => recorder.recording ? recorder.stop() : void recorder.start()}><Mic />{recorder.recording ? 'Finish recording' : recorder.transcribing ? 'Listening to your words…' : 'Tap to record'}</Button>}</div>
    {transcript && !sceneNumber && <Button variant="paper" className="mt-4" onClick={() => { onBrief?.(transcript.slice(0,500)); call.stop(); onClose(); }}>Use this story idea<Send /></Button>}
    <form className="voice-question" onSubmit={event => { event.preventDefault(); void sendQuestion(question); }}><input aria-label="Ask Nezha a question" placeholder={sceneNumber ? 'Or type a question for Nezha…' : 'Or type your story idea…'} maxLength={500} value={question} onChange={e => setQuestion(e.target.value)} /><Button type="submit" variant="paper" size="icon" aria-label="Send question" disabled={!question.trim() || busy}><Send /></Button></form>
    <div className="voice-bottom"><Button variant="link" onClick={() => { call.stop(); setBackup(!backup); }}>{backup ? 'Choose GPT Live' : 'Choose Inworld backup'}</Button>{providerCreated && <span>{Math.max(15,seconds ?? 0)} voice seconds{call.finalized === false ? ' · final usage unconfirmed' : ''}</span>}</div>
  </section></div>;
}