import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { blankWord, filterItems, placeholderHue, placeholderText, progress, shuffleItems, toggleLearned } from './core'
import { CheckIcon, CloseIcon, NextIcon, PrevIcon, ShuffleIcon, SpeakerIcon } from './icons'
import { withLabels, type WordGalleryLabels } from './labels'
import { canSpeak, speak } from './speak'
import type { HideMode, SpeakTarget, WordFilter, WordGalleryTheme, WordItem } from './types'

export interface WordGalleryProps<T extends WordItem = WordItem> {
  /** 並べるカード */
  items: readonly T[]
  /** 覚えた印の付いたカードの id。保存はアプリ */
  learned?: readonly string[]
  /** 覚えた印が変わったとき（新しい一覧）。渡さなければ、印のボタンを出さない */
  onLearnedChange?: (learned: string[]) => void
  /** はじめのかくし方（ふつうは 'none' = 両方出す） */
  defaultHide?: HideMode
  /** はじめのしぼり込み（ふつうは 'all'） */
  defaultFilter?: WordFilter
  /** 上の道具の行（かくす・しぼり込み・まぜる）を出すか（ふつうは出す） */
  toolbar?: boolean
  /** 読み上げの言語（ふつうは 'en-US'）。`false` で読み上げのボタンを出さない */
  lang?: string | false
  /**
   * 読み上げを自分で行うとき（録音した声を鳴らすなど）。渡さなければ端末の声。
   * `what` は、言葉（'word'）か、例文（'example'）か
   */
  onSpeak?: (item: T, what: SpeakTarget) => void
  /**
   * 一覧のカードにも、例文（英語）を出すか。`true` で全部、関数ならそのカードだけ（会話の場面のカードなど）。
   * 「単語をかくす」のときは、例文の中の単語も ＿＿＿ にかくす（タップで見る）
   */
  showExampleOnCard?: boolean | ((item: T) => boolean)
  /** 1 列の最小の幅（ふつうは '10rem'。スマホで 2 列、広い画面で 3 列以上になる） */
  minColumnWidth?: string
  /** くわしい画面の下に、アプリのものを足す（メモ・関連語など） */
  renderDetailExtra?: (item: T) => ReactNode
  /** 文言の差し替え（変えたいものだけ） */
  labels?: Partial<WordGalleryLabels>
  /** 明るい表示・暗い表示（ふつうは 'system'） */
  theme?: WordGalleryTheme
  /** いちばん外の要素に足すクラス */
  className?: string
}

/** 絵（無いときは色つきの四角と字） */
function Picture({ item }: { item: WordItem }) {
  const [broken, setBroken] = useState(false)
  useEffect(() => setBroken(false), [item.image])
  if (item.image && !broken) {
    return (
      <img
        className="word-gallery__img"
        src={item.image}
        alt={item.alt ?? ''}
        loading="lazy"
        decoding="async"
        draggable={false}
        onError={() => setBroken(true)}
      />
    )
  }
  return (
    <span
      className="word-gallery__placeholder"
      style={{ '--wg-hue': placeholderHue(item.word) } as CSSProperties}
      role={item.alt ? 'img' : undefined}
      aria-label={item.alt}
      aria-hidden={item.alt ? undefined : true}
    >
      <span>{placeholderText(item)}</span>
    </span>
  )
}

/**
 * 絵と言葉のカードを並べるギャラリー。
 * 意味（または言葉）をかくして、タップで見る。絵を押すと、くわしい画面（大きな絵・例文・前へ／次へ）。
 */
