export type Role = '管理员' | '招聘账号'

export interface Profile {
  name: string
  text: string
}

export type ProjectStatus = '在做' | '已完成'

export interface Project {
  id: number
  title: string
  summary: string
  status: ProjectStatus
  link: string
  image?: string
}

// 编辑器提交的新 Project 还没有 id，由接口分配。
export type ProjectInput = Omit<Project, 'id'>

export interface ChainLink {
  id: number
  words: string
  link: string
  image?: string
}

export type RefreshKind = '音乐' | '热点' | '文章' | '书籍'

// 编号目录只收录音乐之外的三类，音乐单独作为放大的区块呈现。
export type IndexKind = Exclude<RefreshKind, '音乐'>

export interface RefreshItem {
  title: string
  link: string
  artist?: string
  image?: string
}
