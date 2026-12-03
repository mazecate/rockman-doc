<template>
  <div class="error-code-container">
    <div class="search-box">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="搜尋錯誤編號或代碼..."
        class="search-input"
      />
    </div>

    <div class="table-scroll-wrapper">
      <div class="table-scroll-inner">
        <table class="error-code-table">
          <thead>
            <tr>
              <th>錯誤編號</th>
              <th>代碼</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in filteredItems" :key="item.errorNo">
              <td>
                <span class="error-no-badge">{{ item.errorNo }}</span>
              </td>
              <td>
                <span class="code-tag">{{ item.code }}</span>
              </td>
            </tr>
            <tr v-if="filteredItems.length === 0">
              <td colspan="2" class="no-result">沒有找到符合的錯誤碼</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { ErrorCodeItem } from '../types'

const props = defineProps<{
  items: ErrorCodeItem[]
}>()

const searchQuery = ref('')

const filteredItems = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return props.items ?? []

  return (props.items ?? []).filter(
    (item) =>
      item.errorNo.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q)
  )
})
</script>

<style scoped>
.error-code-container {
  margin: 1rem 0;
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
  outline: none;
  transition: border-color 0.2s;
}
.table-scroll-wrapper {
  position: relative;
  overflow: hidden;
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
.table-scroll-inner {
  overflow-x: auto;
}
.error-code-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
  white-space: nowrap;
  margin-top: 0 !important;
}
.error-code-table th,
.error-code-table td {
  padding: 10px 14px;
  border-bottom: 1px solid var(--vp-c-divider);
  text-align: left;
}
.error-code-table th {
  background-color: var(--vp-c-bg-alt);
  font-weight: 600;
}
.error-no-badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: bold;
  font-family: monospace;
  background-color: var(--vp-c-bg-alt);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-divider);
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
  font-style: italic;
  color: var(--vp-c-text-2);
  padding: 20px;
}
</style>