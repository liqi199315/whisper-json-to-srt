# NOW.md

## 2026-12-15 SEO 与架构三项优化（本地 worktree 验证通过，未推送未部署）

- 改动 1：`/capcut-json-to-srt/` 保持 `seoTitle` 不变，重写 `metaDescription` 将免费、浏览器本地、零上传、无体积限制置前；`where-file` guide 补充 Windows `Win + R` 与 macOS App Support 第二路径；`[preset].astro` 新增三枚纯前端路径复制按钮（375px 下自动换行且零横向溢出）；`capcut-json-to-srt` 加入 `premiere-pro-srt-import`、`davinci-resolve-subtitle-import-error`、`whisper-verbose-json-to-srt` 的相关推荐并替换最弱关联项。
- 改动 2：新增 `whisper-hallucination-sample` 故障样本（连续 3 次 `Thank you for watching.`，含 overlap、reversed-range、zero-duration），切换为 `/whisper-hallucination-timestamp-desync/` 的 `defaultSampleId`，首屏 `timeline-qc-summary` 即显示 warning 与 5 warnings / 2 notes；文案改为左侧 JSON 输入框或导出 `.srt` 中删重复段，明确右侧预览只读；guide 代码升级为 `faster-whisper` 的 `vad_filter=True`、`vad_parameters=dict(min_silence_duration_ms=500)`、`condition_on_previous_text=False`、`word_timestamps=True` 配置，并补充与 WhisperX (`wav2vec2`) 强制对齐的切换对比。
- 改动 3：`BaseLayout.astro` 的 Organization 补充 `sameAs` 与 `email`；仅主预设工具页或显式 `isToolPage` 的 5 个字幕工具页输出 `WebApplication`，信任页 `/about/`、`/privacy/`、`/terms/` 不输出；工具页 `featureList` 按当前 `preset` 动态生成；AdSense 注入改为 `PUBLIC_ENABLE_ADSENSE=true` 显式门控，默认构建不输出 `adsbygoogle.js`，`public/ads.txt` 保留；删除 3 个信任页内联重复 JSON-LD，统一由 `BaseLayout` 输出唯一 `@graph`；`seo-preflight.mjs` 改为信任页要求 `Organization` + `BreadcrumbList` 并禁止 `WebApplication`，校验全站每页恰好 1 个 JSON-LD 块，并校验默认构建无 `adsbygoogle.js`。
- 实测：`PUBLIC_SITE_URL=https://jsontosrt.com PUBLIC_GA4_MEASUREMENT_ID=G-085WZLBQ8F npm run verify:all` 退出码 0；Vitest 8 文件 185 项通过；Astro 构建 28 页/27 路由；`seo:check` `ok: true`（27 路由、39 必需文件、28 HTML、2489 条内链）；Playwright Chromium 15/15 通过（含新增幻觉页 QC 与 CapCut 复制按钮 375px 断言）。产物核查：3 个信任页各 1 个 JSON-LD 且无 `WebApplication`；幻觉页含新样本与 `.qc` 告警；28 个 HTML 均无 `adsbygoogle.js`；`dist/ads.txt` 存在。
- 边界：本地 worktree 验证通过，未推送未部署。

## 2026-12-08 发布清单路径修复（已推送、已部署）

- `package.json` 的 `release:manifest`、`release:check` 加上与 contractorfx 相同的相对路径存在性判断，找不到时回退到主仓绝对路径。本地提交 `ff9c327`（main）。
- 全新会话核验通过：修复前在外盘 worktree 里 `npm run release:manifest` 报 MODULE_NOT_FOUND 且不写文件；修复后退出码 0，写出 27 条路由的 `dist/release.json`。证据在 `/Volumes/WorkSSD/Scratch/100x-faster/indie-sites/verify/evidence-r1/`。
- 限制：回退用的是本机绝对路径，换机器或换主仓路径仍会失败；建议后续改为从 git 根或环境变量解析。
- 部署（用户授权）：`verify:all` 退出码 0（单测 184、端到端 13、1 次构建 27 条路由），带 `PUBLIC_SITE_URL`、`PUBLIC_GA4_MEASUREMENT_ID` 跑 `npm run cf:deploy`。Worker Version 以 `npx wrangler deployments list` 为准。源码内容与上一版线上一致，只有 `release.json` 被更新。
- 线上核对：`release:check` 路由 27/27、measurementId、commit `a1f139fa3ea6` 全部 match；站点地图 27 个 URL 全部 HTTP 200 且页面含 `G-085WZLBQ8F`。后续如再提交文档，`release:check` 会因 HEAD 超前报 `commit_mismatch`，属预期。

## 2026-12-02 内容去重（仅本地工作树，未部署）

