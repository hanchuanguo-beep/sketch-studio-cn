# Sketch Studio CN

基于 [p5Catalyst](https://github.com/multitude-amsterdam/p5Catalyst) 二次开发的中文创意编程工作台，为 p5.js 草图提供参数面板和素材导出功能。

原项目由 Multitude 发起，原版权为 multitude-amsterdam。本仓库不是原创框架，也不是上游官方发行版；保留原 [LICENSE](LICENSE)、[CITATION.cff](CITATION.cff) 和上游作者资料。

## 本版本改动

- 添加简体中文 `zh-cn` 字典，并在插件配置中默认启用中文界面。
- 添加 `desktop-server.py` 和 macOS 双击启动脚本，从本地 dist 提供页面。
- 桌面服务器设置 COOP/COEP 响应头，支持需要跨源隔离的媒体功能。
- 增加中文使用说明和从源码执行的测试、构建 CI；构建目录不进入版本控制。

## 用法

需要 Node.js 22+ 和 npm；桌面启动还需要 Python 3。

```sh
npm ci
npm run dev
```

打开 Vite 输出的本机地址。制作桌面版：

```sh
npm run build
python3 desktop-server.py
```

macOS 可以双击 `打开 p5Catalyst.command`（先完成构建）。脚本会打开浏览器，关闭终端或 Ctrl+C 停止服务。`desktop-server.py` 的自动打开浏览器命令为 macOS 专用；其他系统可用 Vite 开发预览。

## 功能与实现

- p5.js 驱动示例图案；TypeScript 插件与 GUI 控件组织参数、分辨率、配色和随机化。
- 支持 PNG、SVG、视频导出、SVG 导入和 JSON 参数保存/加载。
- Vite 构建，FFmpeg WebAssembly 处理视频，JSZip 打包资源。
- 桌面服务只监听 127.0.0.1，自动选取空闲端口。

视频能力受浏览器跨源隔离及资源加载条件限制；本次仅验证测试和构建，没有逐项验证所有视频格式。

## 真实验证输出与图片

[本机测试输出](docs/test-output.txt)：3 个测试文件、29 个测试通过，涵盖 SVG 导入、导出和视觉测试。可复现：

```sh
npm test
npm run build
```

GitHub Actions 在推送和拉取请求时自动执行两项检查。

仓库保留上游演示图 [.github/demo-light.png](.github/demo-light.png) 和 [.github/demo-dark.png](.github/demo-dark.png)，它们是上游截图，不能当作本中文版本的截图。当前版本截图尚未提供。本仓库暂无托管演示；[上游演示](https://multitude-amsterdam.github.io/p5Catalyst) 展示的是原项目。

## 许可证与引用

沿用原 [MIT 许可证](LICENSE)，原版权声明未改；引用原框架请使用 [CITATION.cff](CITATION.cff)。

## 依赖维护

发布前更新兼容依赖，`npm audit` 检查为 0 项已知漏洞（2026-12-06）；这不是完整安全审计。
