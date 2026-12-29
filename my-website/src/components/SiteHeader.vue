<script setup lang="ts">
defineProps<{ name: string }>()
</script>

<template>
  <header class="site-header">
    <h1>{{ name }}</h1>
  </header>
</template>