- 首页保留完整目录；18 个 ASR 子页与 5 个字幕工具页改为 4 至 5 个相关短链接，精简跨页重复说明，并补充重点页面的字段和排错检查。标题与 27 条路由保持不变。
- 本地 Node 24.16.0 / Chromium 构建实测：严格静态门禁 Gate 1 的最大相似度由 64.58% 降至 37.70%，高相似对由 171 降至 17；Gate 2 命中 0。该筛查不代表 AdSense 审核结论。
- 单元测试 184 项、端到端测试 13 项通过；SEO 校验 27 条路由通过；27 条路由的 375px 和 1440px 浏览器视口无横向溢出，代表页在 1x/2x DPR 几何检查通过。28 个构建页面标题与改动前一致。
- `verify:all` 在发布清单步骤失败：外盘工作树的相对路径找不到共享脚本，绝对路径入口也按正式仓保护拒绝写入。本地使用共享脚本的清单生成函数生成临时构建清单后，SEO 检查通过；CLI 和 Astro 构建成功。此清单不是正式发布清单，未推送或部署。

## 当前阶段（2026-11-15）

- **项目路径**：`/Users/dake/Projects/aiapp/30_products/whisper-json-to-srt/`
- **代码提交（2026-11-15 上线）**：`main` 已 rebase 到远端 `c15b4b3`（GA4 `subtitle_converted` 事件）之上，本地提交为 `592c413` 发布清单、`6be2963` 时间轴 QC、`4f2496c` 最终文档。三个提交均已 push 到 `origin/main`。`4571298` 只作 C01 之前的源码基线，不是当前代码提交。
- **线上版本（2026-11-15）**：`npx wrangler deploy` 成功，线上 `/release.json` 的 commit 与部署时的 `git rev-parse HEAD` 一致，`npm run release:check` 输出 `match`；14 条路由全部 HTTP 200，页面含 `G-085WZLBQ8F`。Worker Version ID 以 `npx wrangler deployments list` 为准，不在文档里固定。
- **GA4 注入事故与修复（2026-11-15）**：本轮第一次部署漏了 `PUBLIC_GA4_MEASUREMENT_ID`，线上页面落成 `G-PENDING000` 占位符，而 `release:check` 仍报匹配（清单读的是注册表，不是构建产物）。已用 `PUBLIC_SITE_URL=https://jsontosrt.com PUBLIC_GA4_MEASUREMENT_ID=G-085WZLBQ8F` 重建并重新部署；共享清单脚本新增“每个构建 HTML 必须含注册表 measurement ID”的强制校验，测试 10/10。今后构建必须显式带环境变量。
- **C02 最终核对（rebase 后，2026-11-15）**：`npm run verify:all` 退出码 0（Vitest 57/57，Playwright 8/8，14 路由，26 个产物）。CLI overflow `--fail-on-qc` 退出码 3 且不写文件。
- **正式生产域名**：`https://jsontosrt.com`（2026-11-12 已部署 Cloudflare Worker 并绑定主域名；当时线上首页与 6 种搜索爬虫请求返回 HTTP 200）。`2026-11-15` 重新核验：线上站点地图 14 个 URL 与本地一致，14 条路由全部 HTTP 200，线上 `/release.json` 与本地 commit 匹配。
- **代码仓库**：`https://github.com/liqi199315/whisper-json-to-srt` 当前为公开仓库。`2026-11-15` 用 `gh repo view` 读到 `visibility: PUBLIC`、`isPrivate: false`；仓库事件里 `2026-11-12T06:34:28Z` 有 `PublicEvent`。
- **联系邮箱**：`hello@jsontosrt.com` 与 `privacy@jsontosrt.com` 已启用 Cloudflare Email Routing，转发至 `liqi199315@gmail.com`（2026-11-12 核验：`enabled: true, status: ready`；本轮未重查）
- **90 天试验窗口**：`2026-11-12` 至 `2027-02-10`（详见 `PLAN_90DAY.md`）
- **主关键词**：`whisper json to srt converter`
- **内容路由**：源码与本地构建现为 27 条（19 个 ASR JSON 转换与排错页 + 5 个纯前端字幕工具页 `/merge-subtitles/`、`/fix-subtitle-encoding/`、`/srt-to-json/`、`/ttml-to-srt/`、`/smi-to-srt/` + 3 个信任页 `/about/`、`/privacy/`、`/terms/`）。2026-11-17 完成 AdSense 合规、首发 6 页 guides 增厚与 6 个高意图新工具子路由扩充；2026-11-23 上午追加 2 个 Whisper 时间轴排错长尾页，同日晚完成 4 组纯前端字幕工具底层引擎与 5 个新工具路由扩充。
- **当前流量与转化基线**：不再是全盲。`2026-11-15` 只读报表（`--no-write`，退出码 0）：
  - GA4 属性 `564001579`，窗口 `28daysAgo` 至 `yesterday`，报告生成于 `2026-11-14T16:44:23.166Z`：69 用户、69 会话、12 个互动会话、81 次浏览、`subtitle_export` 2 次。来源为直接 54、Bing 自然 12、Product Hunt 3。这是站内会话，不是搜索点击。
  - Google Search Console `sc-domain:jsontosrt.com`，窗口 `2026-10-16` 至 `2026-11-12`：点击 0、曝光 0、查询与页面均为空。
  - Bing Webmaster `https://jsontosrt.com/`，脚本默认 28 天：点击 0、曝光 0。
  - 未知：这三份报表之后的增量、Google 站点地图当前处理状态、收录页数，以及 5 个长尾页是否已经再次提交 IndexNow。提交不代表收录。五个长尾页本身已在 `2026-11-15` 的线上站点地图中核实，不再是未知。

