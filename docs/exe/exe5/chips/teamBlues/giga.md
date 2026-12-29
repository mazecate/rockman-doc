---
title: EXE 5 布魯斯小隊GIGA晶片圖鑑
aside: false
---

# EXE 5 布魯斯小隊GIGA晶片圖鑑

<script setup>
  import chipsData from '@/data/exe5/chips/teamBluesGigaChips.json'
</script>

<ClientOnly>
  <ChipTable :chips="chipsData.data" />
</ClientOnly>