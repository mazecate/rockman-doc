---
title: 洛克人EXE3 型態解鎖計數器
aside: false
---

<script setup>
// import Exe3StyleCounter from '../.vitepress/components/Exe3StyleCounter.vue'
import exe3StyleConfig from '@/data/exe3/styleConfig.json'
console.log(exe3StyleConfig)
</script>

# 洛克人 EXE 3 型態解鎖計數器

<ClientOnly>
  <Exe3StyleCounter :modes="exe3StyleConfig.mode" :series="exe3StyleConfig.series"/>
  <ReferenceList :items="['therockmanexezone']" />
</ClientOnly>