## 已就绪资产清单

- **多方言类型契约（`src/lib/types.ts`）**：覆盖 `openai-verbose-json`、`openai-diarized-json`、`whisperx-diarized`、`whisper-cpp`、`deepgram-nova`、`assemblyai-utterances`、`capcut-draft` 七种输入方言与 `srt`、`vtt`、`txt`、`csv` 四种导出格式。faster-whisper 与 Premiere 修复页复用 Whisper `segments` / `words`，不另建解析器。Deepgram utterances 复用已有 Deepgram 解析器。
- **27 个静态内容路由（19 个 ASR JSON 工具路由 + 5 个纯前端字幕工具路由 + 3 个 E-E-A-T 信任页）**：
  1. `/`（Whisper JSON to SRT 主转换器）
  2. `/whisper-verbose-json-to-srt/`（OpenAI `verbose_json` 词级时间轴转 SRT）
  3. `/whisper-json-to-vtt/`（Whisper JSON 转 WebVTT）
  4. `/whisperx-diarized-json-to-srt/`（WhisperX 多说话人 diarization 转 SRT）
  5. `/whisper-cpp-json-to-srt/`（`whisper.cpp` `-oj` / `-ojf` JSON 转 SRT）
  6. `/short-video-caption-splitter/`（短视频单行 <=16 字符字幕重切分预设）
  7. `/faster-whisper-srt/`（faster-whisper `segments` / `words` JSON 转 SRT，页内附写入 JSON 的 Python 片段）
  8. `/premiere-pro-srt-import/`（从原始 JSON 重导出 Premiere 可导入的 UTF-8 无 BOM、逗号毫秒、cue 之间单空行 SRT）
  9. `/capcut-json-to-srt/`（明文 `draft_content.json` / `draft_info.json` 转 SRT；CapCut / 剪映 6.0+ 与模板工程加密文件明确拒绝）
  10. `/gpt-4o-transcribe-diarize-srt/`（OpenAI `diarized_json` 的 `speaker` / `start` / `end` 转 SRT）
  11. `/deepgram-json-to-srt/`（Deepgram `results.utterances` 说话人样本转 SRT，不重建解析器）
  12. `/assemblyai-json-to-srt/`（AssemblyAI utterances 毫秒时间轴与说话人转 SRT）
  13. `/broadcast-subtitle-qc-standards/`（Netflix、BBC、EBU 广播级 CPL/CPS 行业标准与时间轴 QC 规范）
  14. `/elevenlabs-scribe-json-to-srt/`（ElevenLabs Scribe 字级时间轴转 SRT/WebVTT）
  15. `/aws-transcribe-json-to-srt/`（Amazon AWS Transcribe items 标点吸附与时间轴转 SRT）
  16. `/davinci-resolve-subtitle-import-error/`（DaVinci Resolve 达芬奇字幕导入报错、重叠与丢帧排错）
  17. `/whisper-hallucination-timestamp-desync/`（Whisper 静音幻觉循环、时间戳漂移与剪除排错）
  18. `/whisper-json-missing-word-timestamps/`（Whisper JSON 缺少 `words` 数组时按字符比例切分 SRT，不能还原未存储的停顿）
  19. `/whisper-overlapping-out-of-order-cues/`（Whisper 重叠、乱序与倒序 cue 原样导出，并报告 overlap 与 reversed-range）
  20. `/merge-subtitles/`（2-10 轨 SRT/VTT 合并：Stacked 双语叠行 / Interleave 交错 / Sequential 顺延拼接 + 逐 cue 漂移/重叠预览 + Timeline QC）
  21. `/fix-subtitle-encoding/`（原始 `ArrayBuffer` + 原生 `TextDecoder` 11 编码打分、乱码前后 10 cue 对比、UTF-8 BOM 与 LF/CRLF 导出 + Timeline QC）
  22. `/srt-to-json/`（SRT/VTT/ASS 反向转 OpenAI `verbose_json` / Deepgram `utterances` / Generic Timestamped JSON，闭环 JSON -> SRT -> JSON 往返）
  23. `/ttml-to-srt/`（TTML/DFXP XML + SBV/LRC/ASS 文本字幕转 UTF-8 SRT/VTT，支持偏移、重排与 Timeline QC，不含位图 OCR）
  24. `/smi-to-srt/`（SAMI `.smi` + SBV/LRC/ASS 文本字幕转 UTF-8 SRT/VTT，支持偏移、重排与 Timeline QC）
  25. `/about/`（100% 浏览器内存架构说明、SRT/WebVTT 时间戳测试规范、ASR 方言矩阵、非官方独立声明与 `hello@jsontosrt.com` 联络方式）
  26. `/privacy/`（零上传内存处理承诺、GA4 匿名化、Google AdSense / DoubleClick Cookie 披露、opt-out 与 GDPR/CCPA 摘要）
  27. `/terms/`（MIT 开源工具使用许可、播出前字幕时间轴人工复核责任、`rel="sponsored"` 赞助与联盟披露规范）
