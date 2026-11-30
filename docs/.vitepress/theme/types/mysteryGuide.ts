import type { GameSeries, LocalizedText } from './common'

export type MysteryCategory = 'purple' | 'skateboard' | 'nebula'

export interface RewardEntry {
  name: LocalizedText
}

export interface MysteryLocationItem {
  area: LocalizedText
  run1: RewardEntry
  run2: RewardEntry
  run3: RewardEntry
}

export interface MysterySection {
  id: string
  type: 'mystery'
  category: MysteryCategory
  title: LocalizedText
  items: MysteryLocationItem[]
}

export interface PaRunIds {
  name: number[]
}

export interface PaLocationItem {
  area: LocalizedText
  run1: PaRunIds
  run2: PaRunIds
  run3: PaRunIds
}

export interface PaSection {
  id: string
  type: 'pa'
  category: 'pa' | (string & {})
  title: LocalizedText
  items: PaLocationItem[]
}

export type GuideSection = MysterySection | PaSection

export interface GuideDataPayload {
  series: GameSeries
  data: GuideSection[]
}