---
title: EXE6 星之證 (徽章)
aside: false
---

# EXE6 星之證 (徽章)

<script setup>
import starData from '@/data/exe6/stars.json'
</script>

<ClientOnly>
    <StarChecklist :game-data="starData" />
</ClientOnly>