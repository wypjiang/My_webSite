import type { Role } from '../types'

// 第一版的 mock 密钥：两个身份共用一个登录开关，只靠密钥区分。
export const mockCredentials: { role: Role; secret: string }[] = [
  { role: '管理员', secret: 'paper-admin' },
  { role: '招聘账号', secret: 'paper-recruiter' },
]
