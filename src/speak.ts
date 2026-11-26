/** この端末で読み上げができるか */
export function canSpeak(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'
}

/**
 * 言葉を読み上げる（端末に入っている声を使う。素材は要らない）。
 * 前の読み上げは止める。読み上げができない端末では何もしない。
 */
export function speak(text: string, lang = 'en-US', rate = 0.9): void {
  if (!canSpeak() || !text) return
  const u = new SpeechSynthesisUtterance(text)
  u.lang = lang
  u.rate = rate
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(u)
}
