<script setup lang="ts">
import { ref, reactive, computed, onMounted, watch } from 'vue'
import type {
  GameVersion,
  ModeConfig,
  ModeState,
  AppState
} from '../types'

const props = withDefaults(
  defineProps<{
    modes: ModeConfig[]
    series?: string
  }>(),
  {
    series: 'exe3'
  }
)

const modeConfigs = computed<ModeConfig[]>(() => props.modes ?? [])
const storageKey = computed(() => `${props.series}_style_counter_vp_v1`)

function createDefaultState(): AppState {
  const state: AppState = { white: {}, black: {} }
  ;(['white', 'black'] as GameVersion[]).forEach((ver) => {
    modeConfigs.value.forEach((mode) => {
      if (mode.versions.includes(ver)) {
        const levels: Record<string, number> = {}
        Object.keys(mode.levels).forEach((lv) => {
          levels[lv] = 0
        })
        state[ver][mode.id] = {
          enabled: false,
          levels
        }
      }
    })
  })
  return state
}

const currentVersion = ref<GameVersion>('white')
const fileInputRef = ref<HTMLInputElement | null>(null)
const jsonText = ref<string>('')

const appState = reactive<AppState>(createDefaultState())

const visibleModes = computed(() =>
  modeConfigs.value.filter((mode) => mode.versions.includes(currentVersion.value))
)

const isTransformEnabled = computed(
  () => Boolean(appState[currentVersion.value]?.transform?.enabled)
)

function ensureModeState(ver: GameVersion, mode: ModeConfig): ModeState {
  if (!appState[ver][mode.id]) {
    const levels: Record<string, number> = {}
    Object.keys(mode.levels).forEach((lv) => {
      levels[lv] = 0
    })
    appState[ver][mode.id] = { enabled: false, levels }
  }
  Object.keys(mode.levels).forEach((lv) => {
    if (typeof appState[ver][mode.id].levels[lv] !== 'number') {
      appState[ver][mode.id].levels[lv] = 0
    }
  })
  return appState[ver][mode.id]
}

function getLevelValue(mode: ModeConfig, lv: string): number {
  return appState[currentVersion.value]?.[mode.id]?.levels?.[lv] ?? 0
}

function getLevelPercent(mode: ModeConfig, lv: string): number {
  const target = mode.levels[lv]?.target || 1
  const val = getLevelValue(mode, lv)
  return Math.min(100, Math.round((val / target) * 100))
}

function isRowDisabled(mode: ModeConfig): boolean {
  if (mode.isTransform) {
    return !isTransformEnabled.value
  }
  return isTransformEnabled.value
}

function getModeStatus(mode: ModeConfig): 'completed' | 'in-progress' | 'incomplete' {
  const lvKeys = Object.keys(mode.levels)
  let allCompleted = true
  let hasAnyProgress = false

  for (const lv of lvKeys) {
    const val = getLevelValue(mode, lv)
    const target = mode.levels[lv].target
    if (val > 0) hasAnyProgress = true
    if (val < target) allCompleted = false
  }

  if (allCompleted) return 'completed'
  if (hasAnyProgress) return 'in-progress'
  return 'incomplete'
}

function syncJsonText() {
  jsonText.value = JSON.stringify(appState, null, 2)
}

function saveToStorage() {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(storageKey.value, JSON.stringify(appState))
}