export function WordGallery<T extends WordItem = WordItem>({
  items,
  learned = [],
  onLearnedChange,
  defaultHide = 'none',
  defaultFilter = 'all',
  toolbar = true,
  lang = 'en-US',
  onSpeak,
  minColumnWidth,
  showExampleOnCard = false,
  renderDetailExtra,
  labels,
  theme = 'system',
  className,
}: WordGalleryProps<T>) {
  const L = withLabels(labels)
  const [hide, setHide] = useState<HideMode>(defaultHide)
  const [filter, setFilter] = useState<WordFilter>(defaultFilter)
  const [seed, setSeed] = useState<number | null>(null)
  const [revealed, setRevealed] = useState<ReadonlySet<string>>(new Set())
  const [openId, setOpenId] = useState<string | null>(null)

  const learnedSet = useMemo(() => new Set(learned), [learned])
  const counts = progress(items, learned)
  const shown = useMemo(() => {
    const list = filterItems(items, learned, filter)
    return seed === null ? list : shuffleItems(list, seed)
    // しぼり込みが 'all' 以外のとき、印を付けたカードはすぐ一覧から外れる
  }, [items, learned, filter, seed])

  const canRead = lang !== false && (onSpeak !== undefined || canSpeak())
  const read = (item: T, what: SpeakTarget = 'word') => {
    if (onSpeak) return onSpeak(item, what)
    const text = what === 'example' ? item.example : item.word
    if (text) speak(text, lang === false ? undefined : lang)
  }
  const reveal = (id: string) => setRevealed((prev) => new Set(prev).add(id))
  const changeHide = (mode: HideMode) => {
    setHide(mode)
    setRevealed(new Set())
  }
  const toggle = onLearnedChange ? (id: string) => onLearnedChange(toggleLearned(learned, id)) : undefined

  const dataTheme = theme === 'system' ? undefined : theme
  const rootClass = ['word-gallery', className].filter(Boolean).join(' ')
  const style = minColumnWidth ? ({ '--wg-column': minColumnWidth } as CSSProperties) : undefined

  /** 言葉・意味の 1 行。かくしてあるときは、押すと出るボタン */
  const line = (item: T, kind: 'word' | 'meaning', extraClass = '') => {
    const hidden = hide === kind && !revealed.has(item.id)
    const cls = `word-gallery__${kind} ${extraClass}`.trim()
    if (hidden) {
      return (
        <button type="button" className={`${cls} word-gallery__cover`} onClick={() => reveal(item.id)}>
          {L.reveal}
        </button>
      )
    }
    return (
      <span className={cls} lang={kind === 'word' && lang ? lang : undefined}>
        {item[kind]}
      </span>
    )
  }

  const segment = <V extends string>(name: string, value: V, set: (v: V) => void, options: [V, string][]) => (
    <div className="word-gallery__segment" role="group" aria-label={name}>
      {options.map(([v, text]) => (
        <button key={v} type="button" aria-pressed={value === v} onClick={() => set(v)}>
          {text}
        </button>
      ))}
    </div>
  )

  const openIndex = openId === null ? -1 : shown.findIndex((item) => item.id === openId)

  return (
    <div className={rootClass} data-theme={dataTheme} style={style}>
      {toolbar && (
        <div className="word-gallery__toolbar">
          {segment(L.hideName, hide, changeHide, [
            ['none', L.hideNone],
            ['meaning', L.hideMeaning],
            ['word', L.hideWord],
          ])}
          {onLearnedChange &&
            segment(L.filterName, filter, setFilter, [
              ['all', `${L.filterAll} ${counts.total}`],
              ['todo', `${L.filterTodo} ${counts.todo}`],
              ['learned', `${L.filterLearned} ${counts.learned}`],
            ])}
          <button
            type="button"
            className="word-gallery__tool"
            onClick={() => {
              setSeed(seed === null ? Date.now() : null)
              setRevealed(new Set())
            }}
          >
            <ShuffleIcon />
            {seed === null ? L.shuffle : L.unshuffle}
          </button>
        </div>
      )}

      {shown.length === 0 ? (
        <p className="word-gallery__empty">{L.empty}</p>
      ) : (
        <ul className="word-gallery__grid">
          {shown.map((item) => {
            const done = learnedSet.has(item.id)
            return (
              <li key={item.id} className="word-gallery__card" data-learned={done || undefined}>
                <div className="word-gallery__frame">
                  <button type="button" className="word-gallery__picture" aria-label={L.openDetail} onClick={() => setOpenId(item.id)}>
                    <Picture item={item} />
                  </button>
                  {toggle && (
                    <button
                      type="button"
                      className="word-gallery__check"
                      aria-pressed={done}
                      aria-label={done ? L.unmarkLearned : L.markLearned}
                      title={done ? L.unmarkLearned : L.markLearned}
                      onClick={() => toggle(item.id)}
                    >
                      <CheckIcon />
                    </button>
                  )}
                </div>
                <div className="word-gallery__row">
                  {line(item, 'word')}
                  {canRead && (
                    <button type="button" className="word-gallery__speak" aria-label={L.speak} title={L.speak} onClick={() => read(item)}>
                      <SpeakerIcon />
                    </button>
                  )}
                </div>
                {line(item, 'meaning')}
                {item.example && (typeof showExampleOnCard === 'function' ? showExampleOnCard(item) : showExampleOnCard) && (
                  <p className="word-gallery__card-example" lang={lang || undefined}>
                    {hide === 'word' && !revealed.has(item.id) ? blankWord(item.word, item.example) : item.example}
                  </p>
                )}
              </li>
            )
          })}
        </ul>
      )}

      {openIndex >= 0 && (
        <Viewer
          item={shown[openIndex]}
          index={openIndex}
          total={shown.length}
          L={L}
          dataTheme={dataTheme}
          rootClass={rootClass}
          done={learnedSet.has(shown[openIndex].id)}
          onToggle={
            toggle &&
            ((id) => {
              // しぼり込み中は、印を変えたカードが一覧から外れる。となりのカードへ移る
              if (filter !== 'all') setOpenId((shown[openIndex + 1] ?? shown[openIndex - 1])?.id ?? null)
              toggle(id)
            })
          }
          onRead={canRead ? (what) => read(shown[openIndex], what) : undefined}
          onMove={(step) => {
            const next = shown[openIndex + step]
            if (next) setOpenId(next.id)
          }}
          onClose={() => setOpenId(null)}
          word={line(shown[openIndex], 'word', 'word-gallery__word--large')}
          meaning={line(shown[openIndex], 'meaning', 'word-gallery__meaning--large')}
          exampleHidden={hide !== 'none' && !revealed.has(shown[openIndex].id)}
          exampleLang={lang || undefined}
          extra={renderDetailExtra?.(shown[openIndex])}
        />
      )}
    </div>
  )
}

