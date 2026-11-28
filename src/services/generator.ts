import type {
  Character,
  DramaSetting,
  DramaWork,
  EpisodeOutline,
  Shot
} from '@/types'
import { BEAT_TITLES, GENRE_SEEDS, HOOKS } from '@/data/templates'

function buildCharacters(genre: DramaSetting['genre'], leadName: string): Character[] {
  const seed = GENRE_SEEDS[genre]
  return seed.characters.map((item, index) => {
    if (index === 0 && leadName.trim()) {
      return {
        id: `char-${index}`,
        name: leadName.trim(),
        role: item.role,
        bio: item.bio
      }
    }
    return {
      id: `char-${index}`,
      name: item.name,
      role: item.role,
      bio: item.bio
    }
  })
}

function buildOutline(setting: DramaSetting, characters: Character[]): EpisodeOutline[] {
  const seed = GENRE_SEEDS[setting.genre]
  const lead = characters[0].name
  const rival = characters[2] ? characters[2].name : '对手'
  const logline = setting.logline.trim() || seed.conflict

  const summaries = [
    `${lead}在${seed.scene}发现了${seed.prop}。${logline}。`,
    `${lead}试图把线索交给最信任的人，却发现${rival}早已知道一切，局势在${seed.scene}第一次反转。`,
    `为了守住${seed.prop}，${lead}付出了无法挽回的代价，身边的人开始一个个离开。`,
    `被逼到绝境的${lead}亮出最后一张底牌：${seed.conflict}的背后，还站着另一个人。`,
    `${lead}与真正的对手在${seed.scene}正面相撞，${seed.prop}成了唯一的胜负手。`,
    `尘埃落定，但${seed.prop}上出现了新的痕迹，${rival}留下了一句没说完的话。`
  ]

  return Array.from({ length: setting.episodes }, (_, i) => {
    const round = Math.floor(i / BEAT_TITLES.length) + 1
    const beat = i % BEAT_TITLES.length
    return {
      index: i + 1,
      title: round > 1 ? `${BEAT_TITLES[beat]} · 第${round}幕` : BEAT_TITLES[beat],
      summary: summaries[beat],
      hook: HOOKS[beat]
    }
  })
}

function buildShots(setting: DramaSetting, characters: Character[]): Shot[] {
  const seed = GENRE_SEEDS[setting.genre]
  const lead = characters[0].name
  const rival = characters[2] ? characters[2].name : '对手'

  return [
    {
      id: 'shot-1',
      no: 'S01',
      shotSize: '大全景',
      camera: '缓慢横移',
      description: `${seed.scene}，环境音先于画面抵达，空气里有未干的潮气。`,
      dialogue: '环境音：远处传来一阵低频嗡鸣',
      duration: 4
    },
    {
      id: 'shot-2',
      no: 'S02',
      shotSize: '中景',
      camera: '手持跟拍',
      description: `${lead}穿过画面，在${seed.prop}前停下，手指悬在半空。`,
      dialogue: `${lead}（低声）：又来了。`,
      duration: 5
    },
    {
      id: 'shot-3',
      no: 'S03',
      shotSize: '特写',
      camera: '固定机位',
      description: `镜头贴近${seed.prop}，表面浮出一道极细的裂纹，光从缝里漏出来。`,
      dialogue: '（无台词，只有心跳声）',
      duration: 3
    },
    {
      id: 'shot-4',
      no: 'S04',
      shotSize: '近景',
      camera: '正反打',
      description: `${lead}抬头，${rival}站在光与暗的交界处，半张脸没有表情。`,
      dialogue: `${rival}：你不该看见这个。`,
      duration: 5
    },
    {
      id: 'shot-5',
      no: 'S05',
      shotSize: '中景',
      camera: '推镜',
      description: `${seed.conflict}。两个人的影子在墙上叠成一个人。`,
      dialogue: `${lead}：那就让我看个清楚。`,
      duration: 6
    },
    {
      id: 'shot-6',
      no: 'S06',
      shotSize: '快切',
      camera: '快速剪辑',
      description: `三个动作连续发生，${seed.prop}脱手飞出，画面短暂失焦。`,
      dialogue: '（急促呼吸声与金属落地声）',
      duration: 4
    },
    {
      id: 'shot-7',
      no: 'S07',
      shotSize: '特写',
      camera: '缓慢拉远',
      description: `画面最后停在${lead}的眼睛里，灯一盏盏熄灭，黑场。`,
      dialogue: `${lead}（画外）：这一集，只是开始。`,
      duration: 5
    }
  ]
}

export function createScript(setting: DramaSetting): Pick<DramaWork, 'characters' | 'outline'> {
  const characters = buildCharacters(setting.genre, setting.lead)
  return {
    characters,
    outline: buildOutline(setting, characters)
  }
}

export function createShots(setting: DramaSetting, characters: Character[]): Shot[] {
  return buildShots(setting, characters)
}

export function totalDuration(shots: Shot[]): number {
  return shots.reduce((sum, shot) => sum + shot.duration, 0)
}
