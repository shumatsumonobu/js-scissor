# Changelog

All notable changes to this project will be documented in this file.
Format based on [Keep a Changelog](https://keepachangelog.com/).

## [1.0.2] - 2026-03-06

### Improved

- Redesigned README with visual examples, screenshots, and complete API reference.
- Fixed CommonJS/UMD exports so `require('js-scissor')` works without `.default`.

### Removed

- Removed `docs/` and `examples/` directories (content integrated into README).

## [1.0.1] - 2021-11-30

### Added

- Support for loading and resizing images directly from a URL string.

## [1.0.0] - 2020-08-20

### Added

- Initial release.
- Resize images from `HTMLImageElement`, `HTMLCanvasElement`, or URL strings.
- Fit modes: `fill`, `cover`, `contain`.
- Output as Base64, `HTMLImageElement`, or `Blob`.
- Image format support: PNG, JPEG, WebP.

[1.0.2]: https://github.com/shumatsumonobu/js-scissor/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/shumatsumonobu/js-scissor/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/shumatsumonobu/js-scissor/releases/tag/v1.0.0
