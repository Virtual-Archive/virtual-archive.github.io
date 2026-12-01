# Virtual Archive / 虚拟档案馆

面向虚拟主播的社区档案与辅助工具集合。本仓库是 Virtual Archive 组织的根门户，
部署于 GitHub Pages，为未来的主播歌单、直播档案与社区工具子项目提供统一入口。

- 站点地址：https://virtual-archive.github.io/
- 组织主页：https://github.com/Virtual-Archive

## 当前内容

门户页面包含：

- 站点介绍与定位说明
- Joy_is_fine 歌单入口（已上线）
- 直播档案、社区工具两个 Coming Soon 入口
- 响应式布局、深色主题与基础无障碍支持

页面为纯静态实现，不包含后端、数据库、第三方字体 CDN、外部 JS 或统计/追踪脚本。

## 子项目

- [Joy_is_fine 歌单](https://virtual-archive.github.io/joy-is-fine-songlist/)：96 首社区整理曲目，支持搜索、歌手筛选、随机选歌与复制歌名。

## 目录结构

```text
.
├── index.html          # 门户页面
├── assets/
│   ├── style.css       # 样式（含深色主题与响应式布局）
│   ├── main.js         # 少量渐进增强脚本（页脚年份）
│   └── favicon.svg     # 站点图标
├── .nojekyll           # 跳过 Jekyll 处理，直接发布静态文件
├── .gitignore
└── README.md
```

## 本地预览

无需构建，直接启动任意静态文件服务器即可：

```bash
python3 -m http.server 8000
```

然后访问 http://localhost:8000/ 。

直接双击打开 `index.html` 也可以查看页面，但使用本地服务器更接近 GitHub Pages 的行为。

## 部署

GitHub Pages 使用 **Deploy from a branch** 模式：

| 配置项 | 值 |
| --- | --- |
| Source | Deploy from a branch |
| Branch | `main` |
| Directory | `/ (root)` |
| HTTPS | 启用 |

推送到 `main` 后，GitHub Pages 会自动构建并发布。构建状态可在仓库的
Actions / Pages 设置中查看。

## 未来项目结构

本仓库只作为组织根门户。不同虚拟主播的歌单与档案将使用独立仓库并分别启用 Pages：

```text
Virtual-Archive/
├── virtual-archive.github.io   # 组织门户（本仓库）
├── songlist-template           # 歌单模板
├── vtuber-a-songlist
├── vtuber-b-songlist
└── vtuber-a-archive
```

对应访问路径：

```text
https://virtual-archive.github.io/
https://virtual-archive.github.io/vtuber-a-songlist/
https://virtual-archive.github.io/vtuber-b-songlist/
https://virtual-archive.github.io/vtuber-a-archive/
```

## 内容与版权

本站不收录受版权保护的立绘、图片或音频，仅保存可公开引用的信息及指向原始来源的链接。
