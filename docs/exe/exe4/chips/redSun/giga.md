---
title: EXE4 紅太陽GIGA晶片圖鑑
aside: false
---

# EXE4 紅太陽GIGA晶片圖鑑

<script setup>
  import chipsData from '@/data/exe4/chips/redSunGigaChips.json'
</script>

<ClientOnly>
  <ChipTable :chips="chipsData" />
</ClientOnly>