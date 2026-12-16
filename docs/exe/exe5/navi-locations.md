---
title: EXE5 V2 / V3 / SP / DS / XX 領航員位置
aside: false
---

# EXE5 領航員位置 (AI Temp)

<script setup>
import naviData from '@/data/exe5/naviLocations.json'
</script>

<ClientOnly>
  <NaviLocation :items="naviData" title="搜尋" edition="exe5" />
</ClientOnly>


