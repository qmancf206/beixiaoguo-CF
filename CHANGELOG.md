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
