/** 1 枚のカード（絵と言葉の組） */
export interface WordItem {
  /** カードを見分ける名前（覚えた印はこれで持つ。あとから変えない） */
  id: string
  /** 覚える言葉（英単語など） */
  word: string
  /** 意味（日本語など） */
  meaning: string
  /** 絵の URL。無いときは、色つきの四角に `placeholder` の字を出す */
  image?: string
  /** 絵の説明（読み上げ用）。無いときは、絵を飾りとして扱う */
  alt?: string
  /** 絵が無いときに大きく出す字（絵文字など）。無いときは言葉の 1 文字目 */
  placeholder?: string
  /** 例文 */
  example?: string
  /** 例文の意味 */
  exampleMeaning?: string
  /** 小さく出すひとこと（品詞・発音など） */
  note?: string
}

/** かくすもの。'none' = どちらも出す・'meaning' = 意味をかくす・'word' = 言葉をかくす */
export type HideMode = 'none' | 'meaning' | 'word'

/** しぼり込み。'all' = すべて・'todo' = まだ覚えていない・'learned' = 覚えた */
export type WordFilter = 'all' | 'todo' | 'learned'

/** 明るい表示・暗い表示。'system' は端末の設定に合わせる */
export type WordGalleryTheme = 'light' | 'dark' | 'system'

/** 読み上げるもの。'word' = 言葉・'example' = 例文 */
export type SpeakTarget = 'word' | 'example'

/** カードのまとまり（セット） */
export interface WordSet<T extends WordItem = WordItem> {
  /** セットを見分ける名前（選んでいるセットを覚えるのに使う） */
  id: string
  /** 表示する名前（例: '1'・'動物の動き'） */
  title: string
  items: T[]
}
