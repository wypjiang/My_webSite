import index1 from '../assets/index-1.jpg'
import index2 from '../assets/index-2.jpg'
import index3 from '../assets/index-3.jpg'
import index4 from '../assets/index-4.jpg'
import index5 from '../assets/index-5.jpg'
import links1 from '../assets/links-1.jpg'
import links2 from '../assets/links-2.jpg'
import music from '../assets/music.jpg'
import projects1 from '../assets/projects-1.jpg'
import projects2 from '../assets/projects-2.jpg'
import type { ChainLink, Profile, Project, RefreshItem, RefreshKind } from '../types'

export const mockProfile: Profile = {
  name: '纸间',
  text: '写代码，也写一点字。这里是站主的一方小站。',
}

export const mockChainLinks: ChainLink[] = [
  { id: 1, words: '每周必读的工程博客', link: 'https://example.com/blog', image: links1 },
  { id: 2, words: '一份写给自己的书单', link: 'https://example.com/books', image: links2 },
]

export const mockProjects: Project[] = [
  {
    id: 1,
    title: '一册暖纸读物',
    summary: '把这个站点做成一页安静的读物，而不是一张清单。',
    status: '在做',
    link: 'https://example.com/work/reading',
    image: projects1,
  },
  {
    id: 2,
    title: '城市散步速写',
    summary: '八年里走过的小路，整理成一叠可以翻的速写。',
    status: '已完成',
    link: 'https://example.com/work/walks',
    image: projects2,
  },
]

export const mockRefreshBatches: Record<RefreshKind, RefreshItem[][]> = {
  音乐: [
    [
      {
        title: '夜航西飞',
        artist: '陈婧霏',
        link: 'https://music.163.com/song/1',
        image: music,
      },
    ],
    [
      {
        title: '山海之间',
        artist: '万能青年旅店',
        link: 'https://music.163.com/song/2',
        image: music,
      },
    ],
  ],
  热点: [
    [
      { title: '国产大模型再降价', link: 'https://zhihu.com/q/1', image: index1 },
      { title: '春节档票房破纪录', link: 'https://zhihu.com/q/2', image: index2 },
    ],
    [
      { title: '县城咖啡馆观察', link: 'https://zhihu.com/q/3', image: index3 },
      { title: '新型职业上岗', link: 'https://zhihu.com/q/4', image: index4 },
    ],
  ],
  文章: [
    [
      { title: '如何阅读一份财报', link: 'https://juejin.cn/p/1', image: index5 },
      { title: '写给初学者的 HTTP 笔记', link: 'https://juejin.cn/p/2', image: links1 },
    ],
    [
      { title: '一次失败的重构复盘', link: 'https://juejin.cn/p/3', image: links2 },
      { title: '慢变量与快迭代', link: 'https://juejin.cn/p/4', image: projects1 },
    ],
  ],
  书籍: [
    [
      { title: '《置身事内》', link: 'https://weread.qq.com/b/1', image: projects2 },
      { title: '《夜晚的潜水艇》', link: 'https://weread.qq.com/b/2', image: music },
    ],
    [
      { title: '《纳瓦尔宝典》', link: 'https://weread.qq.com/b/3', image: index1 },
      { title: '《漫长的余生》', link: 'https://weread.qq.com/b/4', image: index2 },
    ],
  ],
}
