import { fireEvent, render, screen, within } from '@testing-library/react'
import { WordGallery } from '../WordGallery'

const items = [
  { id: 'erupt', word: 'erupt', meaning: '噴火する', example: 'The volcano erupted.', exampleMeaning: '火山が噴火した。' },
  { id: 'wither', word: 'wither', meaning: 'しおれる' },
  { id: 'swarm', word: 'swarm', meaning: '群がる', image: 'https://example.com/swarm.webp', alt: 'ハチの群れ' },
]

describe('<WordGallery>', () => {
  it('言葉と意味を並べる。絵があれば img、無ければ字', () => {
    render(<WordGallery items={items} />)
    expect(screen.getByText('erupt')).toBeInTheDocument()
    expect(screen.getByText('噴火する')).toBeInTheDocument()
    expect(screen.getByAltText('ハチの群れ')).toHaveAttribute('src', 'https://example.com/swarm.webp')
    expect(screen.getByText('E')).toBeInTheDocument()
  })

  it('意味をかくすと、押したカードだけ出る', () => {
    render(<WordGallery items={items} defaultHide="meaning" />)
    expect(screen.queryByText('噴火する')).toBeNull()
    fireEvent.click(screen.getAllByRole('button', { name: 'タップで見る' })[0])
    expect(screen.getByText('噴火する')).toBeInTheDocument()
    expect(screen.queryByText('しおれる')).toBeNull()
  })

  it('道具の行でかくし方を変えると、出したものもまたかくれる', () => {
    render(<WordGallery items={items} />)
    fireEvent.click(screen.getByRole('button', { name: '単語をかくす' }))
    expect(screen.queryByText('erupt')).toBeNull()
    expect(screen.getByText('噴火する')).toBeInTheDocument()
  })

  it('覚えた印: 新しい一覧を知らせる。渡さなければボタンを出さない', () => {
    const onChange = vi.fn()
    const { unmount } = render(<WordGallery items={items} learned={['wither']} onLearnedChange={onChange} />)
    fireEvent.click(screen.getAllByRole('button', { name: '覚えた印を付ける' })[0])
    expect(onChange).toHaveBeenCalledWith(['wither', 'erupt'])
    fireEvent.click(screen.getByRole('button', { name: '覚えた印を外す' }))
    expect(onChange).toHaveBeenLastCalledWith([])
    unmount()
    render(<WordGallery items={items} />)
    expect(screen.queryByRole('button', { name: '覚えた印を付ける' })).toBeNull()
  })

  it('しぼり込み: 覚えたものだけ・無ければ知らせる', () => {
    render(<WordGallery items={items} learned={['wither']} onLearnedChange={() => {}} />)
    fireEvent.click(screen.getByRole('button', { name: '覚えた 1' }))
    expect(screen.getByText('wither')).toBeInTheDocument()
    expect(screen.queryByText('erupt')).toBeNull()
  })

  it('絵を押すと、くわしい画面。例文・次へ・Esc で閉じる', () => {
    render(<WordGallery items={items} />)
    fireEvent.click(screen.getAllByRole('button', { name: 'くわしく見る' })[0])
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByText('The volcano erupted.')).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: '前へ' })).toBeDisabled()
    fireEvent.click(within(dialog).getByRole('button', { name: '次へ' }))
    expect(within(screen.getByRole('dialog')).getByText('wither')).toBeInTheDocument()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('かくしている間は、くわしい画面でも例文を出さない', () => {
    render(<WordGallery items={items} defaultHide="meaning" />)
    fireEvent.click(screen.getAllByRole('button', { name: 'くわしく見る' })[0])
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).queryByText('The volcano erupted.')).toBeNull()
    fireEvent.click(within(dialog).getByRole('button', { name: 'タップで見る' }))
    expect(within(dialog).getByText('The volcano erupted.')).toBeInTheDocument()
  })

  it('読み上げ: onSpeak を渡すと、そのカードで呼ぶ', () => {
    const onSpeak = vi.fn()
    render(<WordGallery items={items} onSpeak={onSpeak} />)
    fireEvent.click(screen.getAllByRole('button', { name: '読み上げる' })[1])
    expect(onSpeak).toHaveBeenCalledWith(items[1], 'word')
  })

  it('くわしい画面で、例文も読み上げられる', () => {
    const onSpeak = vi.fn()
    render(<WordGallery items={items} onSpeak={onSpeak} />)
    fireEvent.click(screen.getAllByRole('button', { name: 'くわしく見る' })[0])
    fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: '例文を読み上げる' }))
    expect(onSpeak).toHaveBeenCalledWith(items[0], 'example')
  })

  it('showExampleOnCard: そのカードだけ、一覧に例文を出す。単語をかくすと、例文の中もかくれる', () => {
    render(<WordGallery items={items} showExampleOnCard={(item) => item.id === 'erupt'} />)
    expect(screen.getByText('The volcano erupted.')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '単語をかくす' }))
    expect(screen.queryByText('The volcano erupted.')).toBeNull()
    expect(screen.getByText('The volcano ＿＿＿.')).toBeInTheDocument()
  })
})
