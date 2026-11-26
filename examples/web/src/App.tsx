import { useEffect, useState } from 'react'
import { progress, WordGallery } from '@shiodome47/word-gallery'
import { WORDS } from './words'

const KEY = 'word-gallery-demo:learned'

function load(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []
  } catch {
    return []
  }
}

export function App() {
  // 覚えた印は、アプリが持って、アプリが保存する（ここではこの端末のブラウザの中）
  const [learned, setLearned] = useState<string[]>(load)
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(learned))
    } catch {
      // 保存できない場所（プレビューなど）でも、画面は動かす
    }
  }, [learned])

  const p = progress(WORDS, learned)

  return (
    <main className="demo">
      <header className="demo__head">
        <h1>絵で覚える英単語</h1>
        <p>
          見本の {p.total} 語（英検 1 級くらいの動詞）。はじめの 6 語は絵つき、残りは<strong>仮の絵</strong>（絵文字）です。絵を押すと、例文が見られます。
        </p>
        <div className="demo__bar" role="img" aria-label={`覚えた ${p.learned} / ${p.total}`}>
          <span style={{ width: `${(p.learned / p.total) * 100}%` }} />
        </div>
        <p className="demo__count">
          覚えた {p.learned} / {p.total}
        </p>
      </header>
      <WordGallery items={WORDS} learned={learned} onLearnedChange={setLearned} />
    </main>
  )
}
