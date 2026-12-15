---
title: EXE 5 程式零件
aside: false
---

# EXE 5 程式零件

<script setup>
import naviCustData from '@/data/exe5/naviCust.json'
</script>

<ClientOnly>
  <NaviCustTable :data="naviCustData" />
</ClientOnly>