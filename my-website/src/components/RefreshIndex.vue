<script setup lang="ts">
import type { IndexKind, RefreshItem, RefreshKind } from '../types'

defineProps<{
  index: Record<IndexKind, RefreshItem[]>
  kinds: IndexKind[]
  failedKinds: RefreshKind[]
}>()

const emit = defineEmits<{ refresh: [kind: RefreshKind] }>()
</script>

<template>
  <section class="refresh-index">
    <div v-for="kind in kinds" :key="kind" class="refresh-kind">
      <h2>{{ kind }}</h2>
      <p v-if="index[kind].length === 0" class="empty">暂无内容</p>
      <ol v-else>
        <li v-for="item in index[kind]" :key="`${kind}-${item.title}`">
          <div class="index-line">
            <img
              v-if="item.image"
              class="thumb index-thumb"
              :src="item.image"
              :alt="item.title"
            />
            <span class="index-text">
              {{ kind }}
              <a v-if="item.link" :href="item.link">{{ item.title }}</a>
              <span v-else>{{ item.title }}</span>
            </span>
          </div>
        </li>
      </ol>
      <p v-if="failedKinds.includes(kind)" class="notice">刷新失败，请稍后再试</p>
      <button type="button" :class="`refresh-${kind}`" @click="emit('refresh', kind)">
        换一批
      </button>
    </div>
  </section>
</template>
