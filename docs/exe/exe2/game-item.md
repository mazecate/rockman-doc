---
title: EXE 2 遊戲道具
aside: false
---

# EXE 2 遊戲道具

<script setup>
  import gameItemArr from '@/data/exe2/gameItemData.json'
</script>

<ClientOnly>
  <GameItem :items="gameItemArr" />
</ClientOnly>


