# ClipGlance — 轻量原生的 macOS 逐帧视频播放器

此前发布的安装包和截图可能仍显示旧名称 NextFramePlayer。项目和下载入口在此继续提供。

> 轻量、免费开源的 macOS 逐帧视频播放器：时间轴下胶片预览、⌘J 时间码跳转、方向键逐帧、当前帧存 PNG、可更新检查，附可嵌入的 Swift 播放器 Kit。

<https://ixiehao.github.io/ClipGlance/zh/>

ClipGlance 是免费、MIT 许可的 macOS 视频播放器，为必须停在某一帧的人而生：时间轴下的胶片预览、跟手的逐帧步进、⌘J 时间码直达、A–B 区间循环，以及把确认好的那一帧存成 PNG。同一个播放器就是 NextFramePlayerKit，一个可嵌入其他 Mac 应用的 Swift 包。

## 功能

- **胶片预览**：每格都是按视频原始比例完整呈现的一帧，最高 62 点；窄窗口六格、宽窗口最多十六格。可切换整段、10 秒与 30 秒范围；点一格停到那一帧，或在胶片上拖动浏览。
- **时间码与逐帧**：⌘J 打开的跳转框接受 `6.5`、`00:00:06.500` 或中文输入法下的全角数字。J / L 前后移动五秒；左右方向键逐帧（按住 Shift 为五帧，Option 跳到片头或片尾）；上下方向键以 5% 步进调节音量。
- **字幕与音轨**：可选择内嵌字幕与音轨，也可加载 SRT、WebVTT、ASS/SSA 并设置同步偏移；与视频同目录的同名字幕会自动载入。
- **画中画与全屏**：系统画中画窗口与主窗口共用同一个播放会话，开始播放后控件自动隐藏。
- **A–B 区间循环**：在时间轴上标出 A 与 B 反复看某一段；拖到区间外不清除标记。
- **保存一帧**：⇧⌘S 把确认好的那一帧按原分辨率存成 PNG 到指定位置，带旋转、不含字幕与控件；⌥⌘C 复制到剪贴板。源视频不会被改动。
- **默认私密**：历史记录默认关闭，开启后才记录；无账号、无遥测。唯一的网络请求是启动时与「帮助 → 检查更新…」向 GitHub 查询新的稳定版。

## 格式

下表为此前原生 AVFoundation 实测基线；新版本可选兼容播放扩展了封装与编解码支持。

- 能打开：.mp4、.mov、.m4v、.ts 里的 H.264（avc1，含 High 10 10-bit）；.mp4、.mov 里标记为 hvc1 的 HEVC（含 HDR10 10-bit）；.mov 里的 ProRes 422 HQ；.mpg 里的 MPEG-2；AAC 音轨；内嵌 mov_text 与外挂 SRT、WebVTT、ASS/SSA。
- 打不开：标记为 hev1 的 HEVC、MKV、WebM（VP9）、AVI（MPEG-4 Part 2）、WMV、FLV；AV1（av01）在 M1 Pro 上不解码。
- 打不开的文件可用 [MP4Flow](https://github.com/ixiehao/MP4Flow) 转成标准 MP4。
- 实测于 2026-12-26，macOS 27.3、Apple M1 Pro；完整表格见页面 [#formats](https://ixiehao.github.io/ClipGlance/#formats)。

## Kit

- [NextFramePlayerKit](https://github.com/ixiehao/ClipGlance/blob/main/docs/README.md) 就是应用里在用的同一个播放器，以 Swift 包提供，版本 0.2.2（标签 `Kit-v0.3.1`）。ClipArray、ClipLocate 与 MP4Flow 已经接入。

## 下载

**ClipGlance 0.2.0 · Kit 0.3.1 · macOS 13+**

- [Apple 芯片 ZIP](https://github.com/ixiehao/ClipGlance/releases/download/v0.2.0/NextFramePlayer-0.2.0-Mac-AppleSilicon.zip) · [SHA-256](https://github.com/ixiehao/ClipGlance/releases/download/v0.2.0/NextFramePlayer-0.2.0-Mac-AppleSilicon.zip.sha256)
- [Intel 芯片 ZIP](https://github.com/ixiehao/ClipGlance/releases/download/v0.2.0/NextFramePlayer-0.2.0-Mac-Intel.zip) · [SHA-256](https://github.com/ixiehao/ClipGlance/releases/download/v0.2.0/NextFramePlayer-0.2.0-Mac-Intel.zip.sha256)
- [SHA-256 校验值](https://github.com/ixiehao/ClipGlance/releases/download/v0.2.0/SHA256SUMS.txt)

按 Mac 芯片选择 ZIP，解压后将 App 拖入「应用程序」。两版均通过 Developer ID 签名和 Apple 公证。Intel 已在 Rosetta 环境实测，Intel 实机及旧版支持系统仍待验收。

可选兼容后端采用 LGPL 2.1 或更新版本许可的 FFmpeg 与 libmpv。每份应用内均附对应源码、许可证、补丁及本地替换说明。 [对应源码及运行时 (arm64)](https://github.com/ixiehao/ClipGlance/releases/download/v0.2.0/NextFramePlayer-CompatibilityRuntime-0.3.0-arm64-macOS13.zip) · [x86_64](https://github.com/ixiehao/ClipGlance/releases/download/v0.2.0/NextFramePlayer-CompatibilityRuntime-0.3.1-x86_64-macOS13.zip) · [构建工具](https://github.com/ixiehao/ClipGlance/releases/download/v0.2.0/NextFramePlayer-CompatibilityRuntime-build-tools.zip) · [LGPL 分发声明](https://github.com/ixiehao/ClipGlance/releases/download/v0.2.0/LGPL-NOTICE.txt).

## 源码

- [GitHub](https://github.com/ixiehao/ClipGlance) · [MIT 许可](https://github.com/ixiehao/ClipGlance/blob/main/LICENSE) · [第三方声明](https://github.com/ixiehao/ClipGlance/blob/main/NOTICE.md)
- [v0.1.0 发布页](https://github.com/ixiehao/ClipGlance/releases/tag/v0.2.0)

## 演示素材

- 官网页面的截图与分享图使用《Tears of Steel》（2012）© Blender Foundation / Blender Institute，采用 [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) 许可（[项目页](https://mango.blender.org/)）；该视频不随应用分发。

## 其他语言

- [English](https://ixiehao.github.io/ClipGlance/index.md)
- [日本語](https://ixiehao.github.io/ClipGlance/ja/index.md)

感谢 Paweł Kuna 与 Tabler Icons 贡献者提供 MIT 许可的界面图标。 [Tabler Icons](https://github.com/tabler/tabler-icons) · [MIT](../assets/tabler-icons-LICENSE.txt).
