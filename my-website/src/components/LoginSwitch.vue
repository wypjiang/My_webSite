<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Role } from '../types'

const props = defineProps<{ role: Role | null; failure: string }>()

const emit = defineEmits<{ login: [secret: string]; logout: [] }>()
const open = ref(false)
const secret = ref('')

const mark = computed(() => {
  if (props.role === '管理员') {
    return '管'
  }
  if (props.role === '招聘账号') {
    return '招'
  }
  return '登'
})

function logout() {
  emit('logout')
  open.value = false
}
</script>

<template>
  <div class="login-switch">
    <button
      type="button"
      class="identity-mark"
      :aria-expanded="open"
      @click="open = !open"
    >
      {{ mark }}
    </button>
    <div v-if="open" class="login-dropdown">
      <p class="session-state">{{ role ? `已以${role}登录` : '未登录' }}</p>
      <template v-if="!role">
        <input v-model="secret" class="secret" type="password" placeholder="密钥" />
        <button type="button" class="login" @click="emit('login', secret)">登录</button>
      </template>
      <button v-else type="button" class="logout" @click="logout">登出</button>
      <p v-if="failure" class="failure">{{ failure }}</p>
    </div>
  </div>
</template>