function mergeIncomingState(incoming: unknown) {
  const fresh = createDefaultState()
  if (incoming && typeof incoming === 'object') {
    const src = incoming as Partial<Record<GameVersion, Record<string, any>>>
    ;(['white', 'black'] as GameVersion[]).forEach((ver) => {
      if (src[ver] && typeof src[ver] === 'object') {
        modeConfigs.value.forEach((mode) => {
          if (mode.versions.includes(ver) && src[ver]?.[mode.id]) {
            const rawMode = src[ver][mode.id]
            if (typeof rawMode.enabled === 'boolean') {
              fresh[ver][mode.id].enabled = rawMode.enabled
            }
            const rawLevels =
              rawMode.levels && typeof rawMode.levels === 'object' ? rawMode.levels : rawMode
            Object.keys(mode.levels).forEach((lv) => {
              if (typeof rawLevels[lv] === 'number' && !Number.isNaN(rawLevels[lv])) {
                fresh[ver][mode.id].levels[lv] = Math.max(0, Math.floor(rawLevels[lv]))
              }
            })
          }
        })
      }
    })
  }
  ;(['white', 'black'] as GameVersion[]).forEach((ver) => {
    appState[ver] = fresh[ver]
  })
}

function loadFromStorage() {
  if (typeof window === 'undefined') return
  const saved = window.localStorage.getItem(storageKey.value)
  if (!saved) {
    syncJsonText()
    return
  }
  try {
    mergeIncomingState(JSON.parse(saved))
  } catch {
    mergeIncomingState(createDefaultState())
  }
  syncJsonText()
}

function onTransformToggle(event: Event) {
  const checked = (event.target as HTMLInputElement).checked
  const transformCfg = modeConfigs.value.find((m) => m.id === 'transform')
  if (!transformCfg) return
  const modeState = ensureModeState(currentVersion.value, transformCfg)
  modeState.enabled = checked
  saveToStorage()
  syncJsonText()
}

function resetTransform() {
  if (!isTransformEnabled.value) return
  const verLabel = currentVersion.value === 'white' ? '白版' : '黑版'
  if (typeof window !== 'undefined' && !window.confirm(`確定要重置【${verLabel}】的型態轉換計數與狀態嗎？`)) {
    return
  }
  const transformCfg = modeConfigs.value.find((m) => m.id === 'transform')
  if (!transformCfg) return
  appState[currentVersion.value].transform = {
    enabled: false,
    levels: { LV1: 0 }
  }
  ensureModeState(currentVersion.value, transformCfg)
  saveToStorage()
  syncJsonText()
}

function changeLevelCount(mode: ModeConfig, lv: string, delta: number) {
  if (isRowDisabled(mode)) return
  const modeState = ensureModeState(currentVersion.value, mode)
  const nextVal = Math.max(0, (modeState.levels[lv] ?? 0) + delta)
  modeState.levels[lv] = nextVal
  saveToStorage()
  syncJsonText()
}

function onLevelInput(mode: ModeConfig, lv: string, event: Event) {
  if (isRowDisabled(mode)) return
  const raw = parseInt((event.target as HTMLInputElement).value, 10)
  const nextVal = Number.isNaN(raw) || raw < 0 ? 0 : raw
  const modeState = ensureModeState(currentVersion.value, mode)
  modeState.levels[lv] = nextVal
  saveToStorage()
  syncJsonText()
}

function completeLevel(mode: ModeConfig, lv: string) {
  if (isRowDisabled(mode)) return
  const target = mode.levels[lv]?.target
  if (typeof target !== 'number') return
  const modeState = ensureModeState(currentVersion.value, mode)
  if ((modeState.levels[lv] ?? 0) >= target) return
  modeState.levels[lv] = target
  saveToStorage()
  syncJsonText()
}

function resetLevel(mode: ModeConfig, lv: string) {
  if (isRowDisabled(mode)) return
  const modeState = ensureModeState(currentVersion.value, mode)
  if ((modeState.levels[lv] ?? 0) === 0) return
  modeState.levels[lv] = 0
  saveToStorage()
  syncJsonText()
}

function completeModeGroup(mode: ModeConfig) {
  if (mode.isTransform || isTransformEnabled.value) return
  const modeState = ensureModeState(currentVersion.value, mode)
  const lvKeys = Object.keys(mode.levels)
  const alreadyDone = lvKeys.every((lv) => (modeState.levels[lv] ?? 0) >= mode.levels[lv].target)
  if (alreadyDone) return

  lvKeys.forEach((lv) => {
    modeState.levels[lv] = mode.levels[lv].target
  })
  saveToStorage()
  syncJsonText()
}

