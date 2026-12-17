<script setup lang="ts">
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import type { ModCardItem, ModCardDataset } from '../types'
// import ImagePopUp from './ImagePopUp.vue'

const props = defineProps<{
  cards: ModCardItem[] | ModCardDataset
}>()

const searchQuery = ref('')
const selectedVersion = ref('all')

const seriesKey = computed(() =>
  Array.isArray(props.cards) ? undefined : props.cards?.series
)

const cardList = computed<ModCardItem[]>(() =>
  Array.isArray(props.cards) ? props.cards : (props.cards?.data ?? [])
)

// exe4 -> 顯示改造位址、隱藏容量
// exe5 / exe6 -> 顯示容量、隱藏改造位址
// 其他或未指定 -> 兩者皆顯示
const showAddress = computed(() => {
  if (seriesKey.value === 'exe4') return true
  if (seriesKey.value === 'exe5' || seriesKey.value === 'exe6') return false
  return true
})

const showMemory = computed(() => {
  if (seriesKey.value === 'exe4') return false
  if (seriesKey.value === 'exe5' || seriesKey.value === 'exe6') return true
  return true
})

const isEmpty = (val: unknown): boolean => {
  if (val === null || val === undefined) return true
  if (typeof val === 'string') return val.trim().length === 0
  return false
}

// 將 <br> / <br/> 統一轉為 \n，並清理每一行前後多餘空白
const normalizeLineBreaks = (val: string): string => {
  return val
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map(line => line.trim())
    .join('\n')
    .trim()
}

const formatText = (val: string | number | null | undefined): string => {
  if (isEmpty(val)) return '-'
  return normalizeLineBreaks(String(val))
}

const formatMemory = (val: string | number | null | undefined): string => {
  if (isEmpty(val)) return '-'
  const str = String(val).trim()
  return str.endsWith('MB') || str.endsWith('mb') ? str : `${str} MB`
}

// 沿用 GameItem.vue 的版本對應與色系 key
const getVersionMeta = (version?: string | null) => {
  const val = (version ?? '').trim().toLowerCase().replace(/[\s_-]+/g, '-')
  switch (val) {
    case '':
    case 'common':
    case 'both':
    case 'all':
    case '共通':
      return { key: 'common', icon: '⚪', label: '共通' }
    case 'exe4-blue-moon':
    case 'exe4-blue':
    case 'blue-moon':
    case 'bluemoon':
    case '藍月':
    case 'exe4-藍月':
      return { key: 'exe4-blue-moon', icon: '🌙', label: 'EXE4 藍月' }
    case 'exe4-red-sun':
    case 'exe4-red':
    case 'red-sun':
    case 'redsun':
    case '紅日':
    case 'exe4-紅日':
      return { key: 'exe4-red-sun', icon: '☀️', label: 'EXE4 紅日' }
    case 'exe4':
      return { key: 'exe4', icon: '🎮', label: 'EXE4' }
    case 'exe5-team-protoman':
    case 'exe5-protoman':
    case 'team-protoman':
    case 'protoman':
    case '布魯斯隊':
      return { key: 'exe5-team-protoman', icon: '🔵', label: 'EXE5 布魯斯隊' }
    case 'exe5-team-colonel':
    case 'exe5-colonel':
    case 'team-colonel':
    case 'colonel':
    case '卡尼爾隊':
      return { key: 'exe5-team-colonel', icon: '🟢', label: 'EXE5 卡尼爾隊' }
    case 'exe5':
      return { key: 'exe5', icon: '🎮', label: 'EXE5' }
    case 'exe6-gregar':
    case 'gregar':
    case '格雷卡':
      return { key: 'exe6-gregar', icon: '🟠', label: 'EXE6 格雷卡' }
    case 'exe6-falzar':
    case 'falzar':
    case '法爾薩':
      return { key: 'exe6-falzar', icon: '🟣', label: 'EXE6 法爾薩' }
    case 'exe6':
      return { key: 'exe6', icon: '🎮', label: 'EXE6' }
    case 'exe3-black':
    case 'exe3black':
      return { key: 'exe3-black', icon: '⚫', label: 'EXE3 Black' }
    case 'exe3':
      return { key: 'exe3', icon: '🎮', label: 'EXE3' }
    case 'exe2':
      return { key: 'exe2', icon: '🎮', label: 'EXE2' }
    case 'exe1':
      return { key: 'exe1', icon: '🎮', label: 'EXE1' }
    default:
      return { key: 'common', icon: '⚪', label: version || '共通' }
  }
}

