import { View, Text } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'
import { useState } from 'react'
import BottomNav from '@/components/BottomNav'
import { clearWorks, listWorks, statsOf } from '@/services/storage'
import type { DramaWork } from '@/types'
import './index.scss'

const MENUS = [
  { key: 'guide', title: '创作指南', desc: '四步流程与题材建议' },
  { key: 'data', title: '清理本地数据', desc: '删除全部作品与草稿' },
  { key: 'about', title: '关于漫剧工坊', desc: '版本与能力说明' }
]

export default function Mine() {
  const [works, setWorks] = useState<DramaWork[]>([])

  useDidShow(() => {
    setWorks(listWorks())
  })

  const stats = statsOf(works)

  const handleMenu = (key: string) => {
    if (key === 'guide') {
      Taro.showModal({
        title: '创作指南',
        content:
          '1. 设定：选择题材与画风，写下一句话冲突。\n2. 剧本：生成角色小传与分集大纲。\n3. 分镜：逐镜查看景别、运镜与台词。\n4. 成片：预览并保存到作品库。',
        showCancel: false,
        confirmText: '知道了'
      })
      return
    }
    if (key === 'data') {
      Taro.showModal({
        title: '清理本地数据',
        content: '将删除本机保存的全部作品与草稿，确定继续吗？',
        confirmColor: '#FF6B4A',
        success: res => {
          if (!res.confirm) return
          clearWorks()
          setWorks([])
          Taro.showToast({ title: '已清理', icon: 'none' })
        }
      })
      return
    }
    Taro.showModal({
      title: '关于漫剧工坊',
      content: '漫剧工坊是一套 AI 漫剧创作流程演示：从故事设定到剧本、分镜与成片预览。当前生成内容由本地模板产出，可替换为后端 AI 服务。',
      showCancel: false,
      confirmText: '知道了'
    })
  }

  return (
    <View className='app-page mine'>
      <View className='mine-profile'>
        <View className='mine-avatar'>
          <Text className='mine-avatar-text'>漫</Text>
        </View>
        <View className='mine-profile-body'>
          <Text className='mine-name'>漫剧创作者</Text>
          <Text className='mine-desc'>数据保存在本机 · 无需登录</Text>
        </View>
        <View className='mine-badge'>
          <Text className='mine-badge-text'>内测</Text>
        </View>
      </View>

      <View className='mine-stats'>
        <View className='mine-stat'>
          <Text className='mine-stat-num'>{stats.works}</Text>
          <Text className='mine-stat-label'>作品</Text>
        </View>
        <View className='mine-stat-divider' />
        <View className='mine-stat'>
          <Text className='mine-stat-num'>{stats.episodes}</Text>
          <Text className='mine-stat-label'>集数</Text>
        </View>
        <View className='mine-stat-divider' />
        <View className='mine-stat'>
          <Text className='mine-stat-num'>{stats.minutes}</Text>
          <Text className='mine-stat-label'>分钟</Text>
        </View>
      </View>

      <View className='mine-menu'>
        {MENUS.map(item => (
          <View className='mine-menu-item' key={item.key} onClick={() => handleMenu(item.key)}>
            <View className='mine-menu-body'>
              <Text className='mine-menu-title'>{item.title}</Text>
              <Text className='mine-menu-desc'>{item.desc}</Text>
            </View>
            <Text className='mine-menu-arrow'>›</Text>
          </View>
        ))}
      </View>

      <Text className='mine-version'>漫剧工坊 v1.0.0 · Taro + 抖音小程序</Text>

      <BottomNav current='mine' />
    </View>
  )
}