- **时间轴 QC（`src/lib/timeline-qc.ts`）**：`convertAsrJson` 返回 `qc` 报告，稳定 issue code 为 `invalid-time`、`unrepresentable-time`、`negative-time`、`reversed-range`、`zero-duration`、`overlap`、`empty-segment`、`empty-cue`、`offset-clamped`，每条带 severity、segment/cue 的 1-based 位置、原值和时间轴说明。非有限值（JSON `1e999`）和毫秒时间戳溢出的有限值（`1e308`）不再输出 `00:00:00,000`：受影响 segment 被省略并计数，全部被省略时转换失败并返回 QC 明细；`formatTimestamp` 对非有限值抛 `RangeError`。倒序保留原时间不改写，重叠只报告不移动 cue，空段省略并计数。负输入时间钳到 0 并报告；负用户偏移导致越过 0 的 cue 钳到 0 至 0.05 秒并记 `offset-clamped`，不误报为倒序。页面的 `timeline-qc-summary` / `timeline-qc-issues` 常驻显示汇总和明细，复制或下载后 `export-status` 标出导出风险，另有 `.qc.txt` 报告下载，SRT 内不写注释；QC 文案和报告不含转写正文。
- **独立 Node ESM CLI（`bin/json-to-srt.mjs`）**：通过 `npm run build:cli`（esbuild）编译，直接复用 `src/lib/subtitle-engine.ts`，支持 `--input`、`--output`、`--format srt|vtt|txt|csv`、`--max-chars`、`--max-lines`、`--offset-ms`、`--speaker` / `--no-speaker`、`--fail-on-qc` 与 stdin 管道。有 QC 问题时把纯文本报告写到 stderr；`--fail-on-qc` 在 QC 有 error 时退出码 3 且不写输出。`tests/cli.test.ts` 共 13 项端到端 CLI 测试。
- **栅格化社交卡片与双 IndexNow 凭据**：通过 Playwright 栅格化生成 `public/og-image.png`（1200x630）与 `public/github-social-preview.png`（1280x640），`BaseLayout.astro` 引用 PNG 卡片与 `og:image:type`；生成 `public/a8f4c2e91b7d40639e5a12c8d4f07b31.txt` 响应搜索引擎默认探查。
- **构建后全量 SEO 门禁（`scripts/seo-preflight.mjs`）**：默认源站 `https://jsontosrt.com`，校验全部 34 个必需产物（22 个路由 HTML + `404.html`、`sitemap-index.xml`、`robots.txt`、`llms.txt`、`_headers`、`og-image.svg`、`og-image.png`、`github-social-preview.png`、`site.webmanifest`、`indexnow-key.txt`、`a8f4c2e91b7d40639e5a12c8d4f07b31.txt`、`release.json`）、唯一 `<title>` / `<meta name="description">` / 精确 `<link rel="canonical">` / `<meta property="og:image">`（断言以 `/og-image.png` 结尾）/ 唯一 `<h1>`、19 个工具页 `WebApplication` + `FAQPage` JSON-LD 与 3 个信任页 `Organization` / `BreadcrumbList` / `WebApplication` JSON-LD、PNG 尺寸与 magic bytes 校验、双 IndexNow 一致性、`_headers` 安全头、全站内链可达性，以及零占位符与零长破折号。
- **Playwright 端到端测试（`tests/e2e/converter.spec.ts`，共 8 条）**：覆盖首页 SRT -> VTT 切换、短视频 16 字单行切分断言、>2.5MB OpenAI `verbose_json` 上传与 `.srt` 下载、非法 JSON 报错与恢复、GA4 `window.dataLayer`（`config` 与 `subtitle_export` 含 `output_format`）且 `127.0.0.1` 以外外部请求数为 `0`、`375x812` 移动端零横向溢出与页脚 `/privacy/`、`/about/` 跳转 HTTP 200 + 可见 `<h1>`、13 个长尾页的预载样本/逗号毫秒 SRT/`subtitle_export`/`375px` 零横向溢出，以及粘贴和上传 QC fixture 后的汇总、明细、复制/下载风险提示、`.srt` 实际下载对照和 `.qc.txt` 报告下载。
- **生产上线操作手册（`LAUNCH_CHECKLIST.md`）与发布物料包（`LAUNCH_KIT.md`）**：整理好站长复制即用的域名购买、Cloudflare Workers 部署（可用 `_ops/research/indie-site-workflow-20261112/tools/cf-zone-bootstrap.mjs` 自动化）、Email Routing、GSC/Bing/IndexNow 提交、GA4 数据流与 `40_shared/analytics-sites.yaml` 注册片段；`LAUNCH_KIT.md` 包含 X 25s 演示脚本、痛点搜索关键词与回复、HN Show 提示点、Reddit 角度与目录站文案。

