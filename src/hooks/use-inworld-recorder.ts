import { useEffect, useRef, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { transcribeBrief } from '@/lib/story.functions';
import type { Language } from '@/lib/story';

export function useInworldRecorder(onText: (text: string) => void, lang: Language) {
  const [recording, setRecording] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const [error, setError] = useState('');
  const recorder = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const alive = useRef(true);
  const transcribe = useServerFn(transcribeBrief);
  useEffect(() => { alive.current = true; return () => { alive.current = false; if (recorder.current?.state === 'recording') recorder.current.stop(); stream.current?.getTracks().forEach(t => t.stop()); }; }, []);
  const start = async () => {
    setError('');
    try {
      if (!MediaRecorder.isTypeSupported('audio/webm')) throw new Error('Voice backup needs a browser that supports WebM microphone recording.');
      const microphone = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!alive.current) { microphone.getTracks().forEach(t => t.stop()); return; }
      stream.current = microphone;
      const recording = new MediaRecorder(microphone, { mimeType: 'audio/webm' });
      recorder.current = recording;
      const chunks: Blob[] = [];
      recording.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
      recording.onstop = async () => {
        microphone.getTracks().forEach(t => t.stop());
        if (!alive.current) return;
        setRecording(false); setTranscribing(true);
        try {
          const blob = new Blob(chunks, { type: 'audio/webm' });
          if (blob.size > 5_000_000) throw new Error('That recording is too long. Please try a shorter question.');
          const content = await new Promise<string>((resolve,reject) => { const reader = new FileReader(); reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result.split(',')[1] ?? '') : reject(new Error('Could not read recording')); reader.onerror = reject; reader.readAsDataURL(blob); });
          const result = await transcribe({ data: { audio: content, lang } });
          if (alive.current) { if (result.text) onText(result.text); else setError('I did not hear any words. Please try again.'); }
        } catch (cause) { if (alive.current) setError(cause instanceof Error ? cause.message : 'Transcription failed.'); }
        finally { if (alive.current) setTranscribing(false); }
      };
      recording.start(); setRecording(true);
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Microphone access was not available.'); stream.current?.getTracks().forEach(t => t.stop()); }
  };
  return { recording, transcribing, error, start, stop: () => { if (recorder.current?.state === 'recording') recorder.current.stop(); } };
}