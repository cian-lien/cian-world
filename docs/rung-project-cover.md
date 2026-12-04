# Rung 项目卡片

更新日期：2026-12-04。

## 内容来源

- [GitHub 主页](https://github.com/cian-lien/cian-lien/blob/main/README.md)：确认项目名称为 Rung，定位为开源求职冲刺全流程工作台。
- [Rung README](https://github.com/cian-lien/rung/blob/main/README.md)：确认 A4 排版、本地 ATS 诊断、JD 匹配、AI Diff 审阅、模拟面试、PDF 导出及脱敏分享能力。AI 功能需配置 BYOK，在线分享需配置云端。
- [Web 依赖](https://github.com/cian-lien/rung/blob/main/apps/web/package.json)与 [API 依赖](https://github.com/cian-lien/rung/blob/main/apps/api/package.json)：核对卡片展示的 React、TypeScript、TanStack Start、Hono、tRPC、AI SDK 和 PostgreSQL。

项目中英文介绍与技术标签位于 `src/content/site.ts`。封面为品牌主题插画，不是应用界面截图。

## 封面生成

使用内置 imagegen 工具生成，再转为 1200 × 800 WebP，保存至 `src/content/project-covers/rung.webp`。沿用作品集的 3:2 横幅、柔和立体材质、大标题与右侧主体布局。

最终提示词：

```text
Use case: stylized-concept.
Asset type: finished portfolio project cover, landscape 3:2 ratio, ideally 1536x1024.
Primary request: Create a refined tactile 3D illustration for "Rung", an open-source job search preparation workbench with resume editing, AI review and mock interviews.
Scene/backdrop: seamless pale powder-blue studio backdrop, subtle handmade paper grain, softly lit, quiet warm cream highlights.
Subject: On the right, an upright warm-white A4 resume sheet with folded upper corner, raised blue geometric profile avatar and neatly aligned blue lines representing resume sections. A small pale mint accepted-edit checkmark is attached to the paper. The resume rests on a compact set of three ascending rounded blue steps, giving a clear metaphor for career progress and the name Rung. One small sculptural blue four-point AI sparkle floats near the paper. Keep the arrangement calm, with a small number of large simple objects.
Style/medium: premium clay and paper 3D miniature, soft rounded edges, tactile matte surfaces, realistic soft contact shadows. Friendly editorial illustration consistent with a cozy 3D personal portfolio. No actual app screenshot or interface.
Composition/framing: landscape 3:2, generous negative space across left 40%, sculptural objects occupy right 55%. Entire scene visible, nothing cut off. Large readable wordmark on the left, centered vertically, dark navy heavy clean sans-serif.
Text (verbatim): "Rung". Exactly this one word with capital R and lowercase ung, no other words or letters anywhere. Make it highly legible when shown as a small card.
Color palette: pale blue, cobalt blue, warm white, dark navy, tiny mint detail.
Avoid: old project name, slogans, technology logos, fake UI, watermark, borders, busy decorations, glossy plastic, tiny illegible text.
```