function handleSaveClick() {
  saveToStorage()
  syncJsonText()
  if (typeof window !== 'undefined') {
    window.alert('黑白版所有型態記錄已成功儲存至 Local Storage！')
  }
}

function handleResetAll() {
  const verLabel = currentVersion.value === 'white' ? '白版' : '黑版'
  if (typeof window !== 'undefined' && !window.confirm(`確定要重置【${verLabel}】的所有進度嗎？`)) {
    return
  }
  modeConfigs.value.forEach((mode) => {
    if (mode.versions.includes(currentVersion.value)) {
      const modeState = ensureModeState(currentVersion.value, mode)
      modeState.enabled = false
      Object.keys(mode.levels).forEach((lv) => {
        modeState.levels[lv] = 0
      })
    }
  })
  saveToStorage()
  syncJsonText()
}

function exportJsonFile() {
  if (typeof window === 'undefined') return
  const payload = JSON.stringify(appState, null, 2)
  const blob = new Blob([payload], { type: 'application/json' })
  const url = window.URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `${props.series || 'exe3'}_style_counter_${new Date().toISOString().slice(0, 10)}.json`
  document.body.appendChild(anchor)
  anchor.click()
  document.body.removeChild(anchor)
  window.URL.revokeObjectURL(url)
}

function triggerFileImport() {
  fileInputRef.value?.click()
}

function onFileSelected(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(String(e.target?.result ?? ''))
      mergeIncomingState(parsed)
      saveToStorage()
      syncJsonText()
      if (typeof window !== 'undefined') {
        window.alert('成功從上傳的 .json 檔案還原進度資料！')
      }
    } catch (err: any) {
      if (typeof window !== 'undefined') {
        window.alert(`讀取檔案失敗：JSON 格式不正確或檔案損毀！\n錯誤: ${err?.message || err}`)
      }
    }
    input.value = ''
  }
  reader.readAsText(file)
}

function restoreFromJsonText() {
  const trimmed = jsonText.value.trim()
  if (!trimmed) {
    if (typeof window !== 'undefined') {
      window.alert('請先在文字框中貼上有效的 JSON 字串！')
    }
    return
  }
  try {
    const parsed = JSON.parse(trimmed)
    mergeIncomingState(parsed)
    saveToStorage()
    syncJsonText()
    if (typeof window !== 'undefined') {
      window.alert('已成功從文字框 JSON 復原黑白版進度數據！')
    }
  } catch (err: any) {
    if (typeof window !== 'undefined') {
      window.alert(`JSON 解析失敗，請檢查格式是否正確！\n錯誤: ${err?.message || err}`)
    }
  }
}

async function copyJsonText() {
  syncJsonText()
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(jsonText.value)
    if (typeof window !== 'undefined') {
      window.alert('JSON 字串已複製到剪貼簿！')
    }
  }
}

watch(
  () => props.modes,
  () => {
    mergeIncomingState(createDefaultState())
    loadFromStorage()
  }
)

watch(currentVersion, () => {
  syncJsonText()
})

onMounted(() => {
  loadFromStorage()
})
</script>

