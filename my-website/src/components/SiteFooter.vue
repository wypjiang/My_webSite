<script setup lang="ts">
import AssistantNotice from './AssistantNotice.vue'

defineProps<{ filing?: string; filingIcon?: string }>()
</script>

<template>
  <footer class="site-footer">
    <AssistantNotice />
    <p v-if="filing" class="filing-line">
      <img v-if="filingIcon" class="filing-icon" :src="filingIcon" alt="公安备案" />
      <a href="https://beian.miit.gov.cn/">{{ filing }}</a>
    </p>
  </footer>
</template>
