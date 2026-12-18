---
title: EXE5 數字交易機
aside: false
---

# EXE5 數字交易機

<script setup>
import numberTradeData from '@/data/exe5/numberTradeData.json'
</script>

<ClientOnly>
  <NumberTrader :items="numberTradeData" title="搜尋" />
  <ReferenceList :items="['prisme5']" />
</ClientOnly>