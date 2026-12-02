---
title: 洛克人 EXE 3 改造碼一覽
aside: false
---

<script setup lang="ts">
import custCodes from '@/data/exe3/naviCustCode.json'
import exe3NaviCustData from '@/data/exe3/naviCust.json'
</script>

# 改造碼一覽
<ClientOnly>
  <CustCodeTable :items="custCodes.data" />
</ClientOnly>