<script setup lang="ts">
import type { Role } from '../types'
import AssistantNotice from './AssistantNotice.vue'
import LoginSwitch from './LoginSwitch.vue'

defineProps<{ role: Role | null; failure: string }>()

const emit = defineEmits<{ login: [secret: string]; logout: [] }>()
</script>

<template>
  <footer class="site-footer">
    <LoginSwitch
      :role="role"
      :failure="failure"
      @login="emit('login', $event)"
      @logout="emit('logout')"
    />
    <AssistantNotice />
  </footer>
</template>