## 上线状态与待办

- `2026-11-12`：生产地址 `https://jsontosrt.com` 已绑定 Cloudflare Worker，版本 `1e1de410-8c17-4e72-8ead-b922a1cc0f61`。`www` 返回 301 至主域名。
- GA4 属性 ID `564001579`，数据流 ID `16325797678`，衡量 ID `G-085WZLBQ8F`。已配置 14 个月保留、关闭站内搜索和表单交互增强衡量，并确认 `subtitle_export` 关键事件。
- Google Search Console 域名属性 `sc-domain:jsontosrt.com` 已验证，服务账号和 `liqi199315@gmail.com` 均为所有者。站点地图 `https://jsontosrt.com/sitemap-index.xml` 提交返回 204，读取返回 200，Google 处理状态为待处理。
- IndexNow 于 `2026-11-12` 接受 9 个网址，HTTP 202；接受提交不代表已收录。
- `2026-11-12`：Cloudflare Zone `58c1590cb36fa9e33c7e66176d01f600`（`jsontosrt.com`）状态 `active`。Email Routing 为 `enabled: true, status: ready`。`hello@jsontosrt.com` 与 `privacy@jsontosrt.com` 转发至 `liqi199315@gmail.com`。MX、SPF、DKIM 与 `_dmarc` TXT 已锁定。
- `2026-11-12`：已在 `../../40_shared/analytics-sites.yaml` 登记 `whisperjsontosrt`（`ga4_property_id: "564001579"`，衡量 ID `G-085WZLBQ8F`，`sc-domain:jsontosrt.com`，`https://jsontosrt.com/`）。
- `2026-11-12`：Bing Webmaster Tools 已验证（`IsVerified: true`，经由 Cloudflare 未代理的 `verify.bing.com` CNAME）。站点地图 `https://jsontosrt.com/sitemap-index.xml` 已通过 `SubmitFeed` 提交。
- `2026-11-12`：`ga4-report.mjs`、`gsc-report.mjs`、`bing-report.mjs` 与 `analytics-registry.test.mjs` 均退出码 `0`。邮箱转发、Bing、共享统计注册与报表连通性检查已完成。
- `[人工]` 剩余：按 `LAUNCH_KIT.md` 发布社区帖（Show HN、Reddit、X）。Product Hunt 已在 `2026-11-15` 的 GA4 来源里出现 3 个会话，但是否完成正式发布、以及 Show HN、Reddit、X 是否已发，本轮没有核验。GitHub 仓库可见性已不是待办：`https://github.com/liqi199315/whisper-json-to-srt` 当前为公开仓库。
- 线上五个长尾页已在 `2026-11-15` 核实（站点地图 14 个 URL 与本地一致）。已知的 Worker 版本记录仍是 `2026-11-12` 的 `1e1de410-8c17-4e72-8ead-b922a1cc0f61` 与 `9df17e9b-8c95-43bc-89bc-9585393b189c`。线上没有 `release.json`，任何本地 commit 都未证明已上线。`4571298` 只作 C01 之前的源码基线，C02 代码提交是 `57de751`。本轮没有执行部署。

## 下一步第一动作

- `[人工]` 核对 `LAUNCH_KIT.md` 里 Show HN、Reddit、X 是否已发；Product Hunt 只确认到来源会话，不记为发布完成。GitHub 仓库保持公开，不再做「私有改公开」。
- 2026-11-15 已把全部 14 条 URL 重新提交到 IndexNow（HTTP `202`）。GSC 与 Bing 的站点地图已是当前 14 条，无需重复提交；后续看 GSC 处理结果与自然曝光。

