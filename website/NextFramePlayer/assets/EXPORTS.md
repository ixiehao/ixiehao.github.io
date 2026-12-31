# 官网与分享图导出记录

全部位图由 `python3 Scripts/make-site-assets.py --shot <capture>` 生成，脚本即设计源。
分享卡采用十个产品共用的统一模板（`Scripts/unified_social_card.py`，与 Sing Your Way Up 等同一份文件）：左侧品牌区、51px 两行标题（第二行琥珀）、25px 描述、底部说明，右侧 414px 截图框；仅配色与文案因产品而异。
参数：底色 `#12161C` → 右下 `#332B22` 的 125° 渐变、纸白 `#FFFFFF`、琥珀 `#E6A64E`、辅文 `#CBD0D6`；分享卡 1200×630 PNG，GitHub 预览 1280×640。
字体：SF Pro（拉丁）/ Hiragino Sans GB（中日文），仅系统字体，无外部下载；渲染为无头 Chrome（与 2026-12-25 七款同源模板）。

来源截图：`player-0.1.0-build16-tears-of-steel-21s.png`（2160×902，0.1.0 (16) 实包，窗口 1080×451 pt @2x）

演示素材：Tears of Steel (2012) © Blender Foundation / Blender Institute，[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)，项目页 https://mango.blender.org/。官网、README 与分享卡里的视频画面及胶片缩略图均取自 `ShotMap-demo-60s.mov (60.5 s, 1280x534 H.264, frame shown at 00:00:21.000)`（片段 SHA-256 `1d6c457a6b62f768…`；源片 https://download.blender.org/demo/movies/ToS/tears_of_steel_720p.mov，SHA-256 `efa9062d9cdb7a33…`）。该视频不随应用分发。

| 文件 | 尺寸 | 字节 | SHA-256 前 16 位 |
| --- | --- | --- | --- |
| `icon-512.png` | 512×512 | 18,580 | `42a4a1163c7af097` |
| `player-full.webp` | 1728×721 | 90,274 | `4862b0fbd9af3608` |
| `filmstrip.webp` | 1728×90 | 36,724 | `a2bd79004c9325e8` |
| `hosts/shotmap-en.webp` | 800×502 | 42,340 | — |
| `hosts/shotmap-zh.webp` | 800×502 | 41,536 | — |
| `hosts/mp4flow.webp` | 800×554 | 20,686 | — |
| `hosts/videolocator.webp` | 800×488 | 26,984 | — |
| `social/og-en.png` | 1200×630 | 422,430 | `73156f7dc92636c2` |
| `social/og-zh.png` | 1200×630 | 429,351 | `0cd9b7dcbf15dc0a` |
| `social/og-ja.png` | 1200×630 | 425,395 | `366745c8d2dbccb1` |
| `social/github-preview.png` | 1280×640 | 436,520 | `62c96159d13db399` |

可读性守卫（脚本内断言）：标题超宽时由 51px 逐级缩到不低于 34px；保存后按像素复查，文案墨迹不得越出版心右界（1200 卡 x≤530、1280 卡 x≤572），不得压到底部说明带（y≤575），文案列与截图框之间的留白带（x 530–547 / 572–594）不得有任何亮色墨迹。`Scripts/check-site.py` 另行校验卡片尺寸。
