# 哪吒全景图

React 19 / TanStack Start watercolor storybook: four-page highlights or twenty canonical scenes, Mandarin, English, Cantonese and Malay, realistic StPageFlip paper turns, journey map, phonetics, narration and Ask Nezha.

**Live:** https://nezha-storyway.lovable.app

## Development

```sh
bun install
bun run dev
bun run test -- --maxWorkers=2
```

Private credentials belong in Lovable Project Settings → Secrets, or your local shell environment. Never commit a secret-bearing environment file. The generated `.env` contains public Cloud configuration only.

## Services

- Stories and typed questions: Inworld `inworld/models/gemma-4-31b-it`.
- Model discovery uses `/llm/v1alpha/models`; `/v1/models` is not served.
- Illustrations discover `bytedance/seedream-5.5`, falling back to `bytedance/seedream-5.0-pro`, 2048×1152. This account requires a payment method for images. Written stories are retained for reading with the original panorama artwork. Disable **Paint new illustrations** for text-only creation.
- Narration: Inworld `inworld-tts-2`, Xiaoyin (Mandarin), Luna (English). This voice catalog has no Cantonese or Malay voices; those require an installed device voice.
- GPT Live: managed Lovable key, `openai/gpt-live-1.1`, delegated `openai/gpt-6.1-sol`. Built using the **ai-apps-live-voice** skill’s persistent relay, heartbeat, revisions, interruptions and final-usage drain. Sandbox ICE setup timed out; audible conversation and published cleanup remain unverified.
- Inworld backup: explicit microphone recording → STT → answer → TTS. Live startup failures select backup without automatically creating another paid session. Recordings are held in memory only. Typed questions require no microphone.

All AI calls are server-side and input-validated. Logs contain endpoint, status and duration, not briefs, audio or keys. Public AI functions can incur charges on the builder’s accounts; restrict published site visibility when appropriate. No automatic inference retries or new sessions after uncertain outcomes.

## Reader and structure

Papermorph is a content-authoring skill, not a runtime folding library. MIT-licensed StPageFlip supplies real page physics and is dynamically loaded after hydration. The panorama supplies scene illustrations; welcome art is newly generated. Generated books are held in memory for the current session, not saved to a library.

- `src/lib/story.ts`: canonical story and asset pointers
- `story.functions.ts`, `inworld.server.ts`: validated AI service boundary
- `live-relay.server.ts`, `use-live-voice.ts`: GPT Live transport and cleanup
- `story-reader.tsx`: full-screen book
- `voice-conversation.tsx`: live and backup dialogue

## Hosting

Use Lovable **Publish**. The app has a Worker-compatible server and `/api/live` WebSocket adapter; local preview uses `live-vite-plugin.ts`. Direct Cloudflare deployment and Wrangler configuration are unsupported for this Lovable project and intentionally omitted. Live app: https://nezha-storyway.lovable.app

## Verified

Six tests pass: canonical sequence, four acts, highlights, four languages, gentle sacrifice and root routing. Browser checks pass: desktop/mobile, all quick pages, restart, map selection. Real Inworld story generation, Mandarin TTS and typed Ask Nezha return successfully. Illustration generation returns a clear provider billing error and preserves the written story.
