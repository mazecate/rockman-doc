---
title: 洛克人 EXE 3 改造碼一覽
aside: false
---

<script setup lang="ts">
import custCodes from '@/data/exe3/naviCustCode.json'
</script>

# EXE 3 改造碼
<ClientOnly>
  <NaviCustCodeTable :items="custCodes.data" />
  <ReferenceList :items="['wel']" />
</ClientOnly>