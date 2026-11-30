<template>
  <div class="mystery-container">
    <template v-for="section in mysterySections" :key="section.id">
      <section class="mystery-section">
        <h2 v-if="showTitle" class="section-title">
          <span :class="['category-badge', `category-${section.category}`]">
            {{ getCategoryIcon(section.category) }}
          </span>
          {{ section.title.zh || '-' }}
        </h2>

        <div class="table-scroll-wrapper">
          <div class="table-scroll-inner">
            <table class="mystery-table">
              <thead>
                <tr>
                  <th>地區</th>
                  <th>第一周目</th>
                  <th>第二周目</th>
                  <th>第三周目</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in section.items" :key="`${section.id}-${index}`">
                  <td class="area-cell">{{ item.area.zh || '-' }}</td>
                  <td>{{ item.run1.name.zh || '-' }}</td>
                  <td>{{ item.run2.name.zh || '-' }}</td>
                  <td>{{ item.run3.name.zh || '-' }}</td>
                </tr>
                <tr v-if="section.items.length === 0">
                  <td :colspan="4" class="no-result">沒有找到符合的資料</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </template>

    <section v-if="showTitle && paSection" class="mystery-section pa-title-section">
      <h2 class="section-title">
        <span class="category-badge category-pa">🧩</span>
        {{ paSection.title?.zh || 'PA組合' }}
      </h2>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { GuideDataPayload, MysteryCategory, MysterySection, PaSection } from '../types'

const props = withDefaults(
  defineProps<{
    payload: GuideDataPayload
    showTitle?: boolean
  }>(),
  {
    showTitle: true,
  }
)

const mysterySections = computed<MysterySection[]>(() =>
  (props.payload?.data ?? []).filter((s): s is MysterySection => s.type !== 'pa')
)

const paSection = computed<PaSection | undefined>(() =>
  (props.payload?.data ?? []).find((s): s is PaSection => s.type === 'pa')
)

const getCategoryIcon = (category: MysteryCategory) => {
  switch (category) {
    case 'purple':
      return '🟣'
    case 'skateboard':
      return '🛹'
    case 'nebula':
      return '🌌'
    default:
      return '📍'
  }
}
</script>

<style scoped>
.mystery-container {
  margin: 1rem 0;
}

.mystery-section {
  margin-bottom: 2.25rem;
}

.mystery-section:last-child {
  margin-bottom: 0;
}

.pa-title-section {
  margin-top: 2.5rem;
  margin-bottom: 0.75rem;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 0.75rem;
  padding-bottom: 0.4rem;
  /* border-bottom: 1px solid var(--vp-c-divider); */
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.category-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 6px;
  font-size: 0.95rem;
}

.category-purple {
  background-color: rgba(168, 85, 247, 0.15);
}

.category-skateboard {
  background-color: rgba(59, 130, 246, 0.15);
}

.category-nebula {
  background-color: rgba(99, 102, 241, 0.15);
}

.category-pa {
  background-color: rgba(16, 185, 129, 0.15);
}

.table-scroll-wrapper {
  position: relative;
  overflow: hidden;
}

@media (max-width: 767px) {
  .table-scroll-wrapper::before {
    content: '';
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

.mystery-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
  white-space: nowrap;
  margin-top: 0 !important;
}

.mystery-table th,
.mystery-table td {
  padding: 10px 14px;
  border-bottom: 1px solid var(--vp-c-divider);
  text-align: left;
}

.mystery-table th {
  background-color: var(--vp-c-bg-alt);
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.area-cell {
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.no-result {
  color: var(--vp-c-text-2);
  text-align: center;
  font-style: italic;
  padding: 20px;
}
</style>