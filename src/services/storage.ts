import Taro from '@tarojs/taro'
import type { DramaWork } from '@/types'

const STORAGE_KEY = 'drama_works_v1'

export function listWorks(): DramaWork[] {
  try {
    const data = Taro.getStorageSync(STORAGE_KEY)
    if (!Array.isArray(data)) return []
    return (data as DramaWork[]).slice().sort((a, b) => b.createdAt - a.createdAt)
  } catch {
    return []
  }
}

export function getWork(id: string): DramaWork | undefined {
  return listWorks().find(item => item.id === id)
}

export function saveWork(work: DramaWork): void {
  const works = listWorks().filter(item => item.id !== work.id)
  works.unshift(work)
  Taro.setStorageSync(STORAGE_KEY, works)
}

export function removeWork(id: string): void {
  Taro.setStorageSync(
    STORAGE_KEY,
    listWorks().filter(item => item.id !== id)
  )
}

export function clearWorks(): void {
  Taro.removeStorageSync(STORAGE_KEY)
}

export function statsOf(works: DramaWork[]) {
  const episodes = works.reduce((sum, item) => sum + item.outline.length, 0)
  const seconds = works.reduce(
    (sum, item) => sum + item.shots.reduce((acc, shot) => acc + shot.duration, 0),
    0
  )
  return {
    works: works.length,
    episodes,
    minutes: Math.max(1, Math.round(seconds / 60))
  }
}
