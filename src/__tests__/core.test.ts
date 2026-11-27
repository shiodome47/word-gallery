import { chunkItems, filterItems, placeholderText, progress, shuffleItems, toggleLearned } from '../core'

const items = ['a', 'b', 'c', 'd', 'e'].map((id) => ({ id, word: id, meaning: id }))

describe('core', () => {
  it('覚えた印を付ける・外す（もとの一覧は書き換えない）', () => {
    const before = ['a']
    expect(toggleLearned(before, 'b')).toEqual(['a', 'b'])
    expect(toggleLearned(before, 'a')).toEqual([])
    expect(before).toEqual(['a'])
  })

  it('しぼり込む', () => {
    expect(filterItems(items, ['b'], 'all')).toHaveLength(5)
    expect(filterItems(items, ['b'], 'learned').map((x) => x.id)).toEqual(['b'])
    expect(filterItems(items, ['b'], 'todo').map((x) => x.id)).toEqual(['a', 'c', 'd', 'e'])
  })

  it('進み具合は、今あるカードだけで数える', () => {
    expect(progress(items, ['a', 'zzz'])).toEqual({ total: 5, learned: 1, todo: 4 })
  })

  it('まぜる: 同じ種なら同じ順・中身は変わらない', () => {
    const one = shuffleItems(items, 42)
    expect(shuffleItems(items, 42)).toEqual(one)
    expect([...one].sort((x, y) => x.id.localeCompare(y.id))).toEqual(items)
    expect(items.map((x) => x.id)).toEqual(['a', 'b', 'c', 'd', 'e'])
  })

  it('絵が無いときの字', () => {
    expect(placeholderText({ word: 'hoard' })).toBe('H')
    expect(placeholderText({ word: 'hoard', placeholder: '🐿️' })).toBe('🐿️')
    expect(placeholderText({ word: '' })).toBe('?')
  })
})


describe('chunkItems', () => {
  const list = ['a', 'b', 'c', 'd', 'e'].map((id) => ({ id, word: id, meaning: id }))
  it('決まった数ずつに分ける。最後は余り', () => {
    const sets = chunkItems(list, 2)
    expect(sets.map((s) => s.items.map((x) => x.id))).toEqual([['a', 'b'], ['c', 'd'], ['e']])
    expect(sets.map((s) => s.id)).toEqual(['1', '2', '3'])
  })
  it('後ろに足しても、前のセットは変わらない', () => {
    const more = [...list, { id: 'f', word: 'f', meaning: 'f' }]
    expect(chunkItems(more, 2).slice(0, 2)).toEqual(chunkItems(list, 2).slice(0, 2))
  })
})
