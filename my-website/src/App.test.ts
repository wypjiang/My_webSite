import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import App from './App.vue'
import { createMockApi } from './api'
import { mockCredentials } from './mock/secrets'
import type { Role } from './types'

function secretOf(role: Role): string {
  const matched = mockCredentials.find((credential) => credential.role === role)
  if (!matched) {
    throw new Error(`缺少 ${role} 的密钥`)
  }
  return matched.secret
}

describe('公开页', () => {
  it('访客看到站名和 Profile', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    expect(page.get('h1').text()).toBe('纸间')
    expect(page.text()).toContain('写代码，也写一点字')
  })

  it('访客看到放大的音乐块', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    const music = page.get('section.music')
    expect(music.get('h2').text()).toContain('夜航西飞')
    expect(music.text()).toContain('陈婧霏')
    expect(music.get('a').attributes('href')).toBe('https://music.163.com/song/1')
  })

  it('访客看到热点、文章、书籍的编号目录', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    const index = page.get('section.refresh-index')
    const text = index.text()
    expect(text).toContain('热点')
    expect(text).toContain('文章')
    expect(text).toContain('书籍')
    expect(text).toContain('国产大模型再降价')
    expect(index.get('a[href="https://zhihu.com/q/1"]').text()).toContain('国产大模型再降价')
  })

  it('刷新某一类只换那一类，其他类不变', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    expect(page.text()).toContain('国产大模型再降价')
    await page.get('button.refresh-热点').trigger('click')
    await flushPromises()
    expect(page.text()).not.toContain('国产大模型再降价')
    expect(page.text()).toContain('县城咖啡馆观察')
    expect(page.text()).toContain('如何阅读一份财报')
  })

  it('刷新失败保留旧批次并提示', async () => {
    const api = createMockApi()
    const page = mount(App, { props: { api } })
    await flushPromises()
    expect(page.text()).toContain('如何阅读一份财报')
    const failing = { ...api, refreshKind: () => Promise.reject(new Error('network')) }
    await page.setProps({ api: failing })
    await page.get('button.refresh-文章').trigger('click')
    await flushPromises()
    expect(page.text()).toContain('如何阅读一份财报')
    expect(page.text()).toContain('刷新失败')
  })

  it('某类为空时显示安静的空行', async () => {
    const api = {
      ...createMockApi(),
      readRefreshItems: () => Promise.resolve([]),
    }
    const page = mount(App, { props: { api } })
    await flushPromises()
    expect(page.text()).toContain('暂无内容')
  })

  it('访客看到链荐列表', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    const links = page.get('section.chain-links')
    expect(links.text()).toContain('链荐')
    expect(links.text()).toContain('每周必读的工程博客')
    expect(links.find('a[href="https://example.com/blog"]').exists()).toBe(true)
  })

  it('链荐为空时保留标题、无链接', async () => {
    const api = { ...createMockApi(), readChainLinks: () => Promise.resolve([]) }
    const page = mount(App, { props: { api } })
    await flushPromises()
    const links = page.get('section.chain-links')
    expect(links.text()).toContain('链荐')
    expect(links.find('a').exists()).toBe(false)
  })

  it('页眉右上角有登录下拉，页脚有助手入口', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    expect(page.get('header.site-header').find('button.identity-mark').exists()).toBe(true)
    expect(page.get('footer.site-footer').text()).toContain('助手')
    expect(page.find('input.secret').exists()).toBe(false)
    await page.get('button.identity-mark').trigger('click')
    expect(page.find('input.secret').exists()).toBe(true)
  })

  it('输错密钥保持未登录并显示中文失败提示', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    await page.get('button.identity-mark').trigger('click')
    await page.get('input.secret').setValue('not-a-real-secret')
    await page.get('button.login').trigger('click')
    await flushPromises()
    expect(page.get('.session-state').text()).toContain('未登录')
    expect(page.get('.failure').text()).toMatch(/失败|错误|不对/)
    expect(page.find('input.secret').exists()).toBe(true)
  })

  it('登录开关同时接受管理员和招聘账号', async () => {
    for (const { role, secret } of mockCredentials) {
      const page = mount(App, { props: { api: createMockApi() } })
      await flushPromises()
      await page.get('button.identity-mark').trigger('click')
      await page.get('input.secret').setValue(secret)
      await page.get('button.login').trigger('click')
      await flushPromises()
      expect(page.get('.session-state').text()).toContain(role)
      expect(page.find('button.logout').exists()).toBe(true)
    }
  })

  it('身份圆标随登录身份变化', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    expect(page.get('button.identity-mark').text()).toBe('登')
    await page.get('button.identity-mark').trigger('click')
    await page.get('input.secret').setValue(secretOf('管理员'))
    await page.get('button.login').trigger('click')
    await flushPromises()
    expect(page.get('button.identity-mark').text()).toBe('管')
  })

  it('助手点开只显示尚未接入，无输入框与发送按钮', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    await page.get('button.assistant-toggle').trigger('click')
    expect(page.text()).toContain('尚未接入')
    const assistant = page.get('.assistant')
    expect(assistant.find('input').exists()).toBe(false)
    expect(assistant.findAll('button').length).toBe(1)
  })

  it('未登录时页面不出现任何 Project', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    expect(page.text()).not.toContain('一册暖纸读物')
    expect(page.text()).not.toContain('城市散步速写')
    expect(page.find('section.project-index').exists()).toBe(false)
  })

  it('招聘账号登录后同一栏出现只读项目目录', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    await page.get('button.identity-mark').trigger('click')
    await page.get('input.secret').setValue(secretOf('招聘账号'))
    await page.get('button.login').trigger('click')
    await flushPromises()
    const column = page.get('main.column')
    expect(column.find('section.project-index').exists()).toBe(true)
    const projects = column.get('section.project-index')
    expect(projects.text()).toContain('一册暖纸读物')
    expect(projects.text()).toContain('把这个站点做成一页安静的读物')
    expect(projects.text()).toContain('城市散步速写')
    expect(projects.text()).toContain('在做')
    expect(projects.text()).toContain('已完成')
    expect(projects.find('a[href="https://example.com/work/reading"]').exists()).toBe(true)
    expect(projects.findAll('button').length).toBe(0)
    expect(projects.findAll('input').length).toBe(0)
  })

  it('登出后立即移除项目目录', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    await page.get('button.identity-mark').trigger('click')
    await page.get('input.secret').setValue(secretOf('招聘账号'))
    await page.get('button.login').trigger('click')
    await flushPromises()
    expect(page.find('section.project-index').exists()).toBe(true)
    await page.get('button.logout').trigger('click')
    await flushPromises()
    expect(page.find('section.project-index').exists()).toBe(false)
    expect(page.text()).not.toContain('一册暖纸读物')
  })

  it('管理员在同一栏看到项目目录和编辑器', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    await page.get('button.identity-mark').trigger('click')
    await page.get('input.secret').setValue(secretOf('管理员'))
    await page.get('button.login').trigger('click')
    await flushPromises()
    const column = page.get('main.column')
    expect(column.find('section.project-index').exists()).toBe(true)
    const editors = column.get('section.content-editors')
    expect(editors.text()).toContain('简介')
    expect(editors.text()).toContain('链荐')
    expect(editors.text()).toContain('项目')
    expect(editors.findAll('button').length).toBeGreaterThan(0)
  })

  it('管理员保存简介后公开页立即更新', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    await page.get('button.identity-mark').trigger('click')
    await page.get('input.secret').setValue(secretOf('管理员'))
    await page.get('button.login').trigger('click')
    await flushPromises()
    await page.get('textarea.profile-text').setValue('改写后的简介')
    await page.get('button.save-profile').trigger('click')
    await flushPromises()
    expect(page.get('section.profile').text()).toContain('改写后的简介')
  })

  it('无链接的链荐被拒并给出中文提示', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    await page.get('button.identity-mark').trigger('click')
    await page.get('input.secret').setValue(secretOf('管理员'))
    await page.get('button.login').trigger('click')
    await flushPromises()
    await page.get('input.link-words').setValue('没有链接的一句话')
    await page.get('button.save-link').trigger('click')
    await flushPromises()
    expect(page.text()).toContain('链接')
    expect(page.get('section.chain-links').text()).not.toContain('没有链接的一句话')
  })

  it('缺标题或摘要的 Project 被拒', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    await page.get('button.identity-mark').trigger('click')
    await page.get('input.secret').setValue(secretOf('管理员'))
    await page.get('button.login').trigger('click')
    await flushPromises()
    await page.get('input.project-summary').setValue('只有摘要没有标题')
    await page.get('button.save-project').trigger('click')
    await flushPromises()
    expect(page.text()).toContain('标题')
    expect(page.get('section.project-index').text()).not.toContain('只有摘要没有标题')
  })

  it('状态非在做/已完成的 Project 被接口拒绝', async () => {
    const api = createMockApi()
    await api.login(secretOf('管理员'))
    await expect(
      // @ts-expect-error 故意传入非法状态，验证接口契约的运行时校验
      api.saveProject({ title: 'x', summary: 'y', status: '未知', link: 'https://example.com' }),
    ).rejects.toThrow('状态')
  })

  it('登出同时隐藏项目目录和编辑控件', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    await page.get('button.identity-mark').trigger('click')
    await page.get('input.secret').setValue(secretOf('管理员'))
    await page.get('button.login').trigger('click')
    await flushPromises()
    expect(page.find('section.content-editors').exists()).toBe(true)
    await page.get('button.logout').trigger('click')
    await flushPromises()
    expect(page.find('section.project-index').exists()).toBe(false)
    expect(page.find('section.content-editors').exists()).toBe(false)
  })

  it('只有链接没有话的链荐被拒', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    await page.get('button.identity-mark').trigger('click')
    await page.get('input.secret').setValue(secretOf('管理员'))
    await page.get('button.login').trigger('click')
    await flushPromises()
    await page.get('input.link-url').setValue('https://example.com/only-link')
    await page.get('button.save-link').trigger('click')
    await flushPromises()
    expect(page.get('section.chain-links').text()).not.toContain('https://example.com/only-link')
  })

  it('管理员可以编辑一条链荐', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    await page.get('button.identity-mark').trigger('click')
    await page.get('input.secret').setValue(secretOf('管理员'))
    await page.get('button.login').trigger('click')
    await flushPromises()
    await page.findAll('button.edit-link')[0].trigger('click')
    await page.get('input.link-words').setValue('改过的话')
    await page.get('button.save-link').trigger('click')
    await flushPromises()
    expect(page.get('section.chain-links').text()).toContain('改过的话')
  })

  it('管理员可以编辑一个项目', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    await page.get('button.identity-mark').trigger('click')
    await page.get('input.secret').setValue(secretOf('管理员'))
    await page.get('button.login').trigger('click')
    await flushPromises()
    await page.findAll('button.edit-project')[0].trigger('click')
    await page.get('input.project-title').setValue('改过的项目名')
    await page.get('button.save-project').trigger('click')
    await flushPromises()
    expect(page.get('section.project-index').text()).toContain('改过的项目名')
  })

  it('刷新项没有链接时不出现坏链接', async () => {
    const api = {
      ...createMockApi(),
      readRefreshItems: () => Promise.resolve([{ title: '无链接的条目', link: '' }]),
    }
    const page = mount(App, { props: { api } })
    await flushPromises()
    expect(page.get('section.refresh-index').text()).toContain('无链接的条目')
    expect(page.findAll('a[href=""]').length).toBe(0)
  })

  it('页面出现配图，且图片是本地资源不热链外部', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    const figures = page.findAll('img')
    expect(figures.length).toBeGreaterThan(0)
    for (const figure of figures) {
      expect(figure.attributes('src') ?? '').not.toMatch(/^https?:\/\//)
    }
  })

  it('招聘账号登录后项目目录也有配图', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    await page.get('button.identity-mark').trigger('click')
    await page.get('input.secret').setValue(secretOf('招聘账号'))
    await page.get('button.login').trigger('click')
    await flushPromises()
    expect(page.get('section.project-index').findAll('img').length).toBeGreaterThan(0)
  })

  it('编号目录每条都有配图', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    expect(page.get('section.refresh-index').findAll('img.index-thumb').length).toBe(6)
  })

  it('备案号字段为空时页脚不渲染备案位', async () => {
    const page = mount(App, { props: { api: createMockApi() } })
    await flushPromises()
    expect(page.find('.filing-line').exists()).toBe(false)
    expect(page.findAll('a[href="https://beian.miit.gov.cn/"]').length).toBe(0)
  })
})
