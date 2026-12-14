# 项目先导课 · 课堂作业归档

海口经济学院 项目先导课（2024 级 城乡规划）课堂作业的静态部署归档。
本仓库把课程中此前以各类在线链接形式提交的作业，统一还原为可独立运行的静态页面，托管在 GitHub Pages 上，打开即可查看，无需登录。

**刘冉楠** ｜ 城乡规划 ｜ 24 城乡规划（本）1 班 ｜ 2024 级

**在线地址：<https://nlnyz.github.io/nan/>**
链接对照表（含可直接复制的新旧地址映射）：<https://nlnyz.github.io/nan/links.html>

---

## 目录

| 路径 | 作业 | 形态 |
|---|---|---|
| `haikou-campus-3d/` | 海口经济学院 · 三维校园 | 三维 / WebGL |
| `haikou-pano/` | 海口校园 · 全景漫游 | 全景 |
| `canteen-3d/` | 东苑食堂 · 整栋三维导览 | 三维 + CAD 复原 + SKP 源文件 |
| `canteen-floor-one/` | 东苑食堂 · 楼层分层导览 | 三维 / 整栋拼合 |
| `canteen-1f-3d/` | 东苑食堂 · 一层三维（独立版） | 三维 / 单页 |
| `canteen-1f-astral3d/` | 东苑食堂 · 一层 Astral3D 编辑工程 | 三维编辑器工程包 |
| `canteen-1f-chili3d/` | 东苑食堂 · 一层 Chili3D 位置校对 | 三维 / 单页校对 |
| `nanyang-street-3d/` | 南洋小街 · 北侧街巷三维 | 三维 / 街巷漫游 |
| `nanyang-survey/` | 南洋小吃街 · 调研数据表 | 数据表（xlsx / md / json） |
| `canteen-features/` | 东苑食堂 · 功能清单 | 清单 |
| `canteen-menu/` | 东苑食堂 · 菜单价目 | 价目表 |
| `gesture-magic/` | 手势魔法盒 | 交互 / 手势识别 |
| `reel/` | Motion Reel · 15 秒动态图形 | 视频（1080p / 60fps） |
| `ref-xiaohongshu/` | 参考 · 小红书「食堂 3D 模型」检索 | 外部链接说明 |
| `ref-tripo3d/` | 参考 · Tripo3D 模型库 | 外部链接说明 |

根目录 `index.html` 为总入口，按四类形态分组索引全部作业。

## 关于体积

`canteen-3d/` 含 5 份 SKP 源文件（约 62 MB），`canteen-1f-astral3d/` 为完整编辑器前端（约 138 MB），二者合计占仓库大部分体积。
原始实拍照片（约 92 MB）未纳入仓库——网页运行不需要，且 `canteen-3d` 各楼层页面已把贴图内嵌进单文件 HTML。

## 已知限制

- `canteen-1f-astral3d/` 的 Astral3D 编辑器依赖服务端接口，纯静态托管下界面可打开但场景不会自动载入。需本地执行 `node serve.mjs` 后访问。页面内已有说明。
- `ref-xiaohongshu/`、`ref-tripo3d/` 为第三方平台内容，无法镜像，仅保留入口与用途说明。

## 技术说明

全部页面为纯静态资源，无构建步骤、无外部 CDN 依赖（`nanyang-survey` 的 Markdown 渲染除外，失败时自动降级为下载查看）。
三维页面基于 three.js，模型几何以 base64 内嵌或独立二进制文件形式随页面加载。
