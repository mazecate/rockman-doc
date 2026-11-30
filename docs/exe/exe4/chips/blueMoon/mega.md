---
title: EXE4 藍月亮MEGA晶片圖鑑
aside: false
---

# EXE4 藍月亮MEGA晶片圖鑑

<script setup>
  import chipsData from '@/data/exe4/chips/blueMoonMegaChips.json'
</script>

<ClientOnly>
  <ChipTable :chips="chipsData" />
</ClientOnly>