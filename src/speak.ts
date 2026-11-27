/** 声を選ぶのに使うところだけ（ブラウザの SpeechSynthesisVoice と同じ形） */
export interface VoiceLike {
  name: string
  lang: string
  localService?: boolean
  default?: boolean
}

/**
 * 効果音のような声・古い機械の声（Apple の端末に入っている）。
 * 言語だけを指定して読ませると、端末によってはこれらが選ばれて、ふざけた声になる。
 */
const NOVELTY =
  /^(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|pipe organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|princess|bruce|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i

/** 聞きやすいと分かっている声（名前の一部）。前にあるものほど優先する */
const PREFERRED = [
  /natural|neural|premium|enhanced|拡張|プレミアム/i,
  /^samantha\b/i,
  /^(ava|allison|susan|zoe|evan|nathan|tom|joelle|noelle)\b/i,
  /google us english/i,
  /^(alex|karen|daniel|moira|tessa|serena)\b/i,
  /microsoft (aria|jenny|guy|zira|david|mark)/i,
  /google/i,
]

const norm = (lang: string) => lang.replace('_', '-').toLowerCase()

/**
 * 読み上げに使う声を選ぶ。
 * その言語の声の中から、効果音のような声を外し、聞きやすいと分かっている声を優先する。
 * 合う声が無ければ `undefined`（そのときは、言語だけを指定して端末にまかせる）。
 */
export function pickVoice<T extends VoiceLike>(voices: readonly T[], lang = 'en-US'): T | undefined {
  const want = norm(lang)
  const base = want.split('-')[0]
  let best: T | undefined
  let bestScore = -1
  for (const v of voices) {
    const l = norm(v.lang)
    if (l !== want && l.split('-')[0] !== base) continue
    if (NOVELTY.test(v.name.trim())) continue
    let score = l === want ? 100 : 0
    const rank = PREFERRED.findIndex((re) => re.test(v.name))
    if (rank >= 0) score += 50 - rank * 5
    // 「Natural」などは、ほかの名前と一緒に付く（例: Samantha (Enhanced)）ので、重ねて足す
    if (rank !== 0 && PREFERRED[0].test(v.name)) score += 20
    if (v.default) score += 2
    if (v.localService) score += 1
    if (score > bestScore) {
      best = v
      bestScore = score
    }
  }
  return best
}

/** この端末で読み上げができるか */
export function canSpeak(): boolean {
  const ok = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'
  // 声の一覧は、はじめて聞いたときには空のことがある。先に聞いておくと、押したときには届いている
  if (ok) window.speechSynthesis.getVoices()
  return ok
}

/**
 * 言葉を読み上げる（端末に入っている声を使う。素材は要らない）。
 * 声は `pickVoice` で選ぶ（ふざけた声を避ける）。前の読み上げは止める。読み上げができない端末では何もしない。
 */
export function speak(text: string, lang = 'en-US', rate = 0.9): void {
  if (!canSpeak() || !text) return
  const u = new SpeechSynthesisUtterance(text)
  u.lang = lang
  u.rate = rate
  const voice = pickVoice(window.speechSynthesis.getVoices(), lang)
  if (voice) u.voice = voice
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(u)
}
