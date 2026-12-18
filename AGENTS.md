# AGENTS.md — whisper-json-to-srt

`https://jsontosrt.com`（支持邮箱 `hello@jsontosrt.com`）。Astro 5 静态站（`output: 'static'`、`trailingSlash: 'always'`、`build.format: 'directory'`）+ Tailwind v4 + TS strict + Vitest/Playwright + esbuild CLI + Cloudflare Workers Static Assets。

## 会话必读与唯一验证命令（cwd 本仓根目录）

开工顺序：`PLAN_90DAY.md` → `NOW.md` → `AGENTS.md` → `LAUNCH_CHECKLIST.md`（部署/DNS/GSC/GA4 时）。

```bash
npm test && npm run build && npm run seo:check && npm run test:e2e
npm run verify:all    # 唯一交付门禁：必须 exit 0 且同步 NOW.md
```

## 致命红线

1. **纯浏览器内存零上传**：禁止任何网络发送字幕正文、文件名或说话人标签；禁止添加 2 MB 文件体积限制或伪云端队列门槛（E2E 覆盖 >2.5 MB `verbose_json`）。
2. **MIT 洁净室与商标边界**：保持源码/夹具/文案原创与 `/about/`、`/terms/` 非关联声明，`jsontosrt.com` 不侵商标。
3. **隐私安全 GA4 漏斗**：`window.dataLayer` 只记录匿名 `page_view` 与 `subtitle_export`（`export_action`, `output_format`）；`127.0.0.1` / `localhost` 禁发外网 Google 请求。
4. **UI 契约与移动端防溢出**：保留 `tests/e2e/converter.spec.ts` 全部 `data-testid`（含 `status-banner`、`json-input`、`subtitle-output`、`timeline-qc-*`、`qc-report-download-btn` 等），`375x812` 视口保持 `scrollWidth <= 375`。
5. **文案卫生与人工门禁**：`scripts/seo-preflight.mjs` 禁止双花括号占位、TODO、拉丁假文、长破折号（em/en-dash）；`[人工]` 任务属 dake 不可伪造或绕过（Cloudflare 建区可用 `_ops/research/indie-site-workflow-20261112/tools/cf-zone-bootstrap.mjs`）。
6. **Analytics 身份**：本项目在 `../../40_shared/analytics-sites.yaml` 为 `whisperjsontosrt`，拉数前读 `../../40_shared/ANALYTICS.md`，仅用 `npm run {ga4,gsc,bing}:report`，禁传他站 property ID。

## 按需文档索引

| 触发场景 | 目标文档 | 说明 |
|---|---|---|
| 27 条内容路由表、12 静态产物、CLI 与 Timeline QC 契约明细 | [docs/routes-and-qc-contract.md](docs/routes-and-qc-contract.md) | `convertAsrJson` 错误码与 E-E-A-T 路由列表 |
