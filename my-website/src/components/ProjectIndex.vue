<script setup lang="ts">
import type { Project } from '../types'

defineProps<{ projects: Project[] }>()
</script>

<template>
  <section class="project-index">
    <h2>项目</h2>
    <ol>
      <li v-for="item in projects" :key="item.id">
        <img v-if="item.image" class="thumb" :src="item.image" :alt="item.title" />
        <h3>{{ item.title }}</h3>
        <p class="summary">{{ item.summary }}</p>
        <p class="status">{{ item.status }}</p>
        <a v-if="item.link" :href="item.link">去看这件作品</a>
      </li>
    </ol>
  </section>
</template>
