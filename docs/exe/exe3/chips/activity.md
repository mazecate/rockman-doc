---
title: EXE 3 通訊晶片圖鑑
aside: false
---

# EXE 3 通訊晶片圖鑑

<script setup>
  import chipsData from '@/data/exe3/chips/activityChip.json'
</script>

<ClientOnly>
  <ChipTable :chips="chipsData" />
</ClientOnly>