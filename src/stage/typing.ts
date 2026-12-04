/**
 * 台词打字机参数。
 *
 * - 速度存储沿用 performance.typingCharsPerSec（服务端校验范围 1–1000），
 *   取 1000 表示「即时显示」，无需改动共享契约或存储格式。
 * - 长回复不论多长，逐字阶段最多持续 MAX_TYPING_DURATION_MS。
 */
export const INSTANT_TYPING_CPS = 1000;

/** 设置面板滑块：10–120 为逐字速度，拉到 SLIDER_INSTANT_POS 表示即时 */
export const TYPING_SLIDER_MIN = 10;
export const TYPING_SLIDER_MAX_SPEED = 120;
export const TYPING_SLIDER_STEP = 5;
export const TYPING_SLIDER_INSTANT_POS = TYPING_SLIDER_MAX_SPEED + TYPING_SLIDER_STEP;

export const MAX_TYPING_DURATION_MS = 1500;

export function isInstantTyping(charsPerSec: number | undefined): boolean {
  return typeof charsPerSec === 'number' && charsPerSec >= INSTANT_TYPING_CPS;
}

export function typingSpeedToSlider(charsPerSec: number): number {
  if (isInstantTyping(charsPerSec)) return TYPING_SLIDER_INSTANT_POS;
  return Math.min(TYPING_SLIDER_MAX_SPEED, Math.max(TYPING_SLIDER_MIN, charsPerSec));
}

export function sliderToTypingSpeed(pos: number): number {
  return pos >= TYPING_SLIDER_INSTANT_POS ? INSTANT_TYPING_CPS : pos;
}

/**
 * 计算每一步的间隔和字数：短台词保持设定速度逐字打，
 * 长台词按比例加大每步字数，让总时长不超过 MAX_TYPING_DURATION_MS。
 */
export function typingStep(
  totalChars: number,
  charsPerSec: number,
  fastForward: boolean
): { stepMs: number; stepChars: number } {
  const baseStepMs = Math.max(8, Math.round(1000 / Math.max(1, charsPerSec)));
  const stepMs = fastForward ? 8 : baseStepMs;
  const minChars = fastForward ? 4 : 1;
  const maxSteps = Math.max(1, Math.floor(MAX_TYPING_DURATION_MS / stepMs));
  const stepChars = Math.max(minChars, Math.ceil(totalChars / maxSteps));
  return { stepMs, stepChars };
}
