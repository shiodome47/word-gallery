/**
 * 計算だけ（画面なし）。関数は渡されたものを書き換えず、新しいものを返す。保存はアプリが行う。
 */
import type { WordFilter, WordItem, WordSet } from './types'

/** 覚えた印を付ける・外す。新しい一覧を返す */
export function toggleLearned(learned: readonly string[], id: string): string[] {
  return learned.includes(id) ? learned.filter((x) => x !== id) : [...learned, id]
}

/** しぼり込む */
export function filterItems<T extends WordItem>(items: readonly T[], learned: readonly string[], filter: WordFilter): T[] {
  if (filter === 'all') return [...items]
  const set = new Set(learned)
  return items.filter((item) => set.has(item.id) === (filter === 'learned'))
}

/** 進み具合（今あるカードだけで数える。消えたカードの印は数えない） */
export function progress(items: readonly WordItem[], learned: readonly string[]): { total: number; learned: number; todo: number } {
  const set = new Set(learned)
  const done = items.filter((item) => set.has(item.id)).length
  return { total: items.length, learned: done, todo: items.length - done }
}

/** 文字から数を作る（色や、まぜる順の種に使う） */
export function hashText(text: string): number {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/** まぜる。同じ `seed` なら同じ順になる（描き直しても順が変わらない） */
export function shuffleItems<T>(items: readonly T[], seed: number): T[] {
  const out = [...items]
  let a = seed >>> 0
  const random = () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** 絵が無いときの四角の色あい（0〜359）。言葉ごとに決まる */
export function placeholderHue(word: string): number {
  return hashText(word) % 360
}

/** 絵が無いときに出す字（`placeholder`、無ければ言葉の 1 文字目） */
export function placeholderText(item: Pick<WordItem, 'word' | 'placeholder'>): string {
  if (item.placeholder) return item.placeholder
  const first = Array.from(item.word.trim())[0]
  return first ? first.toUpperCase() : '?'
}

/**
 * カードを、決まった数ずつのセットに分ける（並び順のまま）。
 * `id` と `title` は 1 からの番号（'1'・'2'…）。カードを後ろに足しても、前のセットの中身は変わらない
 */
export function chunkItems<T extends WordItem>(items: readonly T[], size: number): WordSet<T>[] {
  const n = Math.max(1, Math.floor(size))
  const sets: WordSet<T>[] = []
  for (let i = 0; i < items.length; i += n) {
    const no = String(sets.length + 1)
    sets.push({ id: no, title: no, items: items.slice(i, i + n) })
  }
  return sets
}

/**
 * 例文の中の単語を ＿＿＿ にかくす（活用した形 -ed・-ing・-s などもまとめて）。
 * 例: blankWord('reconcile', "I'm glad we finally reconciled.") → "I'm glad we finally ＿＿＿."
 */
export function blankWord(word: string, sentence: string, blank = '＿＿＿'): string {
  const w = word.trim()
  if (!w) return sentence
  // 語の終わりの e・y は、活用で消えたり変わったりする（reconcile → reconciled、carry → carried）
  const stem = /[ey]$/i.test(w) && w.length > 3 ? w.slice(0, -1) : w
  const escaped = stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return sentence.replace(new RegExp(`\\b${escaped}[a-z]*`, 'gi'), blank)
}
