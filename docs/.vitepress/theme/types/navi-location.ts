import type { LocalizedText } from './common'

export type NaviVersionType = 'V1' | 'V2' | 'V3' | 'EX' | 'SP' | 'FZ' | 'DS' | 'XX' | 'GS';

export interface NaviLocationDetail {
  versionType: NaviVersionType
  location: string
  locationImage?: string
  locationEn?: string
  locationJp?: string
  isRandom: boolean
  note?: string
}

export interface NaviLocation {
  name: string
  nameEn?: string
  nameJp?: string
  gameVersion?: string
  locations: NaviLocationDetail[]
}