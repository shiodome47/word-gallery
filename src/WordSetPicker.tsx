import { useEffect, useRef } from 'react'
import { progress } from './core'
import { CheckIcon } from './icons'
import { withLabels, type WordGalleryLabels } from './labels'
import type { WordGalleryTheme, WordItem, WordSet } from './types'

export interface WordSetPickerProps<T extends WordItem = WordItem> {
  /** セットの一覧（`chunkItems` で作るか、自分で組む） */
  sets: readonly WordSet<T>[]
  /** 選んでいるセットの id。`null` は「すべて」 */
  value: string | null
  /** 選んだとき（`null` は「すべて」）。覚えておくのはアプリ */
  onChange: (id: string | null) => void
  /** 覚えた印の付いたカードの id（セットごとの進み具合を出す） */
  learned?: readonly string[]
  /** 「すべて」のボタンを出すか（ふつうは出す） */
  showAll?: boolean
  labels?: Partial<WordGalleryLabels>
  theme?: WordGalleryTheme
  className?: string
}

/**
 * セットを選ぶ帯（横にすべらせる）。ボタンごとに、覚えた数の帯が下に出る。全部覚えたセットには印。
 * 選んだセットの `items` を `<WordGallery>` に渡して使う。
 */
export function WordSetPicker<T extends WordItem = WordItem>({ sets, value, onChange, learned = [], showAll = true, labels, theme = 'system', className }: WordSetPickerProps<T>) {
  const L = withLabels(labels)
  const current = useRef<HTMLButtonElement>(null)
  // 選んでいるセットが、帯の外にかくれていたら、見えるところまですべらせる
  useEffect(() => {
    current.current?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' })
  }, [value])

  return (
    <div
      className={['word-gallery', 'word-gallery--sets', className].filter(Boolean).join(' ')}
      data-theme={theme === 'system' ? undefined : theme}
      role="group"
      aria-label={L.setsName}
    >
      {showAll && (
        <button type="button" className="word-gallery__set" aria-pressed={value === null} ref={value === null ? current : undefined} onClick={() => onChange(null)}>
          <span className="word-gallery__set-title">{L.setsAll}</span>
        </button>
      )}
      {sets.map((set) => {
        const p = progress(set.items, learned)
        const done = p.total > 0 && p.learned === p.total
        return (
          <button
            key={set.id}
            type="button"
            className="word-gallery__set"
            aria-pressed={value === set.id}
            aria-label={L.setProgress(set.title, p.learned, p.total)}
            data-done={done || undefined}
            ref={value === set.id ? current : undefined}
            onClick={() => onChange(set.id)}
          >
            <span className="word-gallery__set-title">
              {set.title}
              {done && <CheckIcon />}
            </span>
            <span className="word-gallery__set-bar" aria-hidden="true">
              <span style={{ width: `${p.total ? (p.learned / p.total) * 100 : 0}%` }} />
            </span>
          </button>
        )
      })}
    </div>
  )
}
