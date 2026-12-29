<script setup lang="ts">
import type { ChainLink } from '../types'

defineProps<{ links: ChainLink[] }>()
</script>

<template>
  <section class="chain-links">
    <h2>链荐</h2>
    <ul>
      <li v-for="item in links" :key="item.id">
        <span class="words">{{ item.words }}</span>
        <a v-if="item.link" :href="item.link">{{ item.link }}</a>
      </li>
    </ul>
  </section>
</template>
