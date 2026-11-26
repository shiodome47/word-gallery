import type { WordItem } from '@shiodome47/word-gallery'

/** 見本の単語（英検 1 級くらいの動詞）。`prompt` は、あとで絵を作るときの指示（今は使っていない） */
export interface DemoWord extends WordItem {
  prompt: string
}

const w = (word: string, meaning: string, placeholder: string, example: string, exampleMeaning: string, prompt: string): DemoWord => ({
  id: word,
  word,
  meaning,
  placeholder,
  example,
  exampleMeaning,
  note: '動詞',
  alt: prompt,
  prompt,
})

export const WORDS: DemoWord[] = [
  w('plummet', '急落する', '📉', 'Temperatures plummeted overnight.', '気温は一晩で急に下がった。', '崖から滝つぼへまっすぐ落ちていくハヤブサ'),
  w('scorch', '焦がす', '🔥', 'The iron scorched my shirt.', 'アイロンでシャツを焦がしてしまった。', 'アイロンの形に茶色く焦げた白いシャツ'),
  w('drench', 'びしょぬれにする', '🌧️', 'We were drenched by a sudden shower.', 'にわか雨でびしょぬれになった。', '夕立の中、傘なしでずぶぬれになって笑う人'),
  w('prowl', 'うろつく', '🐆', 'A fox prowled around the henhouse.', 'キツネが鶏小屋のまわりをうろついていた。', '夜の草むらを低い姿勢で歩くヒョウ'),
  w('dangle', 'ぶら下がる', '🧗', 'A key dangled from his belt.', '彼のベルトから鍵がぶら下がっていた。', '木の枝からぶら下がるクモと、その下でゆれる糸'),
  w('glisten', 'きらきら光る', '✨', 'The grass glistened with dew.', '草が朝つゆできらきら光っていた。', '朝日を受けて光る、クモの巣についた朝つゆ'),
  w('topple', '倒れる', '🗼', 'The tower of blocks toppled over.', '積み木の塔が倒れた。', '倒れる瞬間の、高く積んだ積み木の塔'),
  w('smolder', 'くすぶる', '🪵', 'The campfire was still smoldering.', 'たき火はまだくすぶっていた。', '炎は消えて、煙だけが上がっている赤い炭'),
  w('stagger', 'よろめく', '🥴', 'He staggered under the heavy box.', '彼は重い箱を抱えてよろめいた。', '大きな段ボール箱を抱えて、ふらつく配達の人'),
  w('cram', '詰め込む', '🧳', 'She crammed her clothes into a bag.', '彼女は服をかばんに詰め込んだ。', '服がはみ出して、ふたが閉まらないスーツケース'),
  w('wither', 'しおれる', '🥀', 'The flowers withered in the heat.', '暑さで花がしおれた。', '花びんの中で首を垂れた、しおれたヒマワリ'),
  w('eavesdrop', '盗み聞きする', '👂', 'She eavesdropped on their conversation.', '彼女は二人の話を盗み聞きした。', 'ドアにコップを当てて、耳を付けている子ども'),
  w('hibernate', '冬眠する', '🐻', 'Bears hibernate through the winter.', 'クマは冬の間、冬眠する。', '雪の積もった穴の中で丸くなって眠るクマ'),
  w('erupt', '噴火する', '🌋', 'The volcano erupted without warning.', 'その火山は前ぶれなく噴火した。', '夜空に溶岩を吹き上げる火山'),
  w('dismantle', '分解する', '🔧', 'He dismantled the old clock.', '彼は古い時計を分解した。', '机の上に、歯車とねじを並べて分解した時計'),
  w('sprout', '芽を出す', '🌱', 'The seeds sprouted in a week.', '種は 1 週間で芽を出した。', '黒い土から顔を出した、小さな双葉'),
  w('shatter', '粉々に割れる', '💥', 'The glass shattered on the floor.', 'グラスは床に落ちて粉々に割れた。', '床に落ちて飛び散る瞬間のガラスのコップ'),
  w('swarm', '群がる', '🐝', 'Tourists swarmed around the statue.', '観光客がその像のまわりに群がった。', '巣箱のまわりに群がるたくさんのミツバチ'),
  w('plunder', '略奪する', '🏴‍☠️', 'Pirates plundered the merchant ship.', '海賊は商船を略奪した。', '宝箱を船に運び込む、物語の中の海賊たち'),
  w('meander', '曲がりくねる', '🏞️', 'The river meanders through the valley.', '川は谷を曲がりくねって流れている。', '緑の平野を大きく蛇行して流れる川を、空から見たところ'),
]
