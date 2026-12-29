---
title: EXE5 PA程式進化
aside: false
---

# EXE5 Program Advance (P.A.) 圖鑑

<script setup>
import paData from '@/data/exe5/paData.json'
</script>

<ClientOnly>
  <PaTable :items="paData" title="搜尋" />
</ClientOnly>