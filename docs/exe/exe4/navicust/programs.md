---
title: EXE 4 程式零件
aside: false
---

# EXE 4 程式零件

<script setup>
import e4NaviCustData from '@/data/exe4/naviCust.json'
</script>

<ClientOnly>
  <NaviCustTable :data="e4NaviCustData" />
</ClientOnly>