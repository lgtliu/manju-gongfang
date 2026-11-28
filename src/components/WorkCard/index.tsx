import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import type { DramaWork } from '@/types'
import { GENRES } from '@/data/templates'
import './index.scss'

interface Props {
  work: DramaWork
  onDelete?: (work: DramaWork) => void
}

export default function WorkCard({ work, onDelete }: Props) {
  const genre = GENRES.find(item => item.id === work.genre)
  const episodeCount = work.outline.length
  const seconds = work.shots.reduce((sum, shot) => sum + shot.duration, 0)

  const open = () => {
    Taro.navigateTo({ url: `/pages/player/index?id=${work.id}` })
  }

  return (
    <View className='work-card' onClick={open}>
      <View
        className='work-poster'
        style={{ background: `linear-gradient(150deg, ${genre?.from || '#FF6B4A'}, ${genre?.to || '#3B2A4F'})` }}
      >
        <View className='work-poster-grain' />
        <Text className='work-poster-mark'>漫剧</Text>
        <Text className='work-poster-title'>{work.title.slice(0, 6)}</Text>
      </View>
      <View className='work-info'>
        <View className='work-title-row'>
          <Text className='work-title'>{work.title}</Text>
          <Text className='work-tag'>{work.saved ? '已入库' : '草稿'}</Text>
        </View>
        <Text className='work-meta'>
          {genre?.name} · {episodeCount} 集 · 约 {Math.max(1, Math.round(seconds / 60))} 分钟
        </Text>
        <Text className='work-logline'>{work.logline || '一句设定，正在生成属于你的漫剧世界。'}</Text>
      </View>
      {onDelete ? (
        <Text
          className='work-delete'
          onClick={event => {
            event.stopPropagation()
            onDelete(work)
          }}
        >
          删除
        </Text>
      ) : null}
    </View>
  )
}
