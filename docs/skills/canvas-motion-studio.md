# `canvas-motion-studio` 使用说明

> **定位**：通用的**本地零构建 HTML5 Canvas 2D / 离屏 WebGL Shader + Web Audio 动效与透明视频素材工作台 Skill**。
> **适用范围与兼容说明**：
> - **适用场景**：既可用于生成单个可编辑透明视频贴片（标题卡、底部信息条 Lower-Third、片尾评分、优缺点清单、角标水印、转场遮罩 Stinger、无缝循环背景），也支持编排更长的程序化 MG 动画、多段序列，以及基于零依赖离屏 WebGL/GLSL 的程序化 3D 光照几何、液态玻璃、流体与 Shader 特效（支持横屏 `16:9` / 竖屏 `9:16` / 自定义分辨率）。
> - **运行环境**：纯静态 HTML/JS，**无需 Node / Vite 构建、无需启动本地服务器**，直接用最新版 **Chrome / Edge** 双击 `index.html` 即可在 `file://` 下离线运行并录制导出。
> - **导出格式**：基于浏览器原生 **WebCodecs 离线逐帧渲染（60fps 恒定帧率零掉帧）**，按当前画布底色所见即所得导出 **透明通道 WebM（VP8/VP9 Alpha + Opus）**、深色/浅色/绿幕/蓝幕 WebM、**60fps 无损 PNG 序列帧 (`.zip`)**、**48kHz 独立 `.wav` 音效** 以及 **OBS 纯净透明浏览器源模式**；附带 `ffmpeg` 一键转无损透明 ProRes 4444 `.mov` 命令。
> - **设计原则**：Skill 本体**完全风格中立**且**不预设动效结构**，所有视觉风格与节奏完全由用户在交互访谈中自由定义。

---

## 一、这个 Skill 能帮你做什么？

1. **先访谈、再制作**：在你提出模糊想法时，先用 3~5 个精简问题对齐字段内容、美术风格与明确要避开的元素、版式、动效结构与时长、音效需求，减少反复返工。
2. **一键初始化本地静态 WebUI 工作台（`SnoAkari / Canvas Motion Studio`）**：
   - 支持 **中 / 英双语切换**（`EN / 中文`）；
   - 左侧集中管理你历史上生成过的所有场景模块（支持搜索与分类）；
   - 右侧参数面板由场景模块的声明式 `schema` 自动生成，修改文案/颜色/滑块实时生效并自动本地记忆；
   - 底部统一提供时间轴拖拽、单次/循环切换、时长调整与多种导出格式。
3. **增量式插件化扩展**：之后每次需要新素材，AI 只需在 `scenes/` 目录新增一个独立 JS 模块并在 `engine/manifest.js` 注册一行，复用稳定的宿主与导出能力，不会破坏已有素材。

---

## 二、怎么用？（直接这样对 AI 说）

安装或挂载本仓库后，在对话中直接描述你想做的视频素材或动画即可触发：

### 1. 初始化工作台并创建第一个素材
> “用 `canvas-motion-studio` 在 `D:\VideoAssets` 里帮我搭一个视频素材工作台，然后做一个简约文艺风格的片尾评分卡，能填 0~10 分、汉字评价和一句话简评，时长 6 秒，不要科技发光效果。”

### 2. 往已有工作台追加新素材
> “在我的 `canvas-motion-studio` 工作台里新增一个章节转场标题卡，要胶片电影感、无底框纯字，时长 3.5 秒，带一点柔和翻页声。”

### 3. 制作无缝循环素材或转场遮罩
> “帮我用 `canvas-motion-studio` 做一个 1080p 无缝循环的极简右下角水印角标，轻轻呼吸发光，默认开启循环播放。”

### 4. 制作多段序列 / 长动画
> “帮我做一个 15 秒的竖屏（9:16）优缺点逐条弹出对比动画，支持我在面板里自由输入多行优点和缺点文字，配轻快木质点击音效。”

---

## 三、你会得到什么输出？

1. **首次使用**：在指定目录生成完整的零构建静态工作台（`index.html`、`engine/lib.js`、`engine/exporter.js`、`engine/studio.js`、`engine/studio.css`、`engine/manifest.js` 与极简参考示例 `scenes/demo-snoakari.js`）；
2. **每次新增**：在 `scenes/<id>.js` 生成符合统一协议的新场景模块并自动注册到 `engine/manifest.js`，双击 `index.html` 即可实时调参并导出剪辑素材。

---

## 四、单独安装本 Skill

```bash
npx skills add Licne/snoakari-aigc-skills --skill canvas-motion-studio
```

> 内部文件说明：[`SKILL.md`](../../skills/canvas-motion-studio/SKILL.md) 为 AI 主流程指令，[`references/scene-contract.md`](../../skills/canvas-motion-studio/references/scene-contract.md) 为模块接口与 Canvas/WebAudio 原语规范，[`references/webgl-shader-guide.md`](../../skills/canvas-motion-studio/references/webgl-shader-guide.md) 为按需加载的离屏 WebGL / 程序化 3D Shader 指南，[`references/style-and-motion-guide.md`](../../skills/canvas-motion-studio/references/style-and-motion-guide.md) 为中立风格词表与动态结构参考，`assets/studio/` 为内置静态 WebUI 宿主模板。
