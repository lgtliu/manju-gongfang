export type GenreId = 'urban' | 'ancient' | 'mystery' | 'campus' | 'apocalypse' | 'xianxia'

export type StyleId = 'anime' | 'ink' | 'korean' | 'cg' | 'mono'

export interface GenreOption {
  id: GenreId
  name: string
  tagline: string
  from: string
  to: string
}

export interface StyleOption {
  id: StyleId
  name: string
  desc: string
}

export interface Character {
  id: string
  name: string
  role: string
  bio: string
}

export interface EpisodeOutline {
  index: number
  title: string
  summary: string
  hook: string
}

export interface Shot {
  id: string
  no: string
  shotSize: string
  camera: string
  description: string
  dialogue: string
  duration: number
}

export interface DramaWork {
  id: string
  title: string
  genre: GenreId
  style: StyleId
  lead: string
  logline: string
  episodes: number
  characters: Character[]
  outline: EpisodeOutline[]
  shots: Shot[]
  createdAt: number
  stage: number
  saved: boolean
}

export interface DramaSetting {
  title: string
  genre: GenreId
  style: StyleId
  lead: string
  logline: string
  episodes: number
}
