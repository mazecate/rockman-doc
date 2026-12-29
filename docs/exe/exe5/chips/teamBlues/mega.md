---
title: EXE5 布魯斯小隊MEGA晶片圖鑑
aside: false
---

# EXE5 布魯斯小隊MEGA晶片圖鑑

<script setup>
  import chipsData from '@/data/exe5/chips/teamBluesMegaChips.json'
</script>

<ClientOnly>
  <ChipTable :chips="chipsData.data" />
</ClientOnly>