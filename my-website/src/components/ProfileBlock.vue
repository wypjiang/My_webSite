<script setup lang="ts">
import type { Profile } from '../types'

defineProps<{ profile: Profile }>()
</script>

<template>
  <section class="profile">
    <p>{{ profile.text }}</p>
  </section>
</template>
