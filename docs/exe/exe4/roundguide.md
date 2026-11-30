---
title: EXE 4 神秘資料與 PA 組合
aside: false
outline: [2, 4]
---

# 洛克人EXE4 神秘資料與 PA 組合

<script setup>
import { computed } from 'vue'
// import MysteryGuideView from '../components/MysteryGuideView.vue'
// import PaTable from '../components/PaTable.vue'
import exe4MysteryGuide from '@/data/exe4/mysteryGuide.json'
import paData from '@/data/exe4/paData.json'

const paSection = computed(() =>
  exe4MysteryGuide.data?.find((s) => s.type === 'pa')
)

const getPaItemsByRun = (runKey) => {
  const items = paSection.value?.items ?? []
  const ids = items.flatMap((item) => item?.[runKey]?.name ?? [])
  const uniqueIds = Array.from(new Set(ids))
  const orderMap = new Map(uniqueIds.map((no, idx) => [no, idx]))

  return (paData ?? [])
    .filter((item) => orderMap.has(item.no))
    .sort((a, b) => (orderMap.get(a.no) ?? 0) - (orderMap.get(b.no) ?? 0))
}

const run1PaItems = computed(() => getPaItemsByRun('run1'))
const run2PaItems = computed(() => getPaItemsByRun('run2'))
</script>


<ClientOnly>
  <MysteryTable :payload="exe4MysteryGuide" />
  <h3>1周目</h3>
  <PaTable :items="run1PaItems" :show-search-bar="false" />

  <h3>2周目</h3>
  <PaTable :items="run2PaItems" :show-search-bar="false" />
</ClientOnly>