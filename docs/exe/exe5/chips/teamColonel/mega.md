---
title: EXE5 卡尼爾小隊MEGA晶片圖鑑
aside: false
---

# EXE5 卡尼爾小隊MEGA晶片圖鑑

<script setup>
  import chipsData from '@/data/exe5/chips/teamColonelMegaChips.json'
</script>

<ClientOnly>
  <ChipTable :chips="chipsData.data" />
</ClientOnly>