---
title: EXE5 強化部件
aside: false
---

# EXE5 強化部件

<script setup>
import powerUpData from '@/data/exe5/powerUpData.json'
</script>

<ClientOnly>
  <PowerUp :items="powerUpData" />
</ClientOnly>
