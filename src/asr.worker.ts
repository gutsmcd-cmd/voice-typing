// Whisper base speech recognition off the main thread (transformers.js, WASM). fp32 encoder + 4-bit decoder:
// the old all-8-bit files produced garbage (e.g. 'スタート- スタート-'). Files come from this site's verified model store.
import { pipeline, env, type AutomaticSpeechRecognitionPipeline } from '@huggingface/transformers'

import { ensure as ensureFiles, transformersCache, MODELS_BASE } from './modelstore'
// Everything comes from this site: model files from the verified model store, the runtime from ./ort/.
env.allowRemoteModels = false
env.allowLocalModels = true
env.localModelPath = MODELS_BASE
env.useBrowserCache = false
env.useCustomCache = true
env.customCache = transformersCache() as never
;(env.backends.onnx as { wasm: { wasmPaths: string; numThreads: number } }).wasm.wasmPaths = new URL('../ort/', self.location.href).href
;(env.backends.onnx as { wasm: { wasmPaths: string; numThreads: number } }).wasm.numThreads = 1

export const MODEL = 'onnx-community/whisper-base'
let asr: AutomaticSpeechRecognitionPipeline | null = null

self.onmessage = async (e: MessageEvent) => {
  const m = e.data
  try {
    if (m.type === 'load') {
      if (!asr) {
        await ensureFiles((p) => self.postMessage({ type: 'progress', loaded: p.got, total: p.total }))
        const files = new Map<string, { loaded: number; total: number }>()
        asr = (await (pipeline as unknown as (t: string, m: string, o: unknown) => Promise<unknown>)('automatic-speech-recognition', MODEL, {
          device: 'wasm',
          dtype: { encoder_model: 'fp32', decoder_model_merged: 'q4' },
          progress_callback: (p: { status: string; file?: string; loaded?: number; total?: number }) => {
            if (p.status === 'progress' && p.file) {
              files.set(p.file, { loaded: p.loaded ?? 0, total: p.total ?? 0 })
              let l = 0, t = 0
              files.forEach((f) => { l += f.loaded; t += f.total })
              self.postMessage({ type: 'progress', loaded: l, total: t })
            }
          },
        })) as AutomaticSpeechRecognitionPipeline
      }
      self.postMessage({ type: 'ready' })
    } else if (m.type === 'run') {
      if (!asr) throw new Error('model not loaded')
      const opts: Record<string, unknown> = { task: 'transcribe', chunk_length_s: 30, stride_length_s: 5 }
      if (m.language) opts.language = m.language
      const out = (await asr(m.audio as Float32Array, opts as never)) as { text: string } | { text: string }[]
      const text = Array.isArray(out) ? out.map((o) => o.text).join(' ') : out.text
      self.postMessage({ type: 'done', id: m.id, text: text.trim() })
    }
  } catch (err) {
    self.postMessage({ type: 'error', id: m.id, message: String((err as Error)?.message ?? err) })
  }
}
