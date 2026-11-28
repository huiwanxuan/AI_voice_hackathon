import { z } from 'zod';

const base = 'https://api.inworld.ai';
export class InworldError extends Error {
  constructor(public status: number, message: string) { super(message); }
}
export async function inworldRequest(path: string, body?: unknown) {
  const key = process.env['INWORLD_API_KEY'];
  if (!key) throw new InworldError(503, 'Inworld is not configured. Add INWORLD_API_KEY in Project Settings → Secrets.');
  const started = Date.now();
  const response = await fetch(`${base}${path}`, {
    method: body === undefined ? 'GET' : 'POST',
    headers: { Authorization: `Basic ${key}`, 'Content-Type': 'application/json' },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  console.info(JSON.stringify({ service: 'inworld', endpoint: path.split('?')[0], status: response.status, durationMs: Date.now() - started }));
  if (!response.ok) {
    const text = await response.text();
    // Never log credentials, request text, or audio. Preserve the provider's error message only.
    let detail = 'The provider could not complete this request.';
    try {
      const error = z.object({ message: z.string().optional(), error: z.object({ message: z.string().optional() }).optional() }).parse(JSON.parse(text));
      detail = error.message ?? error.error?.message ?? detail;
    } catch { /* An unstructured response may echo request data; do not return it. */ }
    throw new InworldError(response.status, `Inworld [${response.status}]: ${detail}`);
  }
  return response.json() as Promise<unknown>;
}
const modelSchema = z.object({ models: z.array(z.object({ id: z.string(), endpoints: z.array(z.string()).optional(), isSupported: z.boolean().optional() })) });
let imageCatalog: { until: number; model: string } | undefined;
export async function resolveImageModel() {
  if (imageCatalog && imageCatalog.until > Date.now()) return imageCatalog.model;
  const catalog = modelSchema.parse(await inworldRequest('/llm/v1alpha/models?output_modalities=image&endpoints=/v1/images/generations'));
  const chosen = catalog.models.find(m => m.id === 'bytedance/seedream-5.5' && m.isSupported !== false) ?? catalog.models.find(m => m.id === 'bytedance/seedream-5.0-pro' && m.isSupported !== false);
  if (!chosen) throw new InworldError(503, 'Seedream 5.5 and 5.0 Pro are unavailable on this Inworld account.');
  imageCatalog = { until: Date.now() + 600_000, model: chosen.id };
  return chosen.id;
}