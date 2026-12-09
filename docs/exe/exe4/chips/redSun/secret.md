---
title: EXE 4 紅太陽秘密晶片圖鑑
aside: false
---

# EXE 4 紅太陽秘密晶片圖鑑

<script setup>
  import chipsData from '@/data/exe4/chips/redSunSecretChip.json'
</script>

<ClientOnly>
  <ChipTable :chips="chipsData.data" />
</ClientOnly>