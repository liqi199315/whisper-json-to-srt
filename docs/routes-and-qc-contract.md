# whisper-json-to-srt 路由清单与 Timeline QC 契约

## 27 条内容路由与 12 个静态辅助产物

- **19 个 ASR JSON 转换器路由**（须具备 `WebApplication` + `FAQPage` JSON-LD）：
  `/`、`/whisper-verbose-json-to-srt/`、`/whisper-json-to-vtt/`、`/whisperx-diarized-json-to-srt/`、`/whisper-cpp-json-to-srt/`、`/short-video-caption-splitter/`、`/faster-whisper-srt/`、`/premiere-pro-srt-import/`、`/capcut-json-to-srt/`、`/gpt-4o-transcribe-diarize-srt/`、`/deepgram-json-to-srt/`、`/assemblyai-json-to-srt/`、`/broadcast-subtitle-qc-standards/`、`/elevenlabs-scribe-json-to-srt/`、`/aws-transcribe-json-to-srt/`、`/davinci-resolve-subtitle-import-error/`、`/whisper-hallucination-timestamp-desync/`、`/whisper-json-missing-word-timestamps/`、`/whisper-overlapping-out-of-order-cues/`。
- **5 个纯前端字幕工具路由**（须具备 `WebApplication` + `FAQPage` JSON-LD，纯文本无位图 OCR）：
  - `/merge-subtitles/`（2–10 轨 SRT/VTT 合并：Stacked/Interleave/Sequential + 时轴 diff/overlap 预览 + Timeline QC）
  - `/fix-subtitle-encoding/`（原始 `ArrayBuffer` 走原生 `TextDecoder` 11 种编码检测 + 乱码前后对比 + UTF-8 BOM & LF/CRLF 导出 + QC）
  - `/srt-to-json/`（SRT/VTT/ASS 逆向转为 OpenAI `verbose_json` / Deepgram `utterances` / Generic Timestamped JSON）
  - `/ttml-to-srt/`（TTML/DFXP XML 与 SBV/LRC/ASS 转换 + 偏移/重排 + QC）
  - `/smi-to-srt/`（SAMI `.smi` 与 SBV/LRC/ASS 转换 + 偏移/重排 + QC）
- **3 个 E-E-A-T 信任路由**（须具备 `Organization` + `BreadcrumbList` JSON-LD，禁止输出 `WebApplication`）：`/about/`、`/privacy/`、`/terms/`。
- **12 个辅助静态产物**：`dist/404.html`、`sitemap-index.xml`、`robots.txt`、`llms.txt`、`_headers`、`og-image.svg`、`og-image.png`、`github-social-preview.png`、`site.webmanifest`、`indexnow-key.txt`、`a8f4c2e91b7d40639e5a12c8d4f07b31.txt`、`release.json`（`project` / `siteUrl` / `routeCount` / `routes` 须与 `sitemap-0.xml` 一致）。
- **独立 CLI**：`bin/json-to-srt.mjs`（`npm run build:cli` 编译），封装 `src/lib/subtitle-engine.ts`，将 QC 报告打到 stderr，支持 `--fail-on-qc`（退出码 `3`，不写输出）。

## Timeline QC 契约明细

- `convertAsrJson` 返回的 `qc` 使用固定 code：`invalid-time`、`unrepresentable-time`、`negative-time`、`reversed-range`、`zero-duration`、`overlap`、`empty-segment`、`empty-cue`、`offset-clamped`（含 severity、`segment`/`cue` scope、1-based position、raw value、短提示）。
- 非有限值与溢出毫秒时间戳绝不序列化为 `00:00:00,000`；受影响段省略并计入 `omittedSegments`（全部省略则转换失败）；`formatTimestamp` 对非法输入抛 `RangeError`。
- 逆序区间原样保留并报错；重叠 cue 报双方位置且不挪动时间轴；空段省略计数；负输入时间钳位至 `0.000`；负用户偏移推到零之前时钳位至 `0.050 s` 回退并报 `offset-clamped`（不当作逆序）。
- 浏览器在状态栏旁展示 QC 摘要与列表，复制/下载有风险时提示并单独提供 `.qc.txt` 下载；SRT 正文绝不夹带 QC 注释；QC 报告禁包含字幕原文或文件名；`.qc.txt` 下载记录 GA4 事件 `subtitle_export`（`export_action: "qc_report"`, `output_format: "txt"`）。
- CLI 干净转换时 stderr 为空；测试夹具在 `tests/fixtures/qc/`，回归在 `tests/timeline-qc.test.ts`。
