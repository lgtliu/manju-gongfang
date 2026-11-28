import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './index.scss'

interface Props {
  current: 'home' | 'works' | 'mine'
}

const ITEMS: { key: Props['current']; label: string; url: string }[] = [
  { key: 'home', label: '首页', url: '/pages/index/index' },
  { key: 'works', label: '作品', url: '/pages/works/index' },
  { key: 'mine', label: '我的', url: '/pages/mine/index' }
]

function NavIcon({ type }: { type: Props['current'] }) {
  if (type === 'home') {
    return (
      <View className='nav-icon nav-icon-home'>
        <View className='nav-icon-home-roof' />
        <View className='nav-icon-home-body' />
      </View>
    )
  }
  if (type === 'works') {
    return (
      <View className='nav-icon nav-icon-works'>
        <View className='nav-icon-works-bar' />
        <View className='nav-icon-works-bar is-short' />
      </View>
    )
  }
  return (
    <View className='nav-icon nav-icon-mine'>
      <View className='nav-icon-mine-head' />
      <View className='nav-icon-mine-body' />
    </View>
  )
}

export default function BottomNav({ current }: Props) {
  const go = (url: string, key: string) => {
    if (key === current) return
    Taro.reLaunch({ url })
  }

  return (
    <View className='bottom-nav'>
      {ITEMS.map(item => (
        <View
          key={item.key}
          className={`bottom-nav-item ${item.key === current ? 'is-active' : ''}`}
          onClick={() => go(item.url, item.key)}
        >
          <NavIcon type={item.key} />
          <Text className='bottom-nav-label'>{item.label}</Text>
        </View>
      ))}
    </View>
  )
}