const VERSION_ORDER = [
  'common',
  'exe1', 'exe2', 'exe3', 'exe3-black',
  'exe4', 'exe4-blue-moon', 'exe4-red-sun',
  'exe5', 'exe5-team-protoman', 'exe5-team-colonel',
  'exe6', 'exe6-gregar', 'exe6-falzar',
]

const availableVersions = computed(() => {
  if (!Array.isArray(cardList.value)) return []
  const map = new Map<string, ReturnType<typeof getVersionMeta>>()
  for (const card of cardList.value) {
    if (!isEmpty(card.version)) {
      const meta = getVersionMeta(card.version)
      if (!map.has(meta.key)) {
        map.set(meta.key, meta)
      }
    }
  }
  return [...map.values()].sort(
    (a, b) => VERSION_ORDER.indexOf(a.key) - VERSION_ORDER.indexOf(b.key)
  )
})

// 透過 VitePress withBase 解析圖片路徑
const resolveImageSrc = (src: string | null | undefined): string => {
  if (isEmpty(src)) return ''
  const raw = String(src).trim()
  if (/^https?:\/\//i.test(raw)) return raw
  const normalized = raw.startsWith('/') ? raw : `/${raw}`
  const base = withBase('/')
  const cleanBase = base.endsWith('/') ? base.slice(0, -1) : base
  if (cleanBase && normalized.startsWith(`${cleanBase}/`)) {
    return normalized
  }
  return withBase(normalized)
}

const filteredCards = computed(() => {
  if (!Array.isArray(cardList.value)) return []

  return cardList.value.filter(card => {
    if (selectedVersion.value !== 'all') {
      const meta = isEmpty(card.version) ? null : getVersionMeta(card.version)
      if (!meta || meta.key !== selectedVersion.value) return false
    }

    let matchQuery = true
    if (searchQuery.value.trim()) {
      const q = searchQuery.value.toLowerCase().trim()
      const eff = typeof card.effect === 'string' ? card.effect : undefined
      const effObj = typeof card.effect === 'object' && card.effect !== null ? card.effect : undefined
      const sideEff = typeof card.side_effect === 'string' ? card.side_effect : undefined
      const sideEffObj = typeof card.side_effect === 'object' && card.side_effect !== null ? card.side_effect : undefined
      const verMeta = !isEmpty(card.version) ? getVersionMeta(card.version) : null

      const fields: Array<string | number | null | undefined> = [
        card.id,
        card.title?.zh,
        card.title?.ja,
        card.title?.en,
        card.description?.zh,
        card.description?.ja,
        card.description?.en,
        eff,
        effObj?.zh,
        effObj?.ja,
        effObj?.en,
        sideEff,
        sideEffObj?.zh,
        sideEffObj?.ja,
        sideEffObj?.en,
        card.address,
        card.memory,
        card.version,
        verMeta?.label,
      ]
      matchQuery = fields.some(f => !isEmpty(f) && String(f).toLowerCase().includes(q))
    }

    return matchQuery
  })
})
</script>

<template>
  <div class="modcard-container" v-if="cardList && cardList.length > 0">
    <!-- 搜尋與版本篩選列 -->
    <div class="filter-bar">
      <div class="search-input-container">
        <span class="search-icon" aria-hidden="true">🔍</span>
        <input
          type="text"
          v-model="searchQuery"
          placeholder="搜尋編號、卡名（中/英/日）、說明或改造位址..."
          class="search-input"
        />
        <button
          v-if="searchQuery"
          type="button"
          @click="searchQuery = ''"
          class="clear-btn"
          title="清除搜尋"
        >
          ✕
        </button>
      </div>

      <div v-if="availableVersions.length > 0" class="select-wrapper">
        <select v-model="selectedVersion" class="version-select">
          <option value="all">全部版本</option>
          <option v-for="ver in availableVersions" :key="ver.key" :value="ver.key">
            {{ ver.icon }} {{ ver.label }}
          </option>
        </select>
      </div>
    </div>

    <div class="search-count" v-if="searchQuery || selectedVersion !== 'all'">
      找到 {{ filteredCards.length }} 筆符合的改造卡
    </div>

    <!-- 改造卡資料表格 -->
    <div class="table-scroll-wrapper" v-if="filteredCards.length > 0">
      <div class="table-wrapper">
        <table class="modcard-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>名稱</th>
              <th>說明</th>
              <!-- 暫時註解效果欄位（與說明內容相同），日後需要可取消註解：
              <th>效果</th>
              -->
              <th>副作用</th>
              <th v-if="showMemory">容量</th>
              <th v-if="showAddress">改造位址</th>
              <th>版本限定</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(card, idx) in filteredCards" :key="card.id ?? idx">
              <td class="mono-cell">{{ formatText(card.id) }}</td>
              <td class="title-cell">
                <ImagePopUp
                  v-if="resolveImageSrc(card.image)"
                  :src="resolveImageSrc(card.image)"
                  :alt="formatText(card.title?.zh || card.title?.ja || card.title?.en || card.id)"
                >
                  <span class="img-hint" title="點擊檢視圖片">🖼️</span>&nbsp;
                  <span class="zh-title">{{ formatText(card.title?.zh) }}</span>
                </ImagePopUp>
                <span v-else class="zh-title">{{ formatText(card.title?.zh) }}</span>

                <!-- <div class="sub-titles" v-if="!isEmpty(card.title?.ja) || !isEmpty(card.title?.en)">
                  <span v-if="!isEmpty(card.title?.ja)">{{ card.title?.ja }}</span>
                  <span v-if="!isEmpty(card.title?.ja) && !isEmpty(card.title?.en)"> / </span>
                  <span v-if="!isEmpty(card.title?.en)">{{ card.title?.en }}</span>
                </div> -->
              </td>
              <td class="text-cell desc-cell">
                {{ formatText(card.description?.zh || card.description?.ja || card.description?.en) }}
              </td>
              <!-- 暫時註解效果欄位資料：
              <td class="text-cell">
                {{
                  formatText(
                    typeof card.effect === 'string'
                      ? card.effect
                      : (card.effect?.zh || card.effect?.ja || card.effect?.en)
                  )
                }}
              </td>
              -->
              <td class="text-cell">
                {{
                  formatText(
                    typeof card.side_effect === 'string'
                      ? card.side_effect
                      : (card.side_effect?.zh || card.side_effect?.ja || card.side_effect?.en)
                  )
                }}
              </td>
              <td v-if="showMemory" class="mono-cell">{{ formatMemory(card.memory) }}</td>
              <td v-if="showAddress" class="mono-cell">{{ formatText(card.address) }}</td>
              <td>
                <template v-if="!isEmpty(card.version)">
                  <span
                    v-for="(meta, mIdx) in [getVersionMeta(card.version)]"
                    :key="mIdx"
                    :class="['version-badge', `version-${meta.key}`]"
                  >
                    <span class="version-icon">{{ meta.icon }}</span>
                    {{ meta.label }}
                  </span>
                </template>
                <span v-else>-</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-else class="no-result">
      <p>沒有找到符合條件的改造卡資料 🥲</p>
    </div>
  </div>
</template>

<style scoped>
.modcard-container {
  margin: 1.5rem 0;
  font-family: var(--vp-font-family-base);
}

.filter-bar {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
}

.search-input-container {
  position: relative;
  display: flex;
  align-items: center;
  flex-grow: 1;
}

.search-icon {
  position: absolute;
  left: 14px;
  font-size: 0.95rem;
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 10px 14px 10px 40px;
  font-size: 0.95rem;
  border-radius: 8px;
  background-color: var(--vp-c-bg-alt);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.clear-btn {
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  font-size: 0.9rem;
  color: var(--vp-c-text-3);
  cursor: pointer;
  padding: 4px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.clear-btn:hover {
  color: var(--vp-c-text-1);
  background-color: var(--vp-c-bg-soft);
}

.select-wrapper {
  flex-shrink: 0;
}

.version-select {
  height: 100%;
  padding: 10px 14px;
  font-size: 0.95rem;
  border-radius: 8px;
  background-color: var(--vp-c-bg-alt);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.search-input:focus,
.version-select:focus {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 0 0 2px var(--vp-c-brand-soft);
}

.search-count {
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
  margin-bottom: 12px;
  padding-left: 4px;
}

.table-scroll-wrapper {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
}

@media (max-width: 767px) {
  .table-scroll-wrapper::before {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 20px;
    height: 100%;
    pointer-events: none;
    z-index: 2;
    box-shadow: inset -15px 0 15px -10px rgba(176, 161, 161, 0.15);
  }
}

.table-wrapper {
  overflow-x: auto;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}

.modcard-table {
  width: 100%;
  min-width: 100%;
  border-collapse: collapse;
  margin: 0 !important;
  font-size: 0.9rem;
  background-color: var(--vp-c-bg-alt);
}

.modcard-table th,
.modcard-table td {
  padding: 10px 12px;
  border-bottom: 1px solid var(--vp-c-divider);
  text-align: left;
  vertical-align: top;
}

.modcard-table tbody tr:last-child td {
  border-bottom: none;
}

.modcard-table th {
  background-color: var(--vp-c-bg-soft);
  font-weight: 600;
  white-space: nowrap;
}

.mono-cell {
  font-family: var(--vp-font-family-mono);
  white-space: nowrap;
}

.title-cell {
  min-width: 140px;
}

.zh-title {
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.img-hint {
  margin-left: 4px;
  font-size: 0.8rem;
}

.sub-titles {
  font-size: 0.78rem;
  color: var(--vp-c-text-2);
  margin-top: 2px;
}

.text-cell {
  min-width: 150px;
  line-height: 1.5;
  white-space: pre-line;
}

.desc-cell {
  width: 100%;
  min-width: 200px;
}

/* 沿用 GameItem.vue 的 version badge 樣式與色系 */
.version-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.85rem;
  font-weight: bold;
  white-space: nowrap;
}

.version-icon {
  font-size: 0.85rem;
}

.version-common,
.version-exe1,
.version-exe2,
.version-exe3,
.version-exe4,
.version-exe5,
.version-exe6 {
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
}

.version-exe3-black { background-color: rgba(31, 41, 55, 0.15); color: #374151; }
.version-exe4-blue-moon { background-color: rgba(59, 130, 246, 0.15); color: #3b82f6; }
.version-exe4-red-sun { background-color: rgba(239, 68, 68, 0.15); color: #ef4444; }
.version-exe5-team-protoman { background-color: rgba(14, 165, 233, 0.15); color: #0284c7; }
.version-exe5-team-colonel { background-color: rgba(22, 163, 74, 0.15); color: #16a34a; }
.version-exe6-gregar { background-color: rgba(249, 115, 22, 0.15); color: #ea580c; }
.version-exe6-falzar { background-color: rgba(139, 92, 246, 0.15); color: #7c3aed; }

.no-result {
  text-align: center;
  padding: 40px 0;
  color: var(--vp-c-text-2);
  font-size: 1rem;
  background-color: var(--vp-c-bg-alt);
  border: 1px dashed var(--vp-c-divider);
  border-radius: 8px;
}

@media (max-width: 640px) {
  .filter-bar {
    flex-direction: column;
  }

  .desc-cell {
    width: auto;
  }
}
</style>
