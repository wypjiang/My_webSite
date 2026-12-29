import { mockChainLinks, mockProfile, mockProjects, mockRefreshBatches } from './mock/data'
import { mockCredentials } from './mock/secrets'
import type {
  ChainLink,
  Profile,
  Project,
  ProjectInput,
  RefreshItem,
  RefreshKind,
  Role,
} from './types'

export interface SiteApi {
  readProfile(): Promise<Profile>
  readRefreshItems(kind: RefreshKind): Promise<RefreshItem[]>
  refreshKind(kind: RefreshKind): Promise<RefreshItem[]>
  readChainLinks(): Promise<ChainLink[]>
  readSession(): Promise<Role | null>
  login(secret: string): Promise<Role>
  logout(): Promise<void>
  readProjects(): Promise<Project[]>
  saveProfile(text: string): Promise<Profile>
  saveChainLink(words: string, link: string, id?: number): Promise<ChainLink[]>
  removeChainLink(id: number): Promise<ChainLink[]>
  saveProject(input: ProjectInput, id?: number): Promise<Project[]>
  removeProject(id: number): Promise<Project[]>
}

export function createMockApi(): SiteApi {
  const batchCursor: Record<RefreshKind, number> = {
    音乐: 0,
    热点: 0,
    文章: 0,
    书籍: 0,
  }
  let currentRole: Role | null = null
  let currentProfile: Profile = { ...mockProfile }
  let currentLinks: ChainLink[] = [...mockChainLinks]
  let currentProjects: Project[] = [...mockProjects]
  return {
    readProfile: () => Promise.resolve(currentProfile),
    readRefreshItems: (kind) =>
      Promise.resolve(mockRefreshBatches[kind][batchCursor[kind]]),
    refreshKind: (kind) => {
      const batches = mockRefreshBatches[kind]
      batchCursor[kind] = (batchCursor[kind] + 1) % batches.length
      return Promise.resolve(batches[batchCursor[kind]])
    },
    readChainLinks: () => Promise.resolve(currentLinks),
    readSession: () => Promise.resolve(currentRole),
    login: (secret) => {
      const matched = mockCredentials.find((credential) => credential.secret === secret)
      if (!matched) {
        return Promise.reject(new Error('密钥不正确'))
      }
      currentRole = matched.role
      return Promise.resolve(matched.role)
    },
    logout: () => {
      currentRole = null
      return Promise.resolve()
    },
    readProjects: () => {
      if (!currentRole) {
        return Promise.reject(new Error('未授权'))
      }
      return Promise.resolve(currentProjects)
    },
    saveProfile: (text) => {
      if (currentRole !== '管理员') {
        return Promise.reject(new Error('未授权，只有管理员可以修改内容'))
      }
      currentProfile = { ...currentProfile, text }
      return Promise.resolve(currentProfile)
    },
    saveChainLink: (words, link, id) => {
      if (currentRole !== '管理员') {
        return Promise.reject(new Error('未授权，只有管理员可以修改内容'))
      }
      if (!words.trim() || !link.trim()) {
        return Promise.reject(new Error('链荐必须有话和链接'))
      }
      if (id === undefined) {
        const nextId = Math.max(0, ...currentLinks.map((item) => item.id)) + 1
        currentLinks = [...currentLinks, { id: nextId, words, link }]
      } else {
        currentLinks = currentLinks.map((item) =>
          item.id === id ? { ...item, words, link } : item,
        )
      }
      return Promise.resolve(currentLinks)
    },
    removeChainLink: (id) => {
      if (currentRole !== '管理员') {
        return Promise.reject(new Error('未授权，只有管理员可以修改内容'))
      }
      currentLinks = currentLinks.filter((item) => item.id !== id)
      return Promise.resolve(currentLinks)
    },
    saveProject: (input, id) => {
      if (currentRole !== '管理员') {
        return Promise.reject(new Error('未授权，只有管理员可以修改内容'))
      }
      if (!input.title.trim() || !input.summary.trim()) {
        return Promise.reject(new Error('项目必须有标题和摘要'))
      }
      const status: string = input.status
      if (status !== '在做' && status !== '已完成') {
        return Promise.reject(new Error('项目状态只能是 在做 或 已完成'))
      }
      const nextId = id ?? Math.max(0, ...currentProjects.map((item) => item.id)) + 1
      const saved: Project = { ...input, id: nextId }
      currentProjects = id
        ? currentProjects.map((item) => (item.id === id ? saved : item))
        : [...currentProjects, saved]
      return Promise.resolve(currentProjects)
    },
    removeProject: (id) => {
      if (currentRole !== '管理员') {
        return Promise.reject(new Error('未授权，只有管理员可以修改内容'))
      }
      currentProjects = currentProjects.filter((item) => item.id !== id)
      return Promise.resolve(currentProjects)
    },
  }
}