## 行动记录

- `2026-11-12` `[AI]`：完成 MVP `P0-1` 与 `P0-6`，跑通初始 6 路由静态构建、Vitest 18/18 单测与 Playwright 4 条基础转换路径。
- `2026-11-12` `[AI]`：完成正式生产化升级并迁入 `30_products/whisper-json-to-srt/`，统一商标安全主域名 `https://jsontosrt.com`；新增 `/about/`、`/privacy/`、`/terms/` 三个 E-E-A-T 信任页；升级 `scripts/seo-preflight.mjs` 覆盖 9 路由 + 8 静态资产与 `og:image` 校验；在 `tests/e2e/converter.spec.ts` 新增 GA4 `window.dataLayer` 零外连断言与 `375x812` 移动端零溢出 + 信任页导航测试；编写 `LAUNCH_CHECKLIST.md` 全流程上线命令手册。
- `2026-11-12` `[AI]`：完成站点加固 6 大项：通过 Playwright 栅格化生成 1200x630 og-image.png 与 1280x640 github-social-preview.png，BaseLayout.astro 切换 og:image 与 twitter:image；.gitignore 补充 .env 与 .dev.vars 秘钥防护；public/_headers 补充预览域名 noindex、X-Content-Type-Options、X-Frame-Options、HSTS 与 CSP/权限策略；生成双 IndexNow 文件 a8f4c2e91b7d40639e5a12c8d4f07b31.txt；构建 esbuild CLI bin/json-to-srt.mjs 并新增 tests/cli.test.ts（单测增至 29 项）；编写 LAUNCH_KIT.md 与升级 README.md；升级 scripts/seo-preflight.mjs 覆盖 20 项产物校验；verify:all 全流程（Vitest 29/29、astro build、seo:check、Playwright 6/6）全部退出码 0。

