# ClipGlance — フレーム単位で正確な macOS 動画プレーヤー

以前のインストーラーやスクリーンショットには旧名称 NextFramePlayer が表示されることがあります。プロジェクトとダウンロードはこのサイトで引き続き提供します。

> 軽量・無料（MIT）の macOS 動画プレーヤー。フィルムストリップ、⌘J のタイムコード移動、コマ送り、PNG 書き出し、更新確認付き。組み込み用 Swift Kit 付き。

<https://ixiehao.github.io/ClipGlance/ja/>

ClipGlance は MIT ライセンスの無料 macOS 動画プレーヤーで、1 コマを確かめて止まるために作られています。タイムライン下のフィルムストリップ、追従のよいコマ送り、⌘J のタイムコード移動、A–B ループ、確認したコマの PNG 書き出しを備えています。同じプレーヤーが NextFramePlayerKit として Swift パッケージでも提供され、ほかの Mac アプリに組み込めます。

## 機能

- **フィルムストリップ**：各コマは動画のアスペクト比のまま全画面を表示し、高さは最大 62 ポイント。狭いウィンドウで 6 コマ、広いウィンドウで最大 16 コマ。範囲はクリップ全体・10 秒・30 秒から選べ、コマをクリックするとそのフレームへ移動、ドラッグでスクラブできます。
- **タイムコードとコマ送り**：⌘J の移動欄は `6.5`、`00:00:06.500`、全角数字を受け付けます。J / L で 5 秒、左右の矢印キーで 1 コマ（Shift で 5 コマ、Option で先頭または末尾へ）、上下の矢印キーで音量を 5% ずつ変更します。
- **字幕と音声トラック**：内蔵トラックを選ぶか、SRT・WebVTT・ASS/SSA を同期オフセット付きで読み込みます。動画の隣に同名の字幕ファイルがあれば自動で読み込みます。
- **ピクチャ・イン・ピクチャとフルスクリーン**：システムのピクチャ・イン・ピクチャはメインウィンドウと 1 つの再生セッションを共有します。
- **A–B ループ**：タイムラインに A と B を打って同じ箇所を繰り返し再生します。
- **コマの保存**：⇧⌘S で確認したコマを元の解像度の PNG として保存先に書き出します（回転を反映、字幕とコントロールは含みません）。⌥⌘C でコピー。元の動画は変更しません。
- **既定でプライベート**：履歴は有効にするまでオフ。アカウント不要、テレメトリなし。ネットワーク通信は起動時と「ヘルプ → アップデートを確認…」で GitHub の新しい安定版を確認するのみです。

## 対応形式

下表は以前の AVFoundation 標準再生の測定値です。現在のオプション互換再生はコンテナとコーデックの対応範囲を広げます。

- 再生できる：.mp4、.mov、.m4v、.ts の H.264（avc1、High 10 10-bit を含む）、.mp4、.mov の hvc1 タグ付き HEVC（HDR10 10-bit を含む）、.mov の ProRes 422 HQ、.mpg の MPEG-2、AAC 音声、内蔵 mov_text と外部の SRT・WebVTT・ASS/SSA。
- 再生できない：hev1 タグの HEVC、MKV、WebM（VP9）、AVI（MPEG-4 Part 2）、WMV、FLV。AV1（av01）は M1 Pro ではデコードされません。
- 開けないファイルは [MP4Flow](https://github.com/ixiehao/MP4Flow) で標準的な MP4 に変換できます。
- 2026-12-26、macOS 27.3、Apple M1 Pro で実測。表はページの [#formats](https://ixiehao.github.io/ClipGlance/#formats) にあります。

## Kit

- [NextFramePlayerKit](https://github.com/ixiehao/ClipGlance/blob/main/docs/README.md) はアプリ本体が使っているのと同じプレーヤーを Swift パッケージにしたものです。バージョン 0.2.2（タグ `Kit-v0.3.1`）。ClipArray、ClipLocate、MP4Flow が組み込んでいます。

## ダウンロード

**ClipGlance 0.2.0 · Kit 0.3.1 · macOS 13+**

- [Apple シリコン ZIP](https://github.com/ixiehao/ClipGlance/releases/download/v0.2.0/NextFramePlayer-0.2.0-Mac-AppleSilicon.zip) · [SHA-256](https://github.com/ixiehao/ClipGlance/releases/download/v0.2.0/NextFramePlayer-0.2.0-Mac-AppleSilicon.zip.sha256)
- [Intel ZIP](https://github.com/ixiehao/ClipGlance/releases/download/v0.2.0/NextFramePlayer-0.2.0-Mac-Intel.zip) · [SHA-256](https://github.com/ixiehao/ClipGlance/releases/download/v0.2.0/NextFramePlayer-0.2.0-Mac-Intel.zip.sha256)
- [SHA-256 チェックサム](https://github.com/ixiehao/ClipGlance/releases/download/v0.2.0/SHA256SUMS.txt)

Mac のチップに合う ZIP を展開し、アプリを「アプリケーション」に移動してください。両版とも Developer ID 署名・Apple 公証済みです。Intel 版は Rosetta で検証済みですが、Intel 実機と旧対応 macOS は未検証です。

オプションの互換バックエンドには LGPL 2.1 以降の FFmpeg と libmpv を使用しています。対応するソース、ライセンス、パッチ、ローカル置換手順を各アプリに同梱しています。 [対応するソースとランタイム (arm64)](https://github.com/ixiehao/ClipGlance/releases/download/v0.2.0/NextFramePlayer-CompatibilityRuntime-0.3.0-arm64-macOS13.zip) · [x86_64](https://github.com/ixiehao/ClipGlance/releases/download/v0.2.0/NextFramePlayer-CompatibilityRuntime-0.3.1-x86_64-macOS13.zip) · [ビルドツール](https://github.com/ixiehao/ClipGlance/releases/download/v0.2.0/NextFramePlayer-CompatibilityRuntime-build-tools.zip) · [LGPL の配布通知](https://github.com/ixiehao/ClipGlance/releases/download/v0.2.0/LGPL-NOTICE.txt).

## ソース

- [GitHub](https://github.com/ixiehao/ClipGlance) · [MIT ライセンス](https://github.com/ixiehao/ClipGlance/blob/main/LICENSE) · [サードパーティ通知](https://github.com/ixiehao/ClipGlance/blob/main/NOTICE.md)
- [v0.1.0 リリース](https://github.com/ixiehao/ClipGlance/releases/tag/v0.2.0)

## デモ映像

- ウェブサイトのスクリーンショットと共有画像には *Tears of Steel*（2012）© Blender Foundation / Blender Institute を使用しています。[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) ライセンス（[プロジェクトページ](https://mango.blender.org/)）。この映像はアプリに同梱されていません。

## ほかの言語

- [English](https://ixiehao.github.io/ClipGlance/index.md)
- [简体中文](https://ixiehao.github.io/ClipGlance/zh/index.md)

MIT ライセンスのインターフェースアイコンを提供する Paweł Kuna と Tabler Icons の貢献者に感謝します。 [Tabler Icons](https://github.com/tabler/tabler-icons) · [MIT](../assets/tabler-icons-LICENSE.txt).
