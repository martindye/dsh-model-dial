/** Shared status shape published by the host half and consumed by the client dial. */

/**
 * 'starting' is set while the local model manager has the server down and is
 * cold-starting it (it reports the launch state over its /health endpoint);
 * the dial shows the wait explicitly instead of a bare "down".
 */
export type DialPhase = 'idle' | 'prefill' | 'decode' | 'down' | 'starting'

export interface ModelStatus {
  /** What the model is doing right now. */
  phase: DialPhase
  /** Epoch ms of the freshest /slots sample behind this status. */
  at: number
  /** llama-server task id of the current work, if any. */
  task: number | null
  /** Slot KV context size in tokens (prompt + generated so far). */
  contextTokens: number | null
  /** Prompt tokens processed so far (prefill phase). */
  prefilled: number | null
  /** Total prompt tokens of the current prefill, from the log when known. */
  prefillTotal: number | null
  /** Prefill completion 0..1, from the server's own progress line. */
  prefillPercent: number | null
  /** Prompt-processing speed, tokens per second, from the server's own line. */
  prefillTps: number | null
  /** Epoch ms of the newest progress line behind this status (null when none). */
  progressAt: number | null
  /** Generated tokens of the current task (decode phase). */
  decoded: number | null
  /** Rolling 3-second decode speed, tokens per second. */
  decodeTps: number | null
  /** The harness is compacting the prompt (summarising the old context). */
  compacting: boolean
  /**
   * Summary progress of a running compaction, 0..1: tokens generated over
   * the summarisation budget (the summarisation request's own max_tokens,
   * as the slot reports it). Null while the slot is idle or the server is
   * down — the dial falls back to its blind spin.
   */
  compactPercent: number | null
  /** The manager distinguishes visual checkpoints from the text summary. */
  auxiliaryStage?: 'image-description' | 'summary' | null
}
