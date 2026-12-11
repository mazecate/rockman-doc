---
title: EXE4 紅太陽MEGA晶片圖鑑
aside: false
---

# EXE4 紅太陽MEGA晶片圖鑑

<script setup>
  import chipsData from '@/data/exe4/chips/redSunMegaChips.json'
</script>

<ClientOnly>
  <ChipTable :chips="chipsData" />
</ClientOnly>