```vue
<template>
  <div class="edit-code-container">
    <div class="remind-box">
      💡 <strong>提示：</strong>在程式零件按住 ZL/ZR 鍵就可以開始輸入壓縮指令。
    </div>

    <div class="search-box">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="搜尋改造碼、效果或缺點..."
        class="search-input"
      />
    </div>

    <div class="table-scroll-wrapper">
      <div class="table-scroll-inner">
        <table class="edit-code-table">
          <thead>
            <tr>
              <th>代碼</th>
              <th>效果</th>
              <th>缺點</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in filteredItems" :key="item.code">
              <td>
                <span class="code-tag">{{ item.code }}</span>
              </td>
              <td>{{ item.effect.zh || '-' }}</td>
              <td>{{ item.demerit.zh || '-' }}</td>
            </tr>
            <tr v-if="filteredItems.length === 0">
              <td colspan="3" class="no-result">沒有找到符合的改造碼</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { CustCodeItem } from '../types'

const props = defineProps<{
  items: CustCodeItem[]
}>()

const searchQuery = ref('')

const filteredItems = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return props.items ?? []

  return (props.items ?? []).filter((item) =>
    item.code.toLowerCase().includes(q) ||
    item.effect.zh.toLowerCase().includes(q) ||
    item.effect.en.toLowerCase().includes(q) ||
    item.effect.ja.toLowerCase().includes(q) ||
    item.demerit.zh.toLowerCase().includes(q) ||
    item.demerit.en.toLowerCase().includes(q) ||
    item.demerit.ja.toLowerCase().includes(q)
  )
})
</script>

<style scoped>
.edit-code-container {
  margin: 1rem 0;
}
.remind-box {
  padding: 10px 14px;
  margin-bottom: 1rem;
  background-color: var(--vp-c-bg-alt);
  border-left: 4px solid var(--vp-c-brand-1);
  border-radius: 4px;
  font-size: 0.95rem;
  color: var(--vp-c-text-1);
}
.search-box {
  margin-bottom: 1rem;
}
.search-input {
  width: 100%;
  padding: 8px 12px;
  font-size: 0.95rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background-color: var(--vp-c-bg-alt);
  color: var(--vp-c-text-1);
}
.table-scroll-wrapper {
  position: relative;
  overflow: hidden;
}
.table-scroll-inner {
  overflow-x: auto;
}
.edit-code-table {
  width: 100%;
  border-collapse: collapse;
  white-space: nowrap;
  margin-top: 0 !important;
}
.edit-code-table th,
.edit-code-table td {
  padding: 10px 14px;
  border-bottom: 1px solid var(--vp-c-divider);
  text-align: left;
}
.edit-code-table th {
  background-color: var(--vp-c-bg-alt);
  font-weight: 600;
}
.code-tag {
  display: inline-block;
  padding: 2px 6px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand);
  border-radius: 4px;
  font-weight: bold;
  font-family: monospace;
  font-size: 0.9rem;
}
.no-result {
  text-align: center;
  color: var(--vp-c-text-2);
  padding: 20px;
}
</style>