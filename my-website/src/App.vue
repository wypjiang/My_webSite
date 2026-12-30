<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { createMockApi, type SiteApi } from './api'
import ChainLinkList from './components/ChainLinkList.vue'
import ContentEditors from './components/ContentEditors.vue'
import MusicBlock from './components/MusicBlock.vue'
import ProfileBlock from './components/ProfileBlock.vue'
import ProjectIndex from './components/ProjectIndex.vue'
import RefreshIndex from './components/RefreshIndex.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteHeader from './components/SiteHeader.vue'
import type {
  ChainLink,
  IndexKind,
  Profile,
  Project,
  ProjectInput,
  RefreshItem,
  RefreshKind,
  Role,
} from './types'

const props = withDefaults(defineProps<{ api?: SiteApi }>(), {
  api: () => createMockApi(),
})

const profile = ref<Profile | null>(null)
const music = ref<RefreshItem | null>(null)
const chainLinks = ref<ChainLink[]>([])
const projects = ref<Project[]>([])

const indexKinds: IndexKind[] = ['热点', '文章', '书籍']
const index = reactive<Record<IndexKind, RefreshItem[]>>({
  热点: [],
  文章: [],
  书籍: [],
})
const failedKinds = ref<RefreshKind[]>([])
const role = ref<Role | null>(null)
const loginFailure = ref('')
const editorNotice = ref('')

function noticeFrom(error: unknown): string {
  return error instanceof Error ? error.message : '操作失败'
}

async function handleLogin(secret: string) {
  try {
    await props.api.login(secret)
    role.value = await props.api.readSession()
    projects.value = await props.api.readProjects()
    loginFailure.value = ''
  } catch {
    role.value = null
    loginFailure.value = '登录失败，请检查密钥'
  }
}

async function handleLogout() {
  await props.api.logout()
  role.value = null
  projects.value = []
  loginFailure.value = ''
  editorNotice.value = ''
}

async function saveProfileText(text: string) {
  try {
    profile.value = await props.api.saveProfile(text)
    editorNotice.value = ''
  } catch (error) {
    editorNotice.value = noticeFrom(error)
  }
}

async function saveLink(words: string, link: string, id?: number) {
  try {
    chainLinks.value = await props.api.saveChainLink(words, link, id)
    editorNotice.value = ''
  } catch (error) {
    editorNotice.value = noticeFrom(error)
  }
}

async function removeLink(id: number) {
  try {
    chainLinks.value = await props.api.removeChainLink(id)
    editorNotice.value = ''
  } catch (error) {
    editorNotice.value = noticeFrom(error)
  }
}

async function saveProject(input: ProjectInput, id?: number) {
  try {
    projects.value = await props.api.saveProject(input, id)
    editorNotice.value = ''
  } catch (error) {
    editorNotice.value = noticeFrom(error)
  }
}

async function removeProject(id: number) {
  try {
    projects.value = await props.api.removeProject(id)
    editorNotice.value = ''
  } catch (error) {
    editorNotice.value = noticeFrom(error)
  }
}

async function refreshKind(kind: RefreshKind) {
  try {
    const items = await props.api.refreshKind(kind)
    if (kind === '音乐') {
      music.value = items[0] ?? null
    } else {
      index[kind] = items
    }
    failedKinds.value = failedKinds.value.filter((failed) => failed !== kind)
  } catch {
    if (!failedKinds.value.includes(kind)) {
      failedKinds.value = [...failedKinds.value, kind]
    }
  }
}

onMounted(async () => {
  profile.value = await props.api.readProfile()
  const musicItems = await props.api.readRefreshItems('音乐')
  music.value = musicItems[0] ?? null
  for (const kind of indexKinds) {
    index[kind] = await props.api.readRefreshItems(kind)
  }
  chainLinks.value = await props.api.readChainLinks()
  role.value = await props.api.readSession()
  if (role.value) {
    projects.value = await props.api.readProjects()
  }
})
</script>

<template>
  <div class="page">
    <SiteHeader
      v-if="profile"
      :name="profile.name"
      :role="role"
      :failure="loginFailure"
      @login="handleLogin"
      @logout="handleLogout"
    />
    <main class="column">
      <ProfileBlock v-if="profile" :profile="profile" />
      <MusicBlock v-if="music" :item="music" />
      <RefreshIndex
        :index="index"
        :kinds="indexKinds"
        :failed-kinds="failedKinds"
        @refresh="refreshKind"
      />
      <ChainLinkList :links="chainLinks" />
      <ProjectIndex v-if="role" :projects="projects" />
      <ContentEditors
        v-if="role === '管理员' && profile"
        :profile="profile"
        :links="chainLinks"
        :projects="projects"
        :notice="editorNotice"
        @save-profile="saveProfileText"
        @save-link="saveLink"
        @remove-link="removeLink"
        @save-project="saveProject"
        @remove-project="removeProject"
      />
      <SiteFooter />
    </main>
  </div>
</template>
