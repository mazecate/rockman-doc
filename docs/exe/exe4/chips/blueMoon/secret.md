---
title: EXE 4 藍月亮秘密晶片圖鑑
aside: false
---

# EXE 4 藍月亮秘密晶片圖鑑

<script setup>
  import chipsData from '@/data/exe4/chips/blueMoonSecretChip.json'
</script>

<ClientOnly>
  <ChipTable :chips="chipsData.data" />
</ClientOnly>