<template>
  <div class="style-counter-wrapper">
    <div class="toolbar-panel">
      <div class="toolbar-top">
        <span class="toolbar-heading">洛克人EXE3 型態解鎖計數器</span>
        <div class="toolbar-actions">
          <button type="button" class="btn-primary-soft" @click="handleSaveClick">儲存紀錄</button>
          <button type="button" class="btn-danger-soft" @click="handleResetAll">重置全部</button>
        </div>
      </div>

      <div class="version-tabs" role="tablist" aria-label="遊戲版本切換">
        <button
          type="button"
          class="version-tab"
          :class="{ active: currentVersion === 'white' }"
          @click="currentVersion = 'white'"
        >
          白版 (White)
        </button>
        <button
          type="button"
          class="version-tab"
          :class="{ active: currentVersion === 'black' }"
          @click="currentVersion = 'black'"
        >
          黑版 (Black)
        </button>
      </div>
    </div>

    <div class="modes-grid">
      <div
        v-for="mode in visibleModes"
        :key="mode.id"
        class="mode-card"
        :class="{
          'is-transform': mode.isTransform,
          'is-completed': !mode.isTransform && getModeStatus(mode) === 'completed',
          'is-locked': !mode.isTransform && isTransformEnabled
        }"
      >
        <div class="mode-header">
          <span class="mode-title" :class="{ 'is-transform-title': mode.isTransform }">
            {{ mode.name }}
          </span>

          <div v-if="mode.isTransform" class="mode-controls">
            <label class="switch-control">
              <input
                type="checkbox"
                :checked="isTransformEnabled"
                @change="onTransformToggle"
              />
              <span>進行轉換</span>
            </label>
            <button
              type="button"
              class="btn-mini-danger"
              :disabled="!isTransformEnabled"
              @click="resetTransform"
            >
              重置
            </button>
          </div>

          <div v-else class="mode-controls">
            <button
              type="button"
              class="btn-mini-brand"
              :disabled="isTransformEnabled || getModeStatus(mode) === 'completed'"
              @click="completeModeGroup(mode)"
            >
              整組完成
            </button>
            <span
              class="status-pill"
              :class="{
                'status-done': getModeStatus(mode) === 'completed',
                'status-progress': getModeStatus(mode) === 'in-progress',
                'status-todo': getModeStatus(mode) === 'incomplete'
              }"
            >
              {{
                getModeStatus(mode) === 'completed'
                  ? '已完成'
                  : getModeStatus(mode) === 'in-progress'
                    ? '進行中'
                    : '未完成'
              }}
            </span>
          </div>
        </div>

        <div class="mode-body">
          <div
            v-for="(item, lv) in mode.levels"
            :key="lv"
            class="level-row"
            :class="{ 'is-disabled': isRowDisabled(mode) }"
          >
            <div class="level-row-inner">
              <div class="level-meta">
                <div class="level-info">
                  <span v-if="!mode.isTransform" class="lv-label">{{ lv }}</span>
                  <span class="target-count">({{ item.target }}場)</span>
                </div>
                <span class="reward-tag" :class="item.tagClass">{{ item.reward }}</span>
              </div>

              <div class="level-actions">
                <div class="action-pair">
                  <button
                    type="button"
                    class="btn-done-lv"
                    title="完成此級"
                    :disabled="isRowDisabled(mode)"
                    @click="completeLevel(mode, String(lv))"
                  >
                    ✓
                  </button>
                  <button
                    type="button"
                    class="btn-clear-lv"
                    title="重置/未完成"
                    :disabled="isRowDisabled(mode)"
                    @click="resetLevel(mode, String(lv))"
                  >
                    ✕
                  </button>
                </div>

                <div class="step-box">
                  <button
                    type="button"
                    class="btn-step"
                    :disabled="isRowDisabled(mode)"
                    @click="changeLevelCount(mode, String(lv), -1)"
                  >
                    -1
                  </button>
                  <input
                    type="number"
                    class="num-input"
                    min="0"
                    :value="getLevelValue(mode, String(lv))"
                    :disabled="isRowDisabled(mode)"
                    @input="onLevelInput(mode, String(lv), $event)"
                    @change="onLevelInput(mode, String(lv), $event)"
                  />
                  <button
                    type="button"
                    class="btn-step btn-step-plus"
                    :disabled="isRowDisabled(mode)"
                    @click="changeLevelCount(mode, String(lv), 1)"
                  >
                    +1
                  </button>
                </div>
              </div>
            </div>

            <div class="bar-track">
              <div
                class="bar-fill"
                :class="{ 'is-max': getLevelPercent(mode, String(lv)) >= 100 }"
                :style="{ width: `${getLevelPercent(mode, String(lv))}%` }"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="json-panel">
      <div class="json-panel-head">
        <span class="json-panel-title">JSON 資料管理與備份</span>
        <div class="json-panel-btns">
          <button type="button" class="btn-outline-vp" @click="exportJsonFile">
            匯出 .json 檔案
          </button>
          <input
            ref="fileInputRef"
            type="file"
            accept=".json"
            class="file-hidden"
            @change="onFileSelected"
          />
          <button type="button" class="btn-outline-vp" @click="triggerFileImport">
            上傳 .json 還原
          </button>
        </div>
      </div>

      <div class="json-panel-body">
        <label class="json-hint">可在此貼上 JSON 字串進行資料復原：</label>
        <textarea
          v-model="jsonText"
          class="json-box"
          rows="8"
          placeholder="JSON 數據載入中..."
        ></textarea>

        <div class="json-panel-foot">
          <button type="button" class="btn-outline-vp" @click="copyJsonText">
            複製 JSON 字串
          </button>
          <button type="button" class="btn-primary-soft" @click="restoreFromJsonText">
            從文字框 JSON 復原進度
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.style-counter-wrapper {
  margin: 1rem 0;
  color: var(--vp-c-text-1);
}

