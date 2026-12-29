<script setup lang="ts">
import { ref } from 'vue'
import type { Role } from '../types'

defineProps<{ role: Role | null; failure: string }>()

const emit = defineEmits<{ login: [secret: string]; logout: [] }>()
const secret = ref('')
</script>

<template>
  <div class="login-switch">
    <p class="session-state">{{ role ? `已以${role}登录` : '未登录' }}</p>
    <template v-if="!role">
      <input v-model="secret" class="secret" type="password" placeholder="密钥" />
      <button type="button" class="login" @click="emit('login', secret)">登录</button>
    </template>
    <button v-else type="button" class="logout" @click="emit('logout')">登出</button>
    <p v-if="failure" class="failure">{{ failure }}</p>
  </div>
</template>
