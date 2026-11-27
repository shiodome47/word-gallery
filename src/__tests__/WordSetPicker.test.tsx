import { fireEvent, render, screen } from '@testing-library/react'
import { chunkItems } from '../core'
import { WordSetPicker } from '../WordSetPicker'

const items = ['a', 'b', 'c', 'd', 'e'].map((id) => ({ id, word: id, meaning: id }))
const sets = chunkItems(items, 2)

describe('<WordSetPicker>', () => {
  it('セットと「すべて」を出し、選ぶと知らせる', () => {
    const onChange = vi.fn()
    render(<WordSetPicker sets={sets} value="1" onChange={onChange} learned={['a', 'b', 'c']} />)
    expect(screen.getByRole('button', { name: 'セット 1（覚えた 2 / 2）' })).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(screen.getByRole('button', { name: 'セット 2（覚えた 1 / 2）' }))
    expect(onChange).toHaveBeenCalledWith('2')
    fireEvent.click(screen.getByRole('button', { name: 'すべて' }))
    expect(onChange).toHaveBeenLastCalledWith(null)
  })

  it('全部覚えたセットには印が付く。「すべて」は出さないこともできる', () => {
    render(<WordSetPicker sets={sets} value={null} onChange={() => {}} learned={['a', 'b']} showAll={false} />)
    expect(screen.getByRole('button', { name: 'セット 1（覚えた 2 / 2）' })).toHaveAttribute('data-done')
    expect(screen.getByRole('button', { name: 'セット 3（覚えた 0 / 1）' })).not.toHaveAttribute('data-done')
    expect(screen.queryByRole('button', { name: 'すべて' })).toBeNull()
  })
})
