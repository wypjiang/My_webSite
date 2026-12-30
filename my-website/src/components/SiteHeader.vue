<script setup lang="ts">
import type { Role } from '../types'
import LoginSwitch from './LoginSwitch.vue'

defineProps<{ name: string; role: Role | null; failure: string }>()

const emit = defineEmits<{ login: [secret: string]; logout: [] }>()
</script>

<template>
  <header class="site-header">
    <div class="header-inner">
      <h1>{{ name }}</h1>
      <LoginSwitch
        :role="role"
        :failure="failure"
        @login="emit('login', $event)"
        @logout="emit('logout')"
      />
    </div>
  </header>
</template>
