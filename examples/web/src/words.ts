import type { WordItem } from '@shiodome47/word-gallery'

/** 見本の単語（英検 1 級くらいの動詞）。`prompt` は、絵にする場面（絵を作るときの指示。絵の説明 `alt` にも使う）。絵のあるものには `image` */
export interface DemoWord extends WordItem {
  prompt: string
}

const w = (word: string, meaning: string, placeholder: string, example: string, exampleMeaning: string, prompt: string, image?: string): DemoWord => ({
  id: word,
  word,
  meaning,
  placeholder,
  image,
  example,
  exampleMeaning,
  note: '動詞',
  alt: prompt,
  prompt,
})

export const WORDS: DemoWord[] = [
  w('scamper', 'ちょこちょこ走る', '🐿️', 'A squirrel scampered along the log.', 'リスが丸太の上をちょこちょこ走った。', '苔のはえた丸太の上を、体を低くして走るリス', 'img/scamper.webp'),
  w('clatter', 'ガチャガチャ鳴る', '🍳', 'The pots clattered to the floor.', 'なべがガチャガチャと床に落ちた。', '棚から床へ落ちて散らばる、ステンレスのなべとふた', 'img/clatter.webp'),
  w('hoard', 'ため込む', '🌰', 'Squirrels hoard acorns for the winter.', 'リスは冬にそなえて、どんぐりをため込む。', '木のうろいっぱいのどんぐりに、もう 1 つ足すリス', 'img/hoard.webp'),
  w('brandish', '振りかざす', '⚔️', 'The knight brandished his sword.', '騎士は剣を振りかざした。', '劇の舞台の上で、よろいを着た騎士が、剣を頭の上に高く振りかざしている。顔はかぶとで見えない', 'img/brandish.webp'),
  w('contort', 'ねじ曲げる', '🤸', 'The acrobat contorted her body.', '曲芸師は体をねじ曲げた。', '体のやわらかい曲芸師が、床の上で背中を大きく反らせ、足を頭の上まで回して、体をありえない形にねじ曲げている', 'img/contort.webp'),
  w('flounder', 'もがく', '❄️', 'He floundered in the deep snow.', '彼は深い雪の中でもがいた。', '腰まで深い雪に埋まった登山者が、両腕をばたつかせて、進めずにもがいている。後ろには、ほとんど進んでいない乱れた雪の跡', 'img/flounder.webp'),
  w('sprawl', '手足を投げ出して寝そべる', '🛋️', 'The dog sprawled across the sofa.', '犬はソファいっぱいに寝そべった。', 'ソファいっぱいに、手足を四方に投げ出して、あおむけに寝そべる大型犬', 'img/sprawl.webp'),
  w('plummet', '急落する', '📉', 'The roller coaster plummeted down the first drop.', 'ジェットコースターは最初の坂を一気に落ちた。', 'ジェットコースターの車両が、ほぼ垂直の坂を真っ逆さまに落ちていく瞬間。乗客の髪が上になびいている', 'img/plummet.webp'),
  w('scorch', '焦がす', '🔥', 'The iron scorched my shirt.', 'アイロンでシャツを焦がしてしまった。', 'アイロン台の白いシャツに、アイロンの形の茶色い焦げ跡。わきに立てたアイロンから、うすい煙が上がっている', 'img/scorch.webp'),
  w('drench', 'びしょぬれにする', '🌧️', 'We were drenched by a sudden shower.', 'にわか雨でびしょぬれになった。', 'どしゃ降りの中、傘なしで立つ人。髪と服から水がしたたり落ち、全身ずぶぬれ', 'img/drench.webp'),
  w('prowl', 'うろつく', '🦊', 'A fox prowled around the henhouse.', 'キツネが鶏小屋のまわりをうろついていた。', '夜、鶏小屋の金網のまわりを、身を低くして歩き回るキツネ。金網の中にニワトリが見える', 'img/prowl.webp'),
  w('dangle', 'ぶら下がる', '🔑', 'A bunch of keys dangled from her finger.', '鍵の束が彼女の指からぶら下がっていた。', '差し出した人さし指の先から、鍵の束がぶら下がって揺れている（手元を大きく写す）', 'img/dangle.webp'),
  w('glisten', 'きらきら光る', '✨', 'The spider\'s web glistened with dew.', 'クモの巣が朝つゆできらきら光っていた。', '朝日を受けて、朝つゆの粒がきらきら光るクモの巣（大きく写す）', 'img/glisten.webp'),
  w('topple', '倒れる', '🧱', 'The tower of blocks toppled over.', '積み木の塔が倒れた。', '高く積んだ積み木の塔が、大きく傾いて倒れていく瞬間。上のほうの積み木が宙に浮いている', 'img/topple.webp'),
  w('smolder', 'くすぶる', '🪵', 'The campfire was still smoldering.', 'たき火はまだくすぶっていた。', '炎の消えたたき火。黒くなった薪の間で炭が赤く光り、細い煙だけが立ちのぼっている', 'img/smolder.webp'),
  w('stagger', 'よろめく', '📦', 'He staggered under the heavy box.', '彼は重い箱を抱えてよろめいた。', '大きな段ボール箱を抱えた人が、体を大きく傾け、足をもつれさせてよろめいている', 'img/stagger.webp'),
  w('cram', '詰め込む', '🧳', 'She crammed her clothes into the suitcase.', '彼女は服をスーツケースに詰め込んだ。', '服がはみ出したスーツケースに、ひざで体重をかけながら、さらに服を押し込んでいる人', 'img/cram.webp'),
  w('wither', 'しおれる', '🥀', 'The flowers withered in the heat.', '暑さで花がしおれた。', '花びんの中で首を垂れ、花びらが茶色く縮れたヒマワリ。机の上に、落ちた花びら', 'img/wither.webp'),
  w('eavesdrop', '盗み聞きする', '👂', 'She eavesdropped on their conversation.', '彼女は二人の話を盗み聞きした。', '少し開いたドアのかげで、ドアに耳を寄せて、こっそり聞いている人。ドアの向こうに、話をしている二人が見える', 'img/eavesdrop.webp'),
  w('hibernate', '冬眠する', '🐻', 'Bears hibernate through the winter.', 'クマは冬の間、冬眠する。', '雪に埋もれた巣穴の中で、丸くなって眠るクマ。穴の入り口の外は雪景色', 'img/hibernate.webp'),
  w('erupt', '噴火する', '🌋', 'The volcano erupted without warning.', 'その火山は前ぶれなく噴火した。', '夜、火口から溶岩と噴煙を高く吹き上げている火山', 'img/erupt.webp'),
  w('dismantle', '分解する', '🔧', 'He dismantled the old clock.', '彼は古い時計を分解した。', '作業机の上で、古い置き時計をドライバーで分解している手。外した歯車とねじが並んでいる', 'img/dismantle.webp'),
  w('sprout', '芽を出す', '🌱', 'The seeds sprouted in a week.', '種は 1 週間で芽を出した。', '黒い土を押し上げて出てきたばかりの、小さな双葉（大きく写す）', 'img/sprout.webp'),
  w('shatter', '粉々に割れる', '💥', 'The glass shattered on the floor.', 'グラスは床に落ちて粉々に割れた。', 'ガラスのコップが床に当たった瞬間。破片が四方に飛び散っている', 'img/shatter.webp'),
  w('swarm', '群がる', '🐝', 'Bees swarmed around the hive.', 'ミツバチが巣箱のまわりに群がった。', '巣箱の入り口に群がる、数えきれないほどのミツバチ', 'img/swarm.webp'),
  w('plunder', '略奪する', '🏴‍☠️', 'Pirates plundered the merchant ship.', '海賊は商船を略奪した。', '物語の中の海賊たちが、襲った商船から、宝箱やたるを自分たちの船へ運び出している（顔は遠くて見分けられない）', 'img/plunder.webp'),
  w('meander', '曲がりくねる', '🏞️', 'The river meanders through the valley.', '川は谷を曲がりくねって流れている。', '緑の平野を、大きく S 字に曲がりくねって流れる川を、空から見たところ', 'img/meander.webp'),
]