- `2026-11-12` `[AI]`：执行生产上线，`npm run verify:all` 通过（29 项单测、6 项 Chromium E2E），上线预检和 SEO 检查均 `ok: true`；完成 GA4 配置、GSC 域名验证与站点地图提交、IndexNow 提交，并核验 6 种爬虫 HTTP 200、主域名 GA4 ID 和 www 301。
- `2026-11-12` `[AI]`：核验 Email Routing、Bing Webmaster Tools 与共享统计注册。Zone `58c1590cb36fa9e33c7e66176d01f600` 为 `active`，Email Routing `enabled: true, status: ready`，`hello@jsontosrt.com` 与 `privacy@jsontosrt.com` 转发至 `liqi199315@gmail.com`，MX、SPF、DKIM 与 `_dmarc` TXT 已锁定。`whisperjsontosrt` 已登记（`ga4_property_id: "564001579"`，`G-085WZLBQ8F`，`sc-domain:jsontosrt.com`，`https://jsontosrt.com/`）。Bing `IsVerified: true`（Cloudflare 未代理 `verify.bing.com` CNAME），站点地图已 `SubmitFeed`。`ga4-report.mjs`、`gsc-report.mjs`、`bing-report.mjs` 与 `analytics-registry.test.mjs` 均退出码 `0`。
- `2026-11-13` `[AI]`：修复 CapCut 加密检测误伤。`parseAsrJson` 先 `JSON.parse`，解析失败后只把无换行、无时间码的长 base64 风格单行或含控制字符的二进制判为加密草稿。粘贴 SRT 与短中文回到 `Invalid JSON syntax`。`npm run verify:all` 退出码 0：Vitest 38/38，Playwright 7/7。未部署。
- `2026-11-13` `[AI]`：完成 `P1-4`。新增 5 个英文长尾工具页并写入站点地图、页眉页脚与相关工具内链：`/faster-whisper-srt/`、`/premiere-pro-srt-import/`、`/capcut-json-to-srt/`、`/gpt-4o-transcribe-diarize-srt/`、`/deepgram-json-to-srt/`。faster-whisper 与 Premiere 页复用 Whisper `segments`/`words` 解析；Deepgram 页复用已有 utterances 解析并换上双说话人样本。新增 CapCut 明文 draft 解析（微秒 `target_timerange`）与 OpenAI `diarized_json`（`seg_N` / `transcript.text.segment`）识别。加密或非 JSON 的 CapCut / 剪映 6.0+ 与模板工程返回明确拒绝，不声称可解密。SRT 序列化维持 UTF-8 无 BOM、逗号毫秒、LF、cue 之间单空行，并由单测锁定。`npm run verify:all` 退出码 0：Vitest 37/37，Astro 构建 15 页，`seo:check` 14 条路由 / 25 个必需文件 / 791 条内链，Playwright 7/7。未部署，也未在 Premiere、CapCut 客户端或 OpenAI 线上 API 上做实机导入。
- `2026-11-12` `[AI]`：上线后最佳实践巡检收口：`wrangler.jsonc` 关闭 `workers_dev` 与 `preview_urls` 并重部署（Version `9df17e9b-8c95-43bc-89bc-9585393b189c`，真网验证 `whisper-json-to-srt.liqi199315.workers.dev` 已返回 HTTP `404` 消除重复源）；`public/_headers` 升级完整 `Content-Security-Policy` 与 `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload` 并移除静态资产解析器忽略的域名行；通过 GA4 Admin API 注册 `export_action`、`output_format`、`dialect`、`size_bucket` 四个事件级自定义维度；通过 `gh repo edit` 补齐 GitHub 仓库主页、简介与 9 个 Topics，并同步 `PLAN_90DAY.md` 状态。
- `2026-11-15` `[AI]`：把 `main` 从 `61defef` 快进到 `4571298`。只读核对后修正当前状态：源码为 14 条内容路由；GitHub 仓库为公开（`gh repo view` 的 `visibility: PUBLIC`，`2026-11-12T06:34:28Z` 有 `PublicEvent`）；GA4 近 28 天窗口有 69 用户 / 69 会话 / `subtitle_export` 2 次，GSC `2026-10-16` 至 `2026-11-12` 与 Bing 默认 28 天均为 0 点击、0 曝光。同日 `npm run release:check` 退出码 0，状态 `pending_live_manifest`：线上站点地图 14 个 URL 与本地完全一致，五个长尾页已在线上；线上没有 `release.json`，不能证明线上提交。`4571298` 只是当时快进后的源码基线，不是线上版本。本轮没有部署。
- `2026-11-15` `[AI]`：完成 C02 时间轴 QC。先用当前代码复现：JSON 里有限值 `1e308` 在微秒取整时溢出，cue 变成 `NaN`，导出为 `00:00:00,000 --> 00:00:00,000`。新增 `src/lib/timeline-qc.ts`，把输入扫描、cue 分析与稳定 issue code 分开；非法或不可表示时间不再伪装成 0，受影响 segment 省略并计数，全空时拒绝转换；倒序保留原时间只报告，重叠只报告不移动，空段省略并计数；负输入时间钳到 0 并报告，负用户偏移单独记 `offset-clamped`。页面新增常驻 QC 汇总/明细、复制或下载风险提示与 `.qc.txt` 报告下载，保留原有 `data-testid`；CLI 把报告写到 stderr，并新增 `--fail-on-qc`（有 error 时退出码 3，不写输出）。新增 `tests/fixtures/qc/` 脱敏 fixture 与 `tests/timeline-qc.test.ts`。`npx tsc --noEmit` 退出码 0；`npm run verify:all` 退出码 0（Vitest 53/53，Astro 15 页，`seo:check` 14 路由 / 26 个必需文件 / 791 条内链，Playwright 8/8）；`npm run release:check` 退出码 0，状态 `pending_live_manifest`。C02 代码提交是 `57de751`。主会话最终 `npm run verify:all` 退出码 0（Vitest 53/53，Playwright 8/8，14 路由，26 个产物）；共享 release 测试 9/9；CLI overflow `--fail-on-qc` 退出码 3 且不写文件。证据 `/Volumes/WorkSSD/Scratch/c02-cli-final`。线上没有 `release.json`，`57de751` 与 `4571298` 都未证明已上线。`4571298` 只作 C01 之前的源码基线。未 push、未部署。
- `2026-11-17` `[AI]`：完成 AdSense 准入合规、首发 6 核心页 guides 深度增厚与 6 个高意图新子路由建设。新建 `public/ads.txt`（`pub-9938576884024908`）；在 `src/pages/privacy.astro` 补充 Google AdSense、DoubleClick Cookie、opt-out 与 GDPR CMP 披露；在 `src/layouts/BaseLayout.astro` 严格按 `!isLocalHost && host === 'jsontosrt.com'` 门控注入 AdSense 脚本并更新 `public/_headers` CSP，本地 Playwright 外部请求数严格为 0；为 `src/lib/route-presets.ts` 首发 6 页补齐深度差异化 `guides` 与 Expected SRT 输出；新增 6 个高意图子路由：`/assemblyai-json-to-srt/`、`/broadcast-subtitle-qc-standards/`、`/elevenlabs-scribe-json-to-srt/`、`/aws-transcribe-json-to-srt/`、`/davinci-resolve-subtitle-import-error/`、`/whisper-hallucination-timestamp-desync/`；同步更新 `scripts/seo-preflight.mjs`、`public/llms.txt`、`tests/e2e/converter.spec.ts` 与 `AGENTS.md`；`npm run verify:all` 退出码 0（Vitest 57/57，Astro 21 页，`seo:check` 20 路由 / 32 必需文件 / 1619 条内链，Playwright 8/8 覆盖全部 11 个长尾工具页且 375px 零溢出）。未 push、未部署。
- `2026-11-23` `[AI]`：按当日任务新增 2 个邻接幻觉页的 Whisper 时间轴排错长尾页，不改首页 title/description，不部署。页面为 `/whisper-json-missing-word-timestamps/`（H1: Whisper JSON Missing Word Timestamps）与 `/whisper-overlapping-out-of-order-cues/`（H1: Whisper Overlapping and Out-of-Order Cues）。样本经 `convertAsrJson` 实转：缺词段在 `00:00:05,914` 按字符比例相接，带词段在 `00:00:16,200` 另起；重叠页保留 `00:00:11,200 --> 00:00:09,050`，QC 只报 overlap 与 reversed-range 警告且不改时间。导航、相关卡片、幻觉页内链、`llms.txt`、`seo-preflight`、README 与 E2E 已接上。本仓库外的 `../../40_shared/scripts/indie-release-manifest.mjs` 不在检出中，本地补了一个只根据 `sitemap-0.xml` 写 `project`、`siteUrl`、`routeCount`、`routes` 的脚本，不含密钥。`npm run verify:all` 退出码 0（Vitest 59/59，Astro 23 页，`seo:check` 22 路由 / 34 必需文件 / 1959 条内链，Playwright 8/8，13 个长尾页 375px 零溢出）。未部署。上线前必须带 `PUBLIC_SITE_URL=https://jsontosrt.com` 与 `PUBLIC_GA4_MEASUREMENT_ID=G-085WZLBQ8F` 重建，否则衡量 ID 会落到 `G-PENDING000`。
- `2026-11-23` `[AI]`：基于竞品 `subtitlekit.com` Gate 7 反证结论，完成 4 组纯前端、零上传、无体积限制的字幕工具引擎与 5 个新工具路由扩充（rebase 到 `origin/main` 后总路由 27 条，构建产物 28 页）。新增纯函数引擎与单测：`src/lib/subtitle-merge.ts`（2-10 轨 Stacked/Interleave/Sequential 合并与逐 cue 漂移/重叠预览）、`src/lib/subtitle-encoding.ts`（原生 `TextDecoder` 11 编码打分、乱码前后 10 cue 对比、UTF-8 BOM 与 LF/CRLF 导出及 QC 联动）、`src/lib/subtitle-to-json.ts`（SRT/VTT/ASS 反向转 OpenAI `verbose_json` / Deepgram `utterances` / Generic Timestamped JSON，闭环 JSON->SRT->JSON 往返）、`src/lib/subtitle-parsers.ts`（TTML/DFXP、SAMI、SBV、LRC、ASS/SSA 文本解析与偏移/重排/QC，明确不引入位图 OCR）。新增 4 个工作台组件、5 个路由（`/merge-subtitles/`、`/fix-subtitle-encoding/`、`/srt-to-json/`、`/ttml-to-srt/`、`/smi-to-srt/`）与 `src/lib/utility-tools.ts`，完善首页/导航/页脚内链及 `WebApplication` + `FAQPage` JSON-LD，同步更新 `scripts/seo-preflight.mjs`、`public/llms.txt`、`tests/e2e/utilities.spec.ts` 与 `AGENTS.md`，经全新会话独立核验 PASS 后提交推送并部署至 `https://jsontosrt.com`。

