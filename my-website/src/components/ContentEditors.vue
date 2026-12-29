<script setup lang="ts">
import { ref } from 'vue'
import type { ChainLink, Profile, Project, ProjectInput, ProjectStatus } from '../types'

const props = defineProps<{
  profile: Profile
  links: ChainLink[]
  projects: Project[]
  notice: string
}>()

const emit = defineEmits<{
  saveProfile: [text: string]
  saveLink: [words: string, link: string]
  removeLink: [id: number]
  saveProject: [input: ProjectInput]
  removeProject: [id: number]
}>()

const profileText = ref(props.profile.text)
const linkWords = ref('')
const linkUrl = ref('')
const projectTitle = ref('')
const projectSummary = ref('')
const projectStatus = ref<ProjectStatus>('在做')
const projectLink = ref('')

function submitProfile() {
  emit('saveProfile', profileText.value)
}

function submitLink() {
  emit('saveLink', linkWords.value, linkUrl.value)
}

function submitProject() {
  emit('saveProject', {
    title: projectTitle.value,
    summary: projectSummary.value,
    status: projectStatus.value,
    link: projectLink.value,
  })
}
</script>

<template>
  <section class="content-editors">
    <h2>编辑</h2>
    <div class="editor-group">
      <h3>简介</h3>
      <textarea v-model="profileText" class="profile-text" rows="3"></textarea>
      <button type="button" class="save-profile" @click="submitProfile">保存简介</button>
    </div>
    <div class="editor-group">
      <h3>链荐</h3>
      <ul>
        <li v-for="item in links" :key="item.id">
          <span>{{ item.words }}</span>
          <button type="button" @click="emit('removeLink', item.id)">移除</button>
        </li>
      </ul>
      <input v-model="linkWords" class="link-words" placeholder="想说的话" />
      <input v-model="linkUrl" class="link-url" placeholder="链接" />
      <button type="button" class="save-link" @click="submitLink">添加链荐</button>
    </div>
    <div class="editor-group">
      <h3>项目</h3>
      <ul>
        <li v-for="item in projects" :key="item.id">
          <span>{{ item.title }}</span>
          <button type="button" @click="emit('removeProject', item.id)">移除</button>
        </li>
      </ul>
      <input v-model="projectTitle" class="project-title" placeholder="标题" />
      <input v-model="projectSummary" class="project-summary" placeholder="摘要" />
      <select v-model="projectStatus" class="project-status">
        <option value="在做">在做</option>
        <option value="已完成">已完成</option>
      </select>
      <input v-model="projectLink" class="project-link" placeholder="链接" />
      <button type="button" class="save-project" @click="submitProject">添加项目</button>
    </div>
    <p v-if="notice" class="editor-notice">{{ notice }}</p>
  </section>
</template>
