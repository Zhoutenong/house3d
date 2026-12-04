# AGENTS.md —— 筑家3D（house3d）仓库工作规则

AI agent / 协作者在本仓库干活必须遵守的规则。项目功能与技术概况见 README.md。

## 工作流硬规则（用户指定，2026-12-04）

1. **每次修改必须提交并推送**：代码/文档改完并验证后 → `git commit` → `git push origin main`。
   不允许留着未提交的改动结束会话；提交标题用中文一句话，写清"改了什么、为什么"。
2. **版本号**：单一来源 `package.json`（semver `major.minor.patch`）。
   - **大修改 → 升 major**：新增功能模块、架构调整、数据格式不兼容变更；
   - **小修改 → 升 minor**：单个功能点、行为变更、bug 修复；
   - `patch` 只留给纯修补；纯文档/注释类提交不强制升版。
   - 升版后跑 `npm run build` 重新出包：版本自动注入 Web（菜单页脚 + boot 日志 `v` 字段）
     和安卓（`versionName`，`versionCode = major*10000 + minor*100 + patch`）。
3. **单分支**：只有 `main`，**禁止新建分支**（本地和远端都不建）。

## 构建与部署速查

```powershell
npm run build                    # web → web/dist（esbuild，版本号经 define 注入）
pwsh -File tools\build_apk.ps1   # 同步 dist → android assets → assemble → out\*.apk
adb install -r out\house3d-debug.apk
node tools\serve.mjs 8090        # 源码版本地预览（版本回退显示 dev）
node tools\shot.mjs --path /web/index.html --script tools/scripts/xxx.mjs   # 无头自检
```

自检脚本放 `tools/scripts/`（现有：`test_pan_freeze.mjs` 拖动重绘、`check_version.mjs` 版本显示）。

## 提交纪律

- 源码与打包产物（`android/app/src/main/assets/web/`）放同一提交，保证任意提交可出可跑的包。
- 不入库：`logs/`、`out/`、`node_modules/`、`web/dist/`（.gitignore 已覆盖）。

## 记忆机制（agent-memory/，本地私有不入库）

- 本仓库配有跨会话记忆库 `agent-memory/`（本地文件，**通过 `.git/info/exclude` 排除，不要 git add**）；
  SUMMARY.md 为索引+速览，细节在专题文档。
- **加载时机**：任务涉及渲染引擎 / 构建部署 / 手势交互 / 历史排查时，先读 `agent-memory/SUMMARY.md`
  再按需读相关专题文档；简单单步任务直接跳过。
- 记忆是带置信度的事实库（`ID+陈述+置信度(命中/检验)+最近确认+证据(可多条,;分隔)+生效起+失效于`），
  不是真理：**现实（代码/日志/用户说法）永远优先于记忆**，矛盾当场更新——旧条目不删除，
  填"失效于(日期+取代者)"保留历史；置信度升级需 ≥2 条不同日期的独立证据；
  >6 个月未确认标`陈旧`；用户否定标`已废弃`。
- **干活后**：把新确证的事实（带证据与日期）写回对应专题文档；SUMMARY ≤80 行只放索引。
