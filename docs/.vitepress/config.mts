import { defineConfig } from 'vitepress'

export default defineConfig(async () => {
  let sidebarK10: any[] = []
  try {
    const m = await import('./sidebar.mts')
    sidebarK10 = m.sidebarK10 ?? []
  } catch {
    // sidebar.mts 还没生成(首次 npm run sync 之前),用空数组
  }

  return {
    sitemap: {
      hostname: 'https://k10.smx-s.com'
    },
    head: [
      // 把平台给的 meta 原样塞进来，不要自己猜 name
      ['meta', { name: 'msvalidate.01', content: 'DCE0525033250CE7AD0EF5EF95F4840A' }],  // Bing验证
      ['meta', { name: 'google-site-verification', content: '-qcM1bta0lIjLTlV9c11YqqQNgzQBw-LMYab9NDB08M' }],  // Google验证
      // ['meta', { name: 'baidu-site-verification', content: '百度给的值' }],  // Baidu验证，没实名认证，用不了
      // ['meta', { name: '360-site-verification', content: '360 给的值' }],  // 360验证，没IPC备案，用不了
      ['meta', { name: 'sogou_site_verification', content: 'BsC8cCDRhE' }],  // Sogou验证
      // ['meta', { name: 'shenma-site-verification', content: 'e3f1d9c7b8f0a5e2' }]  // Shenma验证，懒得去申请了
      // ['meta', { name: 'yandex-verification', content: 'Yandex 给的值' }],  // Yandex验证，懒得去申请了
      // ['meta', { name: 'alexaVerifyID', content: 'Alexa 给的值' }]  // Alexa验证，懒得去申请了
    ],
    title: '行空板 K10 文档',
    description: '行空板 K10 官方文档（VitePress 重构版）',
    lang: 'zh-CN',
    cleanUrls: true,
    themeConfig: {
      nav: [
        { text: '首页', link: '/' },
        { text: 'K10 教程', link: '/wiki/k10/' }
      ],
      sidebar: {
        '/wiki/k10/': sidebarK10
      },
      outline: { level: [2, 3] },
      search: { provider: 'local' },
      socialLinks: [
        { icon: 'github', link: 'https://github.com/ShiMingXuanSimon/UnihikerK10Docs' }
      ]
    }
  }
})