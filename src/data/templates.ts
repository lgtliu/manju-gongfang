import type { GenreId, GenreOption, StyleOption } from '@/types'

export const GENRES: GenreOption[] = [
  { id: 'urban', name: '都市异能', tagline: '平凡城市里的异常规则', from: '#FF6B4A', to: '#7A2E5E' },
  { id: 'ancient', name: '古风权谋', tagline: '一步错，满盘皆输', from: '#C9A063', to: '#3B2A4F' },
  { id: 'mystery', name: '悬疑推理', tagline: '所有线索都在说谎', from: '#4C7CFF', to: '#151B3B' },
  { id: 'campus', name: '校园奇谈', tagline: '青春里最不敢说的秘密', from: '#FF8FB1', to: '#5A3A8F' },
  { id: 'apocalypse', name: '末世求生', tagline: '活下去本身就是答案', from: '#2FBF9B', to: '#152C3A' },
  { id: 'xianxia', name: '仙侠修真', tagline: '飞升之前，先问本心', from: '#8B5CF6', to: '#1B1440' }
]

export const STYLES: StyleOption[] = [
  { id: 'anime', name: '日漫赛璐璐', desc: '干净线条 · 高饱和光影' },
  { id: 'ink', name: '国风水墨', desc: '留白写意 · 淡彩晕染' },
  { id: 'korean', name: '韩漫都市', desc: '精致五官 · 冷调质感' },
  { id: 'cg', name: '3D 动画', desc: '立体场景 · 电影级布光' },
  { id: 'mono', name: '黑白条漫', desc: '强对比 · 分格式叙事' }
]

export interface GenreSeed {
  scene: string
  prop: string
  conflict: string
  characters: { name: string; role: string; bio: string }[]
}

export const GENRE_SEEDS: Record<GenreId, GenreSeed> = {
  urban: {
    scene: '被雨水泡透的旧城区天台',
    prop: '一枚仍在震动的旧手机',
    conflict: '全城停电的第七分钟，所有屏幕同时亮起男主角的脸',
    characters: [
      { name: '林砚', role: '前数据分析师', bio: '能听见电子设备留下的最后一条记录，却记不清自己的过去。' },
      { name: '苏晚', role: '算法工程师', bio: '整座城市里唯一不相信数据的人，也是唯一愿意相信林砚的人。' },
      { name: '周牧', role: '集团继承人', bio: '握着停电开关的手很稳，笑容比夜色更冷。' }
    ]
  },
  ancient: {
    scene: '被大雪封住的宫城西角门',
    prop: '半枚染血的虎符',
    conflict: '废太子在登基大典前夜，被人从死牢里“请”了出来',
    characters: [
      { name: '萧决', role: '被废太子', bio: '在死牢里数了三年更漏，等的不是赦免，而是一个解释。' },
      { name: '沈知微', role: '掌印女官', bio: '替两代帝王拟过诏书，唯独没有写好自己的退路。' },
      { name: '裴衍', role: '当朝权臣', bio: '所有人都以为他要那把椅子，只有他自己知道他要什么。' }
    ]
  },
  mystery: {
    scene: '凌晨四点、只亮着一盏灯的旧档案馆',
    prop: '一本被撕去最后一页的值班簿',
    conflict: '连续七起失踪案，唯一的共同点是目击者都记错了同一天',
    characters: [
      { name: '顾沉', role: '犯罪侧写师', bio: '能从一句谎话里听出三层动机，却读不懂自己的噩梦。' },
      { name: '白棠', role: '法医', bio: '相信尸体不会说谎，也相信活人可以被原谅。' },
      { name: '无名者', role: '寄信人', bio: '每封信只写一句话，每句话都恰好晚了一天。' }
    ]
  },
  campus: {
    scene: '放学后空无一人的广播站',
    prop: '一盘没有标签的旧磁带',
    conflict: '广播站每晚六点都会播出一段没有人点过的告白',
    characters: [
      { name: '江屿', role: '转学生', bio: '转学第一天就发现，广播里的声音和自己一模一样。' },
      { name: '夏栀', role: '摄影社社长', bio: '镜头里永远多出一个人，她却从不肯删掉那张照片。' },
      { name: '陈序', role: '学生会主席', bio: '所有人都喜欢他，除了广播站那台老机器。' }
    ]
  },
  apocalypse: {
    scene: '断电后的地铁换乘通道',
    prop: '一支只能亮三秒的手电',
    conflict: '感染者会在听见自己名字的瞬间停下',
    characters: [
      { name: '陆沉', role: '搜救队长', bio: '救过四十七个人，唯独没能救回自己的名字。' },
      { name: '秦昭', role: '病毒学家', bio: '她写下的每一行数据，都在替这座城市倒计时。' },
      { name: '巢母', role: '感染源', bio: '没有人见过她，但所有感染者都在朝同一个方向走。' }
    ]
  },
  xianxia: {
    scene: '悬在云海之上的断剑台',
    prop: '一柄没有剑鞘的残剑',
    conflict: '飞升名额只有一个，而天雷已经劈错了人',
    characters: [
      { name: '无咎', role: '散修', bio: '修了三百年，只学会一件事：不替天行道。' },
      { name: '云蘅', role: '剑宗圣女', bio: '生来就该飞升，却偷偷把名额让给了一个陌生人。' },
      { name: '天罚使', role: '执雷者', bio: '他劈下的每一道雷，都在替某个人隐瞒真相。' }
    ]
  }
}

export const BEAT_TITLES = ['裂缝', '第一次交锋', '代价', '暗牌', '正面相撞', '余烬']

export const HOOKS = [
  '一切看似正常，直到第一个不该出现的人出现。',
  '他以为找到了同盟，却听见对方说出了他的秘密。',
  '守住线索的代价，比失去它更重。',
  '底牌翻开的瞬间，真正的对手才露出半张脸。',
  '胜负只差一个动作，而这个动作需要有人牺牲。',
  '尘埃落定，但故事并没有结束。'
]
