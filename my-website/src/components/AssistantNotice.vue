<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <div class="assistant">
    <button type="button" class="assistant-toggle" @click="open = !open">助手</button>
    <p v-if="open" class="assistant-notice">助手尚未接入</p>
  </div>
</template>
