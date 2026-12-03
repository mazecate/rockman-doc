---
title: 洛克人 EXE 3 領航員改造錯誤碼
aside: false
---

<script setup>
import errorCodes from '@/data/exe3/naviCustErrorCode.json'
// import ErrorCodeTable from '../../src/components/ErrorCodeTable.vue'
</script>

# EXE 3 領航員改造錯誤碼

<ClientOnly>
  <ErrorCodeTable :items="errorCodes.data" />
  <ReferenceList :items="['wel']" />
</ClientOnly>