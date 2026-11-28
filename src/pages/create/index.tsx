import { View, Text, Input, Textarea, ScrollView } from '@tarojs/components'
import Taro, { useLoad } from '@tarojs/taro'
import { useState } from 'react'
import { GENRES, STYLES } from '@/data/templates'
import { createScript, createShots, totalDuration } from '@/services/generator'
import { getWork, saveWork } from '@/services/storage'
import type {
  Character,
  DramaSetting,
  DramaWork,
  EpisodeOutline,
  GenreId,
  Shot,
  StyleId
} from '@/types'
import './index.scss'

const STEPS = ['设定', '剧本', '分镜', '成片']

export default function Create() {
  const [step, setStep] = useState(0)
  const [workId, setWorkId] = useState('')
  const [title, setTitle] = useState('')
  const [genre, setGenre] = useState<GenreId>('urban')
  const [style, setStyle] = useState<StyleId>('anime')
  const [lead, setLead] = useState('')
  const [logline, setLogline] = useState('')
  const [episodes, setEpisodes] = useState(3)
  const [characters, setCharacters] = useState<Character[]>([])
  const [outline, setOutline] = useState<EpisodeOutline[]>([])
  const [shots, setShots] = useState<Shot[]>([])
  const [activeEp, setActiveEp] = useState(1)
  const [saved, setSaved] = useState(false)

  const genreInfo = GENRES.find(item => item.id === genre) || GENRES[0]
  const activeOutline = outline.find(item => item.index === activeEp) || outline[0]
  const seconds = totalDuration(shots)

  useLoad(params => {
    if (params.genre && GENRES.some(item => item.id === params.genre)) {
      setGenre(params.genre as GenreId)
    }
    if (params.id) {
      const work = getWork(params.id)
      if (work) {
        setWorkId(work.id)
        setTitle(work.title)
        setGenre(work.genre)
        setStyle(work.style)
        setLead(work.lead)
        setLogline(work.logline)
        setEpisodes(work.outline.length || work.episodes)
        setCharacters(work.characters)
        setOutline(work.outline)
        setShots(work.shots)
        setSaved(work.saved)
        setStep(Math.min(work.stage, 2))
      }
    }
  })

  const buildSetting = (): DramaSetting => ({
    title: title.trim() || `${genreInfo.name}·未命名漫剧`,
    genre,
    style,
    lead,
    logline,
    episodes
  })

  const handleScript = () => {
    const setting = buildSetting()
    const result = createScript(setting)
    if (!title.trim()) setTitle(setting.title)
    setCharacters(result.characters)
    setOutline(result.outline)
    setShots([])
    setActiveEp(1)
    setSaved(false)
    setStep(1)
    Taro.showToast({ title: '剧本已生成', icon: 'none' })
  }

  const handleShots = () => {
    const setting = buildSetting()
    const result = createShots(setting, characters)
    setShots(result)
    setStep(2)
    Taro.showToast({ title: '分镜已生成', icon: 'none' })
  }

  const persist = (markSaved: boolean) => {
    const id = workId || `drama-${Date.now()}`
    const setting = buildSetting()
    const work: DramaWork = {
      id,
      title: setting.title,
      genre,
      style,
      lead,
      logline,
      episodes,
      characters,
      outline,
      shots,
      createdAt: Date.now(),
      stage: step,
      saved: markSaved
    }
    saveWork(work)
    setWorkId(id)
    setSaved(markSaved)
    return id
  }

  const handlePlay = () => {
    const id = persist(true)
    Taro.navigateTo({ url: `/pages/player/index?id=${id}` })
  }

  const handleSave = () => {
    persist(true)
    Taro.showToast({ title: '已保存到作品库', icon: 'none' })
    setTimeout(() => {
      Taro.reLaunch({ url: '/pages/works/index' })
    }, 600)
  }

  const stepAction = () => {
    if (step === 0) handleScript()
    else if (step === 1) handleShots()
    else if (step === 2) setStep(3)
    else handleSave()
  }

  const actionLabel = ['生成剧本', '生成分镜', '合成成片', saved ? '已保存 · 返回作品库' : '保存到作品库'][step]

  return (
    <View className='app-page create'>
      <View className='step-bar'>
        {STEPS.map((name, index) => (
          <View
            key={name}
            className={`step-item ${index === step ? 'is-active' : ''} ${index < step ? 'is-done' : ''}`}
          >
            <View className='step-dot'>
              <Text className='step-dot-text'>{index < step ? '✓' : index + 1}</Text>
            </View>
            <Text className='step-name'>{name}</Text>
            {index < STEPS.length - 1 ? <View className='step-line' /> : null}
          </View>
        ))}
      </View>

      {step === 0 ? (
        <View className='panel'>
          <View className='form-block'>
            <Text className='field-label'>剧名</Text>
            <Input
              className='field-input'
              value={title}
              placeholder='例如：第七分钟的停电'
              placeholderClass='field-placeholder'
              maxlength={24}
              onInput={event => setTitle(event.detail.value)}
            />
          </View>

          <View className='form-block'>
            <Text className='field-label'>题材</Text>
            <View className='chip-wrap'>
              {GENRES.map(item => (
                <Text
                  key={item.id}
                  className={`chip ${item.id === genre ? 'is-active' : ''}`}
                  onClick={() => setGenre(item.id)}
                >
                  {item.name}
                </Text>
              ))}
            </View>
          </View>

          <View className='form-block'>
            <Text className='field-label'>主角名字</Text>
            <Input
              className='field-input'
              value={lead}
              placeholder='留空则使用题材默认主角'
              placeholderClass='field-placeholder'
              maxlength={12}
              onInput={event => setLead(event.detail.value)}
            />
          </View>

          <View className='form-block'>
            <Text className='field-label'>一句话设定</Text>
            <Textarea
              className='field-textarea'
              value={logline}
              placeholder='写下你想要的冲突，例如：全城停电的第七分钟，所有屏幕同时亮起他的脸。'
              placeholderClass='field-placeholder'
              maxlength={120}
              onInput={event => setLogline(event.detail.value)}
            />
            <Text className='field-count'>{logline.length}/120</Text>
          </View>

          <View className='form-block'>
            <Text className='field-label'>画风</Text>
            <View className='style-list'>
              {STYLES.map(item => (
                <View
                  key={item.id}
                  className={`style-card ${item.id === style ? 'is-active' : ''}`}
                  onClick={() => setStyle(item.id)}
                >
                  <Text className='style-name'>{item.name}</Text>
                  <Text className='style-desc'>{item.desc}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className='form-block'>
            <Text className='field-label'>集数</Text>
            <View className='stepper'>
              <View
                className='stepper-btn'
                onClick={() => setEpisodes(Math.max(1, episodes - 1))}
              >
                <Text className='stepper-sign'>−</Text>
              </View>
              <Text className='stepper-value'>{episodes} 集</Text>
              <View
                className='stepper-btn'
                onClick={() => setEpisodes(Math.min(12, episodes + 1))}
              >
                <Text className='stepper-sign'>+</Text>
              </View>
            </View>
          </View>
        </View>
      ) : null}

      {step === 1 ? (
        <View className='panel'>
          <View className='title-block'>
            <Text className='title-main'>{title || `${genreInfo.name}·未命名漫剧`}</Text>
            <Text className='title-meta'>
              {genreInfo.name} · {STYLES.find(item => item.id === style)?.name} · {episodes} 集
            </Text>
          </View>

          <Text className='block-label'>角色小传</Text>
          <View className='character-list'>
            {characters.map(item => (
              <View className='character-card' key={item.id}>
                <View className='character-avatar'>
                  <Text className='character-initial'>{item.name.slice(0, 1)}</Text>
                </View>
                <View className='character-body'>
                  <View className='character-head'>
                    <Text className='character-name'>{item.name}</Text>
                    <Text className='character-role'>{item.role}</Text>
                  </View>
                  <Text className='character-bio'>{item.bio}</Text>
                </View>
              </View>
            ))}
          </View>

          <View className='block-row'>
            <Text className='block-label'>分集大纲</Text>
            <Text className='block-action' onClick={handleScript}>
              重新生成
            </Text>
          </View>
          <View className='outline-list'>
            {outline.map(item => (
              <View className='outline-item' key={item.index}>
                <View className='outline-index'>
                  <Text className='outline-index-text'>EP{String(item.index).padStart(2, '0')}</Text>
                </View>
                <View className='outline-body'>
                  <Text className='outline-title'>{item.title}</Text>
                  <Text className='outline-summary'>{item.summary}</Text>
                  <Text className='outline-hook'>钩子：{item.hook}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      ) : null}

      {step === 2 ? (
        <View className='panel'>
          <ScrollView scrollX className='episode-scroll' showScrollbar={false}>
            <View className='episode-track'>
              {outline.map(item => (
                <View
                  key={item.index}
                  className={`episode-chip ${item.index === activeEp ? 'is-active' : ''}`}
                  onClick={() => setActiveEp(item.index)}
                >
                  <Text className='episode-chip-text'>第 {item.index} 集</Text>
                </View>
              ))}
            </View>
          </ScrollView>

          {activeOutline ? (
            <View className='episode-summary'>
              <Text className='episode-title'>{activeOutline.title}</Text>
              <Text className='episode-desc'>{activeOutline.summary}</Text>
            </View>
          ) : null}

          <View className='block-row'>
            <Text className='block-label'>分镜脚本</Text>
            <Text className='block-action' onClick={handleShots}>
              重新生成
            </Text>
          </View>

          <View className='shot-list'>
            {shots.map(shot => (
              <View className='shot-card' key={shot.id}>
                <View className='shot-head'>
                  <Text className='shot-no'>{shot.no}</Text>
                  <Text className='shot-size'>{shot.shotSize}</Text>
                  <Text className='shot-camera'>{shot.camera}</Text>
                  <Text className='shot-duration'>{shot.duration}s</Text>
                </View>
                <Text className='shot-desc'>{shot.description}</Text>
                <View className='shot-dialogue'>
                  <Text className='shot-dialogue-text'>{shot.dialogue}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      ) : null}

      {step === 3 ? (
        <View className='panel'>
          <View
            className='final-poster'
            style={{ background: `linear-gradient(155deg, ${genreInfo.from}, ${genreInfo.to})` }}
          >
            <View className='final-poster-lines' />
            <Text className='final-poster-eyebrow'>漫剧 · 预告</Text>
            <Text className='final-poster-title'>{title || `${genreInfo.name}·未命名漫剧`}</Text>
            <Text className='final-poster-sub'>{logline || genreInfo.tagline}</Text>
            <View className='final-poster-play' onClick={handlePlay}>
              <View className='play-triangle' />
            </View>
          </View>

          <View className='final-stats'>
            <View className='final-stat'>
              <Text className='final-stat-num'>{outline.length}</Text>
              <Text className='final-stat-label'>集数</Text>
            </View>
            <View className='final-stat'>
              <Text className='final-stat-num'>{shots.length}</Text>
              <Text className='final-stat-label'>镜头</Text>
            </View>
            <View className='final-stat'>
              <Text className='final-stat-num'>{seconds}s</Text>
              <Text className='final-stat-label'>单集时长</Text>
            </View>
          </View>

          <View className='btn-primary is-ghost final-play-btn' onClick={handlePlay}>
            播放预览
          </View>
          <Text className='final-note'>
            当前为本地演示生成：剧本、分镜与时长由内置模板产出。接入后端 AI 服务后，可在同一套页面结构上替换为真实生成结果。
          </Text>
        </View>
      ) : null}

      <View className='create-footer'>
        {step > 0 ? (
          <View className='footer-back' onClick={() => setStep(step - 1)}>
            <Text className='footer-back-text'>上一步</Text>
          </View>
        ) : null}
        <View className='btn-primary footer-main' onClick={stepAction}>
          {actionLabel}
        </View>
      </View>
    </View>
  )
}
