import { pickVoice } from '../speak'

const v = (name: string, lang: string, extra: object = {}) => ({ name, lang, ...extra })

describe('pickVoice', () => {
  it('効果音のような声は選ばない（一覧の先頭にあっても）', () => {
    const voices = [v('Albert', 'en-US'), v('Bad News', 'en-US'), v('Jester', 'en-US'), v('Zarvox', 'en-US'), v('Samantha', 'en-US')]
    expect(pickVoice(voices)?.name).toBe('Samantha')
  })

  it('ふざけた声しか無ければ、選ばない（端末にまかせる）', () => {
    expect(pickVoice([v('Bells', 'en-US'), v('Boing', 'en-US')])).toBeUndefined()
  })

  it('言語が合う声だけから選ぶ。地域まで合うものを優先する', () => {
    const voices = [v('Kyoko', 'ja-JP'), v('Daniel', 'en-GB'), v('Tom', 'en-US')]
    expect(pickVoice(voices, 'en-US')?.name).toBe('Tom')
    expect(pickVoice(voices, 'en-AU')?.lang.startsWith('en')).toBe(true)
    expect(pickVoice(voices, 'ja-JP')?.name).toBe('Kyoko')
    expect(pickVoice(voices, 'fr-FR')).toBeUndefined()
  })

  it('質の高い声（Enhanced・Natural）を優先する', () => {
    expect(pickVoice([v('Samantha', 'en-US'), v('Samantha (Enhanced)', 'en-US')])?.name).toBe('Samantha (Enhanced)')
    expect(pickVoice([v('Microsoft David - English (United States)', 'en-US'), v('Microsoft Aria Online (Natural) - English (United States)', 'en-US')])?.name).toContain('Natural')
  })

  it('en_US のような書き方（Android）も読める。知らない名前でも、言語が合えば選ぶ', () => {
    expect(pickVoice([v('English United States', 'en_US')])?.name).toBe('English United States')
  })
})
