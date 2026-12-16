---
title: EXE6 V1 / EX / SP / RV 領航員位置
aside: false
---

# EXE6 領航員位置 (AI Temp)

<script setup>
import naviData from '@/data/exe6/naviLocations.json'
</script>

<ClientOnly>
  <NaviLocation :items="naviData" title="搜尋" edition="exe5" />
</ClientOnly>


