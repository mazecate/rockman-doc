---
title: EXE 4 標準晶片圖鑑
aside: false
---

# EXE 4 標準晶片圖鑑

<script setup>
import chipsData from '@/data/exe4/chips/standardChips.json'
</script>

<ClientOnly>
  <ChipTable :chips="chipsData" />
  <ReferenceList :items="['fandom_mmbn3', 'prism']" />
</ClientOnly>