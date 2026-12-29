<script setup lang="ts">
import type { RefreshItem } from '../types'

defineProps<{ item: RefreshItem }>()
</script>

<template>
  <section class="music">
    <p class="eyebrow">正在听</p>
    <img v-if="item.image" class="music-figure" :src="item.image" :alt="item.title" />
    <h2>{{ item.title }}</h2>
    <p class="artist">{{ item.artist }}</p>
    <a v-if="item.link" :href="item.link">去听这首歌</a>
  </section>
</template>
