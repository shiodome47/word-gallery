/**
 * 部品に出る文言。既定は日本語（JA_LABELS）。
 * `labels={...}` で、変えたいものだけ渡せば差し替えられる。英語は EN_LABELS。
 */
export interface WordGalleryLabels {
  /** かくすものを選ぶところの名前（読み上げ用） */
  hideName: string
  hideNone: string
  hideMeaning: string
  hideWord: string
  /** しぼり込みの名前（読み上げ用） */
  filterName: string
  filterAll: string
  filterTodo: string
  filterLearned: string
  /** まぜるボタン */
  shuffle: string
  /** まぜたあと、もとの順に戻すボタン */
  unshuffle: string
  /** かくしてあるところ（押すと出る） */
  reveal: string
  /** 絵のボタン（くわしい画面を開く）。読み上げ用 */
  openDetail: string
  /** 読み上げのボタン。読み上げ用 */
  speak: string
  /** 例文の読み上げのボタン。読み上げ用 */
  speakExample: string
  /** 覚えた印のボタン（付いていないとき） */
  markLearned: string
  /** 覚えた印のボタン（付いているとき） */
  unmarkLearned: string
  /** 覚えた印が付いていることの表示 */
  learned: string
  /** 進み具合（覚えた数・全部の数） */
  progress: (learned: number, total: number) => string
  /** 出すカードが無いとき */
  empty: string
  /** くわしい画面 */
  detailName: string
  prev: string
  next: string
  close: string
  /** くわしい画面の、何枚目か */
  position: (index: number, total: number) => string
  /** セットを選ぶところの名前（読み上げ用） */
  setsName: string
  /** 全部のセットをまとめて出すボタン */
  setsAll: string
  /** セットのボタンの読み上げ（名前・覚えた数・全部の数） */
  setProgress: (title: string, learned: number, total: number) => string
}

/** 日本語（既定） */
export const JA_LABELS: WordGalleryLabels = {
  hideName: 'かくすもの',
  hideNone: '両方出す',
  hideMeaning: '意味をかくす',
  hideWord: '単語をかくす',
  filterName: 'しぼり込み',
  filterAll: 'すべて',
  filterTodo: 'まだ',
  filterLearned: '覚えた',
  shuffle: 'まぜる',
  unshuffle: 'もとの順',
  reveal: 'タップで見る',
  openDetail: 'くわしく見る',
  speak: '読み上げる',
  speakExample: '例文を読み上げる',
  markLearned: '覚えた印を付ける',
  unmarkLearned: '覚えた印を外す',
  learned: '覚えた',
  progress: (learned, total) => `覚えた ${learned} / ${total}`,
  empty: 'ここに出すカードはありません。',
  detailName: 'カードをくわしく見る',
  prev: '前へ',
  next: '次へ',
  close: '閉じる',
  position: (index, total) => `${index} / ${total}`,
  setsName: 'セット',
  setsAll: 'すべて',
  setProgress: (title, learned, total) => `セット ${title}（覚えた ${learned} / ${total}）`,
}

/** 英語（使うときは `labels={EN_LABELS}`） */
export const EN_LABELS: WordGalleryLabels = {
  hideName: 'Hide',
  hideNone: 'Show both',
  hideMeaning: 'Hide meaning',
  hideWord: 'Hide word',
  filterName: 'Filter',
  filterAll: 'All',
  filterTodo: 'To learn',
  filterLearned: 'Learned',
  shuffle: 'Shuffle',
  unshuffle: 'Original order',
  reveal: 'Tap to show',
  openDetail: 'Open details',
  speak: 'Read aloud',
  speakExample: 'Read the example aloud',
  markLearned: 'Mark as learned',
  unmarkLearned: 'Remove learned mark',
  learned: 'Learned',
  progress: (learned, total) => `Learned ${learned} / ${total}`,
  empty: 'No cards to show here.',
  detailName: 'Card details',
  prev: 'Previous',
  next: 'Next',
  close: 'Close',
  position: (index, total) => `${index} / ${total}`,
  setsName: 'Sets',
  setsAll: 'All',
  setProgress: (title, learned, total) => `Set ${title} (learned ${learned} / ${total})`,
}

/** 渡された文言を、日本語の既定に重ねる */
export function withLabels(labels?: Partial<WordGalleryLabels>): WordGalleryLabels {
  return labels ? { ...JA_LABELS, ...labels } : JA_LABELS
}
