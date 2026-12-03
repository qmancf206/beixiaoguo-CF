## [0.1.27] - 2026-12-03

- 正式发布验证：Windows/Ubuntu CI、Go SDK、Pages Functions/WASM 和 Workers dry-run/runtime smoke 全部通过；本次仅发布 GitHub 构建元数据，不部署生产 Cloudflare。

### openhongguo v1.0.3 编码兼容回退
- Cloudflare 默认 Go/WASM SDK 固定升级到自有正式 Release `openhongguo v1.0.3`（commit `c38e6e063173845b3f65f8f294981a38d41321ba`），构建时校验 tag 与 commit 一致。
- 同步 `fallback_api` 多参数兼容取源：按上游候选编码请求备用清晰度，优先 H.264；ByteVC2/VVC-only 模型不再被误识别为正常视频流。
- 保留 Pages / Workers Go/WASM、CENC AES-CTR Range、图片代理、边缘缓存、HEIC 回退和 DEBUG 诊断链路。
- CI 将执行 Go SDK、CENC native/WASM、Node、Pages/Workers 构建及运行时 smoke；本 Release 仍仅交付源码/构建元数据，不会自动部署生产 Cloudflare Pages/Workers。
- 浏览器和真实媒体分集播放仍需目标 iPhone/Safari 与生产环境验收。

## [0.1.26] - 2026-12-02

### openhongguo SDK 固定版本
- Cloudflare 默认 Go/WASM SDK 从滚动的 `main` 固定到自有正式 Release `openhongguo v1.0.2`。
- Release tag 必须解析到已审计 commit `68fd4d23afd8f2688bae874b37ea1604b518cb79`；构建阶段发现 tag/commit 不一致会直接失败。
- Node、Cloudflare Pages Functions 和独立 Workers 三组 smoke test 均核对 SDK Release ref 与 commit，确保发布产物确实使用指定版本。
- 保留 `BXG_OPENHONGGUO_REF` 显式覆盖入口，仅用于受控实验；常规 CI 与发布不跟随移动的 main。

### 保持不变与验证边界
- 不改变主页导航、匿名访问、CENC AES-CTR Range 解密、媒体会话、边缘缓存、图片代理、HEIC 回退和 DEBUG 诊断流程。
- CI 覆盖 Go SDK、CENC native/WASM、Node 测试、Pages/Workers 构建及本地运行时 smoke；CI 不代表真实上游分集播放或 iPhone Safari 已完成实测。
- 本 Release 是 GitHub 源码/构建元数据版本，不会自动同步只读部署 fork，也不会自行部署 Cloudflare Pages/Worker。部署状态必须以 fork SHA、Cloudflare Build 和生产 health 版本独立确认。