interface ViewerProps {
  item: WordItem
  index: number
  total: number
  L: WordGalleryLabels
  dataTheme: string | undefined
  rootClass: string
  done: boolean
  onToggle?: (id: string) => void
  onRead?: (what: SpeakTarget) => void
  onMove: (step: -1 | 1) => void
  onClose: () => void
  word: ReactNode
  meaning: ReactNode
  /** かくしている間は、例文も出さない（答えが見えてしまうため） */
  exampleHidden: boolean
  exampleLang: string | undefined
  extra: ReactNode
}

/** くわしい画面。ページのいちばん上（body）に出す */
function Viewer({ item, index, total, L, dataTheme, rootClass, done, onToggle, onRead, onMove, onClose, word, meaning, exampleHidden, exampleLang, extra }: ViewerProps) {
  const panel = useRef<HTMLDivElement>(null)
  const actions = useRef({ onMove, onClose })
  actions.current = { onMove, onClose }

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null
    panel.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') actions.current.onClose()
      else if (e.key === 'ArrowLeft') actions.current.onMove(-1)
      else if (e.key === 'ArrowRight') actions.current.onMove(1)
    }
    document.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      before?.focus?.()
    }
  }, [])

  // 指で横にはらうと、前へ／次へ
  const start = useRef<{ x: number; y: number } | null>(null)

  return createPortal(
    <div className={`${rootClass} word-gallery--viewer`} data-theme={dataTheme}>
      <div className="word-gallery__backdrop" onClick={onClose} />
      <div
        ref={panel}
        className="word-gallery__panel"
        role="dialog"
        aria-modal="true"
        aria-label={L.detailName}
        tabIndex={-1}
        onTouchStart={(e) => {
          const t = e.touches[0]
          start.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null
        }}
        onTouchEnd={(e) => {
          const s = start.current
          start.current = null
          if (!s) return
          const t = e.changedTouches[0]
          const dx = t.clientX - s.x
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(t.clientY - s.y) * 1.5) onMove(dx < 0 ? 1 : -1)
        }}
      >
        <div className="word-gallery__panel-head">
          <span className="word-gallery__position">{L.position(index + 1, total)}</span>
          <button type="button" className="word-gallery__icon-button" aria-label={L.close} title={L.close} onClick={onClose}>
            <CloseIcon />
          </button>
        </div>
        <div className="word-gallery__panel-picture">
          <Picture item={item} />
        </div>
        <div className="word-gallery__panel-body">
          <div className="word-gallery__row">
            {word}
            {onRead && (
              <button type="button" className="word-gallery__speak" aria-label={L.speak} title={L.speak} onClick={() => onRead('word')}>
                <SpeakerIcon />
              </button>
            )}
          </div>
          {item.note && !exampleHidden && <span className="word-gallery__note">{item.note}</span>}
          {meaning}
          {item.example && !exampleHidden && (
            <p className="word-gallery__example">
              <span className="word-gallery__example-row">
                <span lang={exampleLang}>{item.example}</span>
                {onRead && (
                  <button type="button" className="word-gallery__speak" aria-label={L.speakExample} title={L.speakExample} onClick={() => onRead('example')}>
                    <SpeakerIcon />
                  </button>
                )}
              </span>
              {item.exampleMeaning && <span className="word-gallery__example-meaning">{item.exampleMeaning}</span>}
            </p>
          )}
          {extra}
        </div>
        <div className="word-gallery__panel-foot">
          <button type="button" className="word-gallery__icon-button" aria-label={L.prev} title={L.prev} disabled={index === 0} onClick={() => onMove(-1)}>
            <PrevIcon />
          </button>
          {onToggle && (
            <button type="button" className="word-gallery__learn" aria-pressed={done} onClick={() => onToggle(item.id)}>
              <CheckIcon />
              {L.learned}
            </button>
          )}
          <button type="button" className="word-gallery__icon-button" aria-label={L.next} title={L.next} disabled={index === total - 1} onClick={() => onMove(1)}>
            <NextIcon />
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