.toolbar-panel {
  background-color: var(--vp-c-bg-alt);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 0.75rem 0.9rem;
  margin-bottom: 1rem;
}

.toolbar-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  margin-bottom: 0.7rem;
}

.toolbar-heading {
  font-weight: 700;
  font-size: 0.98rem;
  color: var(--vp-c-text-1);
}

.toolbar-actions {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.version-tabs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
}

.version-tab {
  padding: 0.45rem 0.75rem;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, border-color 0.2s;
}

.version-tab.active {
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-brand);
  border-color: var(--vp-c-brand);
}

.modes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(285px, 1fr));
  gap: 0.9rem;
}

.mode-card {
  background-color: var(--vp-c-bg-alt);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
}

.mode-card.is-transform {
  border-color: #eab308;
}

.mode-card.is-completed {
  border-color: #22c55e;
}

.mode-card.is-locked {
  opacity: 0.55;
}

.mode-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.4rem;
  padding: 0.75rem 0.85rem 0.45rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.mode-title {
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--vp-c-text-1);
}

.is-transform-title {
  color: #eab308;
}

.mode-controls {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.switch-control {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
  cursor: pointer;
}

.status-pill {
  padding: 2px 7px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 700;
}

.status-todo {
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-divider);
}

.status-progress {
  background-color: rgba(234, 179, 8, 0.16);
  color: #eab308;
}

.status-done {
  background-color: rgba(34, 197, 94, 0.16);
  color: #22c55e;
}

.mode-body {
  padding: 0.65rem 0.85rem 0.75rem;
}

.level-row {
  padding-bottom: 0.6rem;
  margin-bottom: 0.65rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.level-row:last-child {
  padding-bottom: 0.15rem;
  margin-bottom: 0;
  border-bottom: none;
}

.level-row.is-disabled {
  opacity: 0.5;
}

.level-row-inner {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  margin-bottom: 0.4rem;
}

.level-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  gap: 0.4rem;
}

.level-info {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}

.lv-label {
  font-weight: 700;
  font-size: 0.88rem;
  color: var(--vp-c-text-1);
}

.target-count {
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
}

.reward-tag {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.78rem;
  font-weight: 700;
}

.tag-red {
  background-color: rgba(239, 68, 68, 0.15);
  color: #ef4444;
}

.tag-blue {
  background-color: rgba(59, 130, 246, 0.15);
  color: #3b82f6;
}

