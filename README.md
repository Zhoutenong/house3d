# 筑家3D

根据一张真实户型图（121㎡ 三室两厅两卫）做的 **《模拟人生4》风格 3D 房屋建模与装修 App**：
three.js 程序化建模（零外部资源），安卓 APK 离线运行，带完整的建造/装修编辑器。

![户型](docs/plan_source.jpg)

## 快速上手

```powershell
cd E:\Code\myCode\house3d

npm install                      # 首次：three / esbuild / puppeteer-core
npm run build                    # 打包 web → web/dist
pwsh -File tools\build_apk.ps1   # 打 APK → out\house3d-debug.apk / house3d-release.apk
```

安装到手机：`adb install -r out\house3d-release.apk`，桌面图标 **筑家3D**。

本地预览（桌面浏览器）：

```powershell
node tools\serve.mjs 8090        # 源码版  /web/index.html
node tools\shot.mjs --path /web/index.html --out out/x.png --w 412 --h 915 --dpr 2 --mobile   # 无头截图
```

## 功能

**观览模式**：环绕相机（单指拖动平移 / 双指缩放 / 双指扭转旋转 / 双击聚焦 / 点房间地板聚焦）、
剖切墙体（相机背后的墙自动降低，不挡视线；也可全高 / 半高 / 隐藏）、房间面积标签、昼夜三时段（白天 / 黄昏 / 夜晚，夜晚台灯落地灯会亮）。
旋转也可用右侧 ↺↻ 按钮（每次 45°）。

**建造模式**：
- **选择**：点选家具 / 门 / 窗 / 墙 / 房间；拖动移动（自动贴墙、台面堆叠、防碰撞）；旋转滑杆；改配色；复制；删除
- **墙体**：按住画墙（0.1m 网格 + 45° 角度吸附 + 端点吸附，共线自动融合），120/240 厚度，双面独立刷漆
- **房间**：拖矩形一键成房（四面墙 + 地板），可改名、换地板
- **门 / 窗**：单开 / 双开 / 推拉 / 门洞；标准窗 / 落地窗 / 高窗 / 厨房窗；放上去后可沿墙拖动、翻转内外开 / 换铰链边
- **地板**：13 种程序化材质（木地板三色 / 大理石两色 / 瓷砖三色 / 地毯两色 + 实景同款暖米大板、暖灰大板、浅橡木）
- **墙漆**：10 色低饱和色板，可只刷一面或整面墙
- **家具**：57 件程序化家具（客厅 / 卧室 / 厨房 / 卫浴 / 装饰 / 灯具），每件 2–8 种可选配色，带真实比例的碰撞与贴墙吸附；吊灯 / 壁挂画自动挂墙挂顶；台灯花瓶自动落到最近的台面上
- **实景同款**：参照实景照片新增岩板电视墙、木饰面墙板、通顶衣柜、智能镜柜、悬浮浴室柜、吊柜、嵌入式筒灯；菜单可一键「套用实景风格（暖调轻奢）」（暖米大板 + 浅橡木 + 黑钛踢脚线），或「载入实景样板间」看整套效果（可撤销）

**其它**：无限撤销/重做、localStorage 自动保存、户型 JSON 导入导出、截图保存到相册、
运行日志（环形缓冲 800 条，自动落盘 `/sdcard/Android/data/com.thoughts.house3d/files/logs/`，`adb pull` 可取；菜单里也有"导出运行日志"）、
返回键逐级退出（外壳桥接）、四档画质（默认自动，帧率低自动降档）。

## 技术要点

- **零资源**：所有贴图（地板木纹 / 大理石 / 瓷砖 / 地毯 / 草地 / 织物）运行时 Canvas 程序化生成；家具全部由圆角盒 / 车削体 / 管状体等组合，按材质合并几何体（每件 1–8 个 draw call）
- **渲染**：three.js r180，Neutral 色调映射，PCFSoft 阴影，GTAO 环境光遮蔽（高画质 / 桌面），自定义天空穹顶 + 昼夜颜色过渡，点光源只照亮室内（草地不受台灯影响）
- **墙体**：中心线建模 + 洞口布尔分解（QuadWriter 手写顶点），带踢脚线、洞口侧壁、门套线；剖切是逐墙几何重建（无 clipping 穿帮），相机转动时平滑过渡
- **适配**：竖屏 / 横屏（横屏面板自动移到右侧），相机自动把户型完整放进"未被界面遮挡的区域"，四档 DPR / 阴影 / 后处理画质
- **外壳**：WebView + WebViewAssetLoader（https 域避免 canvas 污染），无 INTERNET 权限；JS 桥 `AndroidHost`：相册保存 / 文件导入导出 / 震动 / 设备信息（详见 `docs/ANDROID.md`）

## 目录结构

```
house3d/
├─ web/                  # Web 源码
│  ├─ index.html         # 入口（<!--DEV--> 标记区分源码版 / 打包版）
│  ├─ css/style.css
│  ├─ js/
│  │  ├─ main.js         # 装配入口
│  │  ├─ plan.js         # 默认户型数据（从户型图 1:1 量取）
│  │  ├─ store.js        # 状态 / 撤销重做 / 持久化
│  │  ├─ furniture*.js   # 50 件程序化家具（living/bedroom, kitchen/bath, decor/light）
│  │  ├─ editor/         # 建造模式（手势、吸附、碰撞、预览、提交）
│  │  ├─ engine/         # 渲染引擎（墙 / 房间 / 家具 / 地块 / 相机 / 天空 / 后处理 / 缩略图）
│  │  ├─ ui/             # 界面层（纯 DOM，无框架）
│  │  └─ lib/            # geo（几何工具）/ materials（材质库）/ textures（程序化贴图）
│  └─ dist/              # 打包产物（index.html + app.js + css）
├─ android/              # WebView 外壳工程（AGP 8.13 / minSdk 26 / targetSdk 36）
├─ tools/
│  ├─ build_web.mjs      # esbuild 打包
│  ├─ build_apk.ps1      # 一键 APK（同步 assets → assemble → 签名 → 复制 out/）
│  ├─ serve.mjs          # 本地静态服务器
│  └─ shot.mjs           # 无头浏览器截图 / 交互自检（scripts/ 下有多套测试脚本）
├─ out/                  # APK 与截图产物
└─ docs/ANDROID.md       # 外壳桥 API 与验证记录
```

## 已知限制

- 墙体仅支持水平正交/斜向直线段（无弧形墙）；门窗不能放在墙角 3cm 内
- 家具碰撞是占地矩形近似（不做精确多边形）；吊灯需要所在位置有墙/顶参照才显示正确（吸顶灯固定 2.7m）
- GTAO 只在"高"画质开启（部分低端机的 ANGLE 上性能不稳）
- API 26–28 设备首次导出/截图会申请一次存储权限（Android 10+ 免权限）
