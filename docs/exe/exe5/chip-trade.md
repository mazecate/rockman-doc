---
title: EXE5 晶片交換
aside: false
---

# EXE 5 晶片交換

<script setup>
import chipTradeData from '@/data/exe5/chipTradeData.json'
</script>

<ClientOnly>
  <ChipTradeTable :tradeData="chipTradeData" />
</ClientOnly>