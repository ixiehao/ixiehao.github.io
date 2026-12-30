# ixiehao.github.io

The personal site of [iXiehao](https://github.com/ixiehao): an independent developer building Mac apps and open-source projects.

This is a dependency-free static site, published with GitHub Pages at <https://ixiehao.github.io/>.

## Projects

| Project | What it does | Get it |
| --- | --- | --- |
| [Video Locator](https://ixiehao.github.io/VideoLocator/) | Find videos by tag or scene description and jump to the matching moment. macOS 14+ on Apple silicon and Intel. Visual search requires Apple silicon. | [Latest release](https://github.com/ixiehao/VideoLocator/releases/latest) |
| [NextFramePlayer](https://ixiehao.github.io/NextFramePlayer/) | Pause on the exact frame with filmstrip previews and frame-by-frame step; the same player ships as an embeddable Swift package. macOS 13+ on Apple silicon and Intel. | [Latest release](https://github.com/ixiehao/NextFramePlayer/releases/latest) |
| [ShotMap](https://ixiehao.github.io/ShotMap/) | Find the right video by scanning storyboards of selected highlight frames, with optional filenames and timecodes. macOS 13+. | [Latest release](https://github.com/ixiehao/ShotMap/releases/latest) |
| [MP4Flow](https://ixiehao.github.io/MP4Flow/en/) | Convert, trim, crop, rotate, and merge videos. macOS 13+; requires FFmpeg and ffprobe installed separately. | [Latest release](https://github.com/ixiehao/MP4Flow/releases/latest) |
| [LumaView](https://ixiehao.github.io/LumaView/en/) | Browse image folders, inspect EXIF, and read PDFs without importing a library. macOS 12+. | [Latest release](https://github.com/ixiehao/LumaView/releases/latest) |
| [Any2WebP](https://ixiehao.github.io/Any2WebP/) | Convert and compress images or create WebP and GIF animations. v0.3.0, macOS 13+ on Apple silicon and Intel. Both installers are Developer ID signed and Apple-notarized. Video conversion requires FFmpeg and ffprobe. | [Latest release](https://github.com/ixiehao/Any2WebP/releases/latest) |
| [Yomigoyomi](https://ixiehao.github.io/Yomigoyomi/) | Read Japanese with furigana, listen, and save vocabulary in context. macOS 14+. | [Latest release](https://github.com/ixiehao/Yomigoyomi/releases/latest) |
| [Sing Your Way Up](https://ixiehao.github.io/SingYourWayUp/) | Practise a song one line at a time: align your own lyrics on your Mac, then loop, slow down and transpose any line. macOS 14+ on Apple silicon; preview build. | [Latest release](https://github.com/ixiehao/SingYourWayUp/releases/latest) |
| [澄闻 Chengwen](https://github.com/ixiehao/chengwen) | Search supported music services and save available tracks and lyrics. macOS 12+ with FFmpeg and ffprobe. | [Latest release](https://github.com/ixiehao/chengwen/releases/latest) |
| [ezNTFS](https://ixiehao.github.io/ezNTFS/) | Read and write external NTFS drives, verify copies, and safely eject drives. Apple silicon and Intel, with macFUSE. | [Latest release](https://github.com/ixiehao/ezNTFS/releases/latest) |
| [MacBetter](https://ixiehao.github.io/MacBetter/) | Find free, open-source Mac apps with official links, licenses, and practical requirements. | [Desktop app](https://ixiehao.github.io/MacBetter/#desktop) |
| [VehicleName](https://ixiehao.github.io/VehicleName/) | Car brands, models, terms, and regional aliases in four languages. | [Source](https://github.com/ixiehao/VehicleName) |
| [MotorcycleName](https://ixiehao.github.io/MotorcycleName/) | Motorcycle brands, models, classes, and regional aliases in four languages. | [Source](https://github.com/ixiehao/MotorcycleName) |

See each project for supported Mac models, language options, and installation instructions.

## Repository layout

- `website/` — website source: HTML, CSS, branding and project icons.
- `docs/` — development, preview, validation and publishing instructions.
- `.github/workflows/deploy-pages.yml` — publishes the website directory.

The source directory is not part of the public URL.

## License

The original site code and documentation are released under the [MIT License](LICENSE), also available on the [published website](https://ixiehao.github.io/LICENSE.txt). Project icons, screenshots, brand marks and third-party materials retain their existing rights and attribution. See the [project asset notes and media credits](website/assets/PROJECT-ASSETS.md) and the [Tabler Icons notice](website/assets/TABLER-ICONS-LICENSE.md).

## Local preview

Run from the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory website
```

Open <http://127.0.0.1:8000/>.

## Maintenance

Start with the [documentation index](docs/README.md), [development guide](docs/DEVELOPMENT.md) and [website deployment guide](docs/WEBSITE.md).

GitHub Pages publishes `website/` through **GitHub Actions**. See the deployment guide before publishing or changing the Pages source.