## 2026-12-08 盘点同步

- 现状：`main` = `origin/main` = `88cf0d3129beecc4fcfdf651ff3ba16c1eed9783`（2026-12-02），工作区干净。公开 GET `https://jsontosrt.com/release.json` 的 `source.commit` 与之相同，`builtAt` `2026-12-02T06:09:12.790Z`，27 条路由。清单里 `ahead=1` 是构建当时相对 origin 的快照，现在本地已与 `origin/main` 对齐。
- 更正：文首「仅本地工作树，未部署」，以及「线上没有 release.json」，与本次核对不符。12-02 去重已在线上。原文保留，不删改。
- 待授权：这次没有新的部署缺口。27 条 IndexNow 是否在该次部署后补推，本轮未查。Show HN、Reddit、X 仍是站长账号动作，本轮未核验。
- 证据：本轮 `git rev-parse HEAD`、`git status -sb`；公开 `https://jsontosrt.com/release.json`。线索 `/Volumes/WorkSSD/Scratch/inventory-20261208/s4-独立站.md`。
- IndexNow：2026-12-08 经站长授权已补推全部 27 条路由（接口返回 HTTP 200，提交前线上密钥文件已核对）；收录效果未核对。覆盖上文「27 条 IndexNow 是否补推本轮未查」。
