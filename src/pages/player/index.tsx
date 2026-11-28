import { View, Text } from '@tarojs/components'
import Taro, { useLoad } from '@tarojs/taro'
import { useEffect, useState } from 'react'
import { GENRES, STYLES } from '@/data/templates'
import { getWork, saveWork } from '@/services/storage'
import type { DramaWork } from '@/types'
import './index.scss'

function formatTime(seconds: number) {
  const value = Math.max(0, Math.round(seconds))
  const mm = String(Math.floor(value / 60)).padStart(2, '0')
  const ss = String(value % 60).padStart(2, '0')
  return `${mm}:${ss}`
}

export default function Player() {
  const [work, setWork] = useState<DramaWork | null>(null)
  const [episode, setEpisode] = useState(1)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  useLoad(params => {
    if (!params.id) return
    const found = getWork(params.id)
    if (!found) {
      Taro.showToast({ title: '作品不存在', icon: 'none' })
      return
    }
    setWork(found)
    if (!found.saved) {
      saveWork({ ...found, saved: true })
    }
    Taro.setNavigationBarTitle({ title: found.title })
  })

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => {
      setProgress(prev => Math.min(100, prev + 1))
    }, 90)
    return () => clearInterval(timer)
  }, [playing])

  useEffect(() => {
    if (progress >= 100 && playing) {
      setPlaying(false)
    }
  }, [progress, playing])

  if (!work) {
    return (
      <View className='app-page player'>
        <View className='player-missing'>
          <Text className='player-missing-text'>没有找到这部漫剧</Text>
        </View>
      </View>
    )
  }

  const genre = GENRES.find(item => item.id === work.genre) || GENRES[0]
  const styleName = STYLES.find(item => item.id === work.style)?.name || ''
  const shots = work.shots
  const totalSeconds = shots.reduce((sum, shot) => sum + shot.duration, 0) || 1
  const elapsed = (totalSeconds * progress) / 100
  const currentShot = shots.length
    ? shots[Math.min(shots.length - 1, Math.floor((progress / 100) * shots.length))]
    : null
  const outline = work.outline.find(item => item.index === episode)

  const togglePlay = () => {
    if (progress >= 100) {
      setProgress(0)
      setPlaying(true)
      return
    }
    setPlaying(!playing)
  }

  const switchEpisode = (index: number) => {
    setEpisode(index)
    setProgress(0)
    setPlaying(false)
  }

  const goEdit = () => {
    Taro.navigateTo({ url: `/pages/create/index?id=${work.id}` })
  }

  return (
    <View className='app-page player'>
      <View
        className='player-stage'
        style={{ background: `linear-gradient(155deg, ${genre.from}, ${genre.to})` }}
      >
        <View className='player-stage-lines' />
        <View className='player-stage-head'>
          <Text className='player-episode-tag'>第 {episode} 集</Text>
          <Text className='player-style-tag'>{styleName}</Text>
        </View>
        <View className='player-stage-body'>
          <Text className='player-title'>{work.title}</Text>
          {!playing ? (
            <View className='player-big-play' onClick={togglePlay}>
              <View className='play-triangle' />
            </View>
          ) : null}
          {playing && currentShot ? (
            <View className='player-caption'>
              <Text className='player-caption-line'>{currentShot.no} · {currentShot.shotSize}</Text>
              <Text className='player-caption-desc'>{currentShot.description}</Text>
              <Text className='player-caption-dialogue'>{currentShot.dialogue}</Text>
            </View>
          ) : null}
        </View>
        <View className='player-progress'>
          <View className='player-progress-bar'>
            <View className='player-progress-fill' style={{ width: `${progress}%` }} />
          </View>
          <View className='player-progress-meta'>
            <Text className='player-time'>{formatTime(elapsed)}</Text>
            <Text className='player-time'>{formatTime(totalSeconds)}</Text>
          </View>
        </View>
      </View>

      <View className='player-controls'>
        <View className='player-control' onClick={togglePlay}>
          <Text className='player-control-text'>{playing ? '暂停' : progress >= 100 ? '重播' : '播放'}</Text>
        </View>
        <View className='player-control is-ghost' onClick={goEdit}>
          <Text className='player-control-text'>编辑剧本</Text>
        </View>
      </View>

      <View className='section-head'>
        <Text className='section-title'>分集</Text>
        <Text className='section-sub'>{work.outline.length} 集 · 单集约 {formatTime(totalSeconds)}</Text>
      </View>
      <View className='player-episodes'>
        {work.outline.map(item => (
          <View
            key={item.index}
            className={`player-episode ${item.index === episode ? 'is-active' : ''}`}
            onClick={() => switchEpisode(item.index)}
          >
            <Text className='player-episode-no'>EP{String(item.index).padStart(2, '0')}</Text>
            <Text className='player-episode-title'>{item.title}</Text>
          </View>
        ))}
      </View>

      {outline ? (
        <View className='player-outline'>
          <Text className='player-outline-title'>本集梗概</Text>
          <Text className='player-outline-desc'>{outline.summary}</Text>
          <Text className='player-outline-hook'>钩子：{outline.hook}</Text>
        </View>
      ) : null}

      <View className='section-head'>
        <Text className='section-title'>本集分镜</Text>
        <Text className='section-sub'>{shots.length} 个镜头</Text>
      </View>
      <View className='player-shots'>
        {shots.map(shot => (
          <View
            key={shot.id}
            className={`player-shot ${currentShot && currentShot.id === shot.id && playing ? 'is-active' : ''}`}
          >
            <Text className='player-shot-no'>{shot.no}</Text>
            <View className='player-shot-body'>
              <Text className='player-shot-desc'>{shot.description}</Text>
              <Text className='player-shot-dialogue'>{shot.dialogue}</Text>
            </View>
            <Text className='player-shot-time'>{shot.duration}s</Text>
          </View>
        ))}
      </View>
    </View>
  )
}
