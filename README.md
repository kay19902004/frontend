# 声景幻窗 · HarmoniWindow

> 一款沉浸式声景与壁纸管理 PWA，将城市声音与视觉场景融合为可互动的「幻窗」体验。

---

## 页面结构

| 文件 | 功能 |
|------|------|
| `zhuye.html` | 声景主页，切换与生成场景 |
| `window.html` | 视窗控制，管理当前展示的声景与壁纸 |
| `community.html` | 壁纸社区，发现与分享用户作品 |
| `profile.html` | 个人主页 |
| `upload.html` | 壁纸上传中心 |
| `index.html` | 应用入口 |

## 技术栈

- **纯原生**：HTML / CSS / JavaScript，无需构建工具
- **Tailwind CSS**（CDN）：实用优先的样式系统，支持深色模式
- **PWA**：Service Worker + Web App Manifest，可安装至桌面/主屏幕
- **WebSocket**：`js/websocket-manager.js` 实现实时视窗状态同步
- **Google Fonts**：Noto Sans SC + Material Icons Round

## 本地运行

```bash
# 任意静态服务器即可，例如：
npx serve .
# 或
python3 -m http.server 8080
```

然后打开 `http://localhost:8080`。

## PWA 安装

在支持 PWA 的浏览器（Chrome / Edge / Safari）中，地址栏会出现安装按钮，点击即可将应用添加到桌面。

## 目录说明

```
.
├── pic/              # 场景壁纸图集
├── chaunghua/        # 节日主题图片（圣诞、万圣节、新年）
├── chuanghu/         # 创户素材
├── js/
│   └── websocket-manager.js
├── video_data.js     # 场景数据配置
├── sw.js             # Service Worker
├── manifest.webmanifest
└── *.html            # 各功能页面
```

---

#Flux南客松S2
##硬件demo
<img width="343" height="446" alt="截屏2026-05-02 18 02 21" src="https://github.com/user-attachments/assets/caa91b9e-fb74-4326-a119-f8a6ab9dcb01" />
