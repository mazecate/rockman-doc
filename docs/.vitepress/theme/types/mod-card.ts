import type { LocalizedText, GameSeries } from './common'

export interface ModCardItem {
  no?: number | string | null;
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  effect?: LocalizedText | string | null;
  side_effect?: LocalizedText | string | null;
  address?: string | null;
  image?: string | null;
  memory?: number | string | null;  // 4 代可省略或設為 null
  version?: string | null;          // 例如 'redSun' | 'blueMoon' | 'gregar' | 'falzar'
}

export interface ModCardDataset {
  series?: GameSeries
  data: ModCardItem[]
}