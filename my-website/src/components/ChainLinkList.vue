<script setup lang="ts">
import type { ChainLink } from '../types'

defineProps<{ links: ChainLink[] }>()
</script>

<template>
  <section class="chain-links">
    <h2>链荐</h2>
    <ul>
      <li v-for="item in links" :key="item.id">
        <img v-if="item.image" class="thumb" :src="item.image" :alt="item.words" />
        <div>
          <span class="words">{{ item.words }}</span>
          <a v-if="item.link" :href="item.link">{{ item.link }}</a>
        </div>
      </li>
    </ul>
  </section>
</template>
