export type GameVersion = 'white' | 'black'

export interface LevelConfig {
  target: number
  reward: string
  tagClass: string
}

export interface ModeConfig {
  id: string
  name: string
  isTransform?: boolean
  versions: GameVersion[]
  levels: Record<string, LevelConfig>
}

export interface SeriesStyleJson {
  series: string
  arr: ModeConfig[]
}

export interface ModeState {
  enabled: boolean
  levels: Record<string, number>
}

export type VersionState = Record<string, ModeState>
export type AppState = Record<GameVersion, VersionState>