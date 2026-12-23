# kawaiiii 颜文字 ✩‧₊

> 把心情装进颜文字里，让每一句话都软乎乎的

一个免费、无需登录的颜文字与特殊符号小站，收集颜文字、花体字、字符画、KPOP 组合符号、分隔线与特殊文字，轻点即复制，长按可收藏。

**在线地址：** https://kawaiiiikaomoji.pages.dev

## 站点内容

| 分类 | 说明 |
|---|---|
| 🥹 颜文字 | 心情、动作、动物、日常，按场景分好类 |
| 🎨 字符艺术 | 点阵艺术、字符画、小动物、物品道具、星星、分隔线与标题 |
| 🎤 KPOP 韩国偶像组合 | NCT WISH、NCT、EXO、IVE、NEWJEANS、ATEEZ、aespa-NINGNING 等 |
| ✨ 花体字 | 输入英文，一键转成多种花体字 |
| 🗂️ 我的 | 最近使用、收藏、自定义颜文字 |
| ⚙️ 支持 | 分享、反馈、关于本站与隐私政策 |

## 技术栈

- **Cloudflare Pages**：静态托管
- **Cloudflare Functions + KV**：`functions/api/visits.js` 提供匿名访客计数（当天 cookie 去重）
- **Service Worker**：`sw.js` 负责离线缓存与快速更新
- **自嵌字体**：`dist/fonts/` 下的子集字体，保证特殊组合字符在桌面与手机显示一致

## 目录结构

```
.
├── index.html          # 主应用源码
├── dist/               # 部署产物（含字体、图片、构建后的页面）
├── functions/          # Cloudflare Functions（访客计数）
├── sw.js               # Service Worker
├── about.html          # 关于本站
├── privacy.html        # 隐私政策
├── og-image.png        # 分享卡片缩略图
├── wrangler.toml       # Pages 项目与 KV 绑定配置
└── manifest.json       # PWA manifest
```

## 本地预览与部署

直接打开 `dist/index.html` 即可浏览静态页面（访客计数 API 需部署到 Cloudflare 后生效）。

使用 Wrangler 部署：

```bash
npx wrangler pages deploy dist --project-name=kawaiiiikaomoji
```

## 隐私

无需注册或登录。收藏、最近使用与自定义条目仅保存在浏览器本地存储；站点仅记录一个匿名的访客次数用于首页计数器。详见 [隐私政策](https://kawaiiiikaomoji.pages.dev/privacy.html)。

---

2026.@my_70percent ✩‧₊ 用颜文字传递心情吧
