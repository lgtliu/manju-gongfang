import { View, Text } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'
import { useState } from 'react'
import BottomNav from '@/components/BottomNav'
import WorkCard from '@/components/WorkCard'
import { listWorks, removeWork, statsOf } from '@/services/storage'
import type { DramaWork } from '@/types'
import './index.scss'

export default function Works() {
  const [works, setWorks] = useState<DramaWork[]>([])

  useDidShow(() => {
    setWorks(listWorks())
  })

  const stats = statsOf(works)

  const handleDelete = (work: DramaWork) => {
    Taro.showModal({
      title: '删除作品',
      content: `确定删除《${work.title}》吗？删除后无法恢复。`,
      confirmColor: '#FF6B4A',
      success: res => {
        if (!res.confirm) return
        removeWork(work.id)
        setWorks(listWorks())
        Taro.showToast({ title: '已删除', icon: 'none' })
      }
    })
  }

  const goCreate = () => {
    Taro.navigateTo({ url: '/pages/create/index' })
  }

  return (
    <View className='app-page works'>
      <View className='works-head'>
        <Text className='works-title'>作品库</Text>
        <Text className='works-sub'>所有剧本、分镜与成片草稿都在这里</Text>
        <View className='works-stats'>
          <View className='works-stat'>
            <Text className='works-stat-num'>{stats.works}</Text>
            <Text className='works-stat-label'>作品</Text>
          </View>
          <View className='works-stat'>
            <Text className='works-stat-num'>{stats.episodes}</Text>
            <Text className='works-stat-label'>集数</Text>
          </View>
          <View className='works-stat'>
            <Text className='works-stat-num'>{stats.minutes}</Text>
            <Text className='works-stat-label'>分钟</Text>
          </View>
        </View>
      </View>

      {works.length ? (
        <View className='works-list'>
          {works.map(work => (
            <WorkCard key={work.id} work={work} onDelete={handleDelete} />
          ))}
          <View className='works-more' onClick={goCreate}>
            <Text className='works-more-text'>+ 新建一部漫剧</Text>
          </View>
        </View>
      ) : (
        <View className='works-empty'>
          <View className='works-empty-art'>
            <View className='works-empty-frame' />
            <View className='works-empty-frame is-back' />
          </View>
          <Text className='works-empty-title'>还没有作品</Text>
          <Text className='works-empty-desc'>写下一句设定，工坊会帮你展开角色、分集与分镜。</Text>
          <View className='btn-primary works-empty-btn' onClick={goCreate}>
            开始第一部漫剧
          </View>
        </View>
      )}

      <BottomNav current='works' />
    </View>
  )
}