.tag-yellow {
  background-color: rgba(234, 179, 8, 0.15);
  color: #eab308;
}

.tag-green {
  background-color: rgba(34, 197, 94, 0.15);
  color: #22c55e;
}

.tag-pink {
  background-color: rgba(236, 72, 153, 0.15);
  color: #ec4899;
}

.tag-white {
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-divider);
}

.tag-black {
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-divider);
}

.tag-purple {
  background-color: rgba(139, 92, 246, 0.15);
  color: #8b5cf6;
}

.level-actions {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  gap: 0.45rem;
}

.action-pair {
  display: inline-flex;
}

.btn-done-lv,
.btn-clear-lv {
  padding: 0.2rem 0.5rem;
  font-size: 0.8rem;
  font-weight: 700;
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  cursor: pointer;
}

.btn-done-lv {
  color: #22c55e;
  border-radius: 5px 0 0 5px;
}

.btn-clear-lv {
  color: #ef4444;
  border-left: none;
  border-radius: 0 5px 5px 0;
}

.step-box {
  display: inline-flex;
  align-items: center;
}

.btn-step {
  padding: 0.2rem 0.55rem;
  font-size: 0.8rem;
  font-weight: 600;
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-divider);
  cursor: pointer;
}

.btn-step:first-child {
  border-radius: 5px 0 0 5px;
}

.btn-step-plus {
  color: var(--vp-c-brand);
  border-color: var(--vp-c-brand);
  border-radius: 0 5px 5px 0;
}

.num-input {
  width: 56px;
  padding: 0.2rem;
  font-size: 0.82rem;
  text-align: center;
  background-color: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-divider);
  border-left: none;
  border-right: none;
}

.bar-track {
  width: 100%;
  height: 7px;
  border-radius: 4px;
  background-color: var(--vp-c-bg-soft);
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background-color: #22c55e;
  transition: width 0.2s ease;
}

.bar-fill.is-max {
  background-color: var(--vp-c-brand);
}

.btn-primary-soft {
  padding: 0.3rem 0.7rem;
  border-radius: 6px;
  border: 1px solid var(--vp-c-brand);
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-brand);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-danger-soft {
  padding: 0.3rem 0.7rem;
  border-radius: 6px;
  border: 1px solid rgba(239, 68, 68, 0.45);
  background-color: rgba(239, 68, 68, 0.12);
  color: #ef4444;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-mini-brand {
  padding: 0.18rem 0.48rem;
  border-radius: 5px;
  border: 1px solid var(--vp-c-brand);
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-brand);
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-mini-danger {
  padding: 0.18rem 0.48rem;
  border-radius: 5px;
  border: 1px solid rgba(239, 68, 68, 0.45);
  background-color: rgba(239, 68, 68, 0.12);
  color: #ef4444;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-outline-vp {
  padding: 0.28rem 0.65rem;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}

.json-panel {
  margin-top: 1.25rem;
  background-color: var(--vp-c-bg-alt);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  overflow: hidden;
}

.json-panel-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0.65rem 0.9rem;
  border-bottom: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
}

.json-panel-title {
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--vp-c-text-1);
}

.json-panel-btns {
  display: flex;
  gap: 0.45rem;
}

.file-hidden {
  display: none;
}

.json-panel-body {
  padding: 0.9rem;
}

.json-hint {
  display: block;
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
  margin-bottom: 0.45rem;
}

.json-box {
  width: 100%;
  padding: 0.65rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.82rem;
  color: var(--vp-c-text-1);
  background-color: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  box-sizing: border-box;
}

.json-panel-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.7rem;
}

button:disabled,
input:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

@media (max-width: 450px) {
  .toolbar-actions {
    width: 100%;
  }
  .toolbar-actions button {
    flex: 1;
  }
  .level-row-inner {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }
  .level-actions {
    width: 100%;
    justify-content: flex-start;
  }
}
</style>