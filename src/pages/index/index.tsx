import { View, Text, ScrollView } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'
import { useState } from 'react'
import BottomNav from '@/components/BottomNav'
import WorkCard from '@/components/WorkCard'
import { GENRES } from '@/data/templates'
import { listWorks } from '@/services/storage'
import type { DramaWork } from '@/types'
import './index.scss'

const FLOW = [
  { no: '01', title: '故事设定', desc: '题材、主角与一句话冲突' },
  { no: '02', title: '剧本大纲', desc: '角色小传与分集推进' },
  { no: '03', title: '分镜脚本', desc: '景别、运镜与台词汇总' },
  { no: '04', title: '成片预览', desc: '封面、播放与作品归档' }
]

export default function Index() {
  const [works, setWorks] = useState<DramaWork[]>([])

  useDidShow(() => {
    setWorks(listWorks())
  })

  const startCreate = (genre?: string) => {
    const query = genre ? `?genre=${genre}` : ''
    Taro.navigateTo({ url: `/pages/create/index${query}` })
  }

  const latest = works[0]

  return (
    <View className='app-page home'>
      <View className='home-hero'>
        <View className='hero-orbit hero-orbit-a' />
        <View className='hero-orbit hero-orbit-b' />
        <View className='hero-orbit hero-orbit-c' />
        <Text className='hero-eyebrow'>AI 漫剧创作工具</Text>
        <Text className='hero-title'>一句设定</Text>
        <Text className='hero-title is-accent'>生成一部漫剧</Text>
        <Text className='hero-sub'>从故事设定到剧本、分镜与成片预览，四步完成你的第一部漫剧。</Text>
        <View className='btn-primary hero-cta' onClick={() => startCreate()}>
          开始创作
        </View>
        <View className='hero-stats'>
          <View className='hero-stat'>
            <Text className='hero-stat-num'>{works.length}</Text>
            <Text className='hero-stat-label'>我的作品</Text>
          </View>
          <View className='hero-stat-divider' />
          <View className='hero-stat'>
            <Text className='hero-stat-num'>{GENRES.length}</Text>
            <Text className='hero-stat-label'>题材模板</Text>
          </View>
          <View className='hero-stat-divider' />
          <View className='hero-stat'>
            <Text className='hero-stat-num'>4</Text>
            <Text className='hero-stat-label'>步完成</Text>
          </View>
        </View>
      </View>

      {latest ? (
        <View>
          <View className='section-head'>
            <Text className='section-title'>继续创作</Text>
            <Text className='section-sub' onClick={() => Taro.reLaunch({ url: '/pages/works/index' })}>
              全部作品
            </Text>
          </View>
          <View className='home-works'>
            <WorkCard work={latest} />
          </View>
        </View>
      ) : null}

      <View className='section-head'>
        <Text className='section-title'>灵感题材</Text>
        <Text className='section-sub'>选一个世界开始</Text>
      </View>
      <ScrollView scrollX className='genre-scroll' showScrollbar={false}>
        <View className='genre-track'>
          {GENRES.map(genre => (
            <View
              key={genre.id}
              className='genre-card'
              style={{ background: `linear-gradient(155deg, ${genre.from}, ${genre.to})` }}
              onClick={() => startCreate(genre.id)}
            >
              <View className='genre-card-lines' />
              <Text className='genre-card-name'>{genre.name}</Text>
              <Text className='genre-card-tagline'>{genre.tagline}</Text>
              <Text className='genre-card-action'>用它开剧</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View className='section-head'>
        <Text className='section-title'>创作流程</Text>
        <Text className='section-sub'>每一步都可回看修改</Text>
      </View>
      <View className='flow-grid'>
        {FLOW.map(item => (
          <View className='flow-card' key={item.no}>
            <Text className='flow-no'>{item.no}</Text>
            <Text className='flow-title'>{item.title}</Text>
            <Text className='flow-desc'>{item.desc}</Text>
          </View>
        ))}
      </View>

      <BottomNav current='home' />
    </View>
  )
}
