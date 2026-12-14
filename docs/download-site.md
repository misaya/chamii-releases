# 版本下载页维护

## 当前状态与边界

本次只准备版本发布与下载页，不增加产品介绍，不修改现有 GitHub Release、版本 tag、安装包、`channels/*.json` 或客户端自动更新地址。

网站代码在公开分发仓库的 `main` 分支维护，使用正常 Git 克隆保留仓库历史，不将不含 `.git` 的预览快照初始化为无关的新历史或强推覆盖远端。GitHub Pages 是否上线以仓库 Pages 设置和部署工作流实际结果为准；推送代码不等于已启用 Pages，也不等于已配置 Cloudflare。

## 本地预览

需要 Node.js 22 及已登录的 GitHub CLI。无第三方运行时或构建依赖，不需要 `npm install`。

```powershell
Set-Location E:\github\chamii-releases
npm.cmd test
npm.cmd run build
npm.cmd run preview
```

访问 `http://127.0.0.1:4175/?lang=zh-CN`。预览只监听本机；源码改动后重新运行构建并刷新。构建读取公开仓库的真实已发布版本并生成 `dist/releases.json`，失败时退出，不生成虚假的下载入口。网页访问者不需要访问 GitHub API，也不接触任何令牌。

版本页支持桌面软件登记的全部 21 种语言，通过浏览器语言或 `?lang=语言代码` 选择；用户手动切换后语言记录在当前 URL，不依赖浏览器本地存储。正式版只展示非预发布版本；测试渠道接受正式版与候选测试版，与客户端渠道口径一致。默认优先正式版；尚无正式版时默认测试渠道。只显示当前版本实际提供安装包的系统卡片，未提供的系统不占位，不会拿旧包冒充当前版本。

下载入口根据浏览器提供的系统信息自动识别 Windows / macOS，优先使用可用的 User-Agent Client Hints，旧浏览器使用平台及 User-Agent 信息；识别只在本机进行。主下载条展示当前系统和正常宽度的按钮，其他系统放在「其他系统下载」中供手动展开选择。当前系统在此版本没有安装包时显示明确提示，不把其他系统或旧版本的包作为推荐。无法识别、Linux 或移动设备访问时，让用户选择目标电脑系统，不假装已经识别；iPad 桌面模式不会被误当作 macOS。系统识别只判断系统类别，不保证 CPU 架构兼容，按钮始终显示附件的实际架构。

单个系统的下载条在宽屏中使用左侧系统信息、右侧紧凑按钮，不把按钮拉满整行；窄屏改为上下布局，保留足够点击面积。

当前版本的更新说明默认展示面向终端用户的简明文案，按「用起来有哪些变化」「安装前请留意」组织，不展示构建环境、提交编号、Issue、签名算法等内部报告。文案依据原始发布说明人工整理，存放于 `docs/releases/<tag>.json`，覆盖全部 21 种界面语言；不得夸大已完成范围或省略手动升级、系统支持、安全提示与已知限制。构建检查语言和段落完整性，缺失译文或结构不一致时失败。没有收录简明说明的版本明确提示「本页暂未收录」，不拿其他版本文案顶替，也不回退显示技术报告。正文用纯文本节点展示，不执行 HTML。

当前版本和历史版本均按访问者时区显示发布日期、时分秒及 GMT 偏移；`time` 元素保留原始时间，悬停提示 UTC 时间。

历史区展示当前渠道中的其他版本。点击更新说明直接在本站切换该版本的说明及下载，URL 的 `version` 参数支持刷新保留；切换渠道后恢复该渠道的默认版本。页面不提供仓库导航、GitHub 版本页跳转或出错后前往 GitHub 的引导。安装包和校验文件仍直接使用原有已发布附件地址，不改变文件托管或自动更新机制；SHA-256 文件对应所选版本，不把 updater 压缩包或签名文件当作手动安装包。

语言入口采用地球图标与当前语言名称，不使用浏览器原生三角箭头。语言面板按语言原名双列展示，并标记当前选择；支持键盘 Tab、方向键、Home/End、Esc 及点击外部关闭。

## GitHub Pages 上线

须先由真实用户体验本地预览并确认，再提交和部署；本次预览不构成上线授权。

1. 在公开仓库提交本次文件，保持安装包和更新清单不变。
2. 打开仓库 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。确认 `github-pages` 环境允许 `main` 部署，并允许工作流运行。
3. 推送到 `main` 或手动触发 **Release download page** 工作流。成功后核对其输出站点，预期为 `https://misaya.github.io/chamii-releases/`。
4. 检查地球图标语言入口、语言选择与键盘操作、两个渠道、单系统版本无多余卡片、面向用户的更新说明、完整发布时间、站内历史版本切换和 SHA-256 下载；确认页面没有引导用户前往 GitHub 的导航或文案。

网页使用相对资源路径，同时兼容项目路径 `/chamii-releases/` 和未来自定义域名的根路径。发布、编辑或删除 Release、更新 `channels/`、修改网页源码会重新构建部署；手动调整 Release 附件后也可手动触发工作流。构建失败时不部署，保留上一次站点，并需维护者处理失败后重新运行；不要把旧页面视为已同步新版本。

GitHub Release 仍是安装包存储位置，GitHub Pages 仅承载网页和静态版本元数据。不要把安装包拷进 Pages，避免体积、带宽和发布链路耦合。

## 品牌与图片素材

网页图标、页头使用 Chamii 已登记的蜜桃橙应用图标，不再使用字母代替。页首展示三键一旋钮键盘外观示意图，不作为实拍照片或版本界面截图宣称。

素材从主仓库同名路径复制到本仓库的文档归档目录，构建时复制到 `dist/assets/`，不依赖私有源码仓库的在线图片：

- `docs/design/branding/chamii-app-icon.png`：512 × 512 正式应用图标，原始图案来源为 `https://iam.chamii.com/assets/chamii-logo-icon-only.png`，加工规范见主仓库 `docs/design/brand-assets.md`。
- `docs/hardware/final-product-view.png`：1152 × 928 键盘产品外观示意图，沿用主仓库归档素材。

替换素材后重新构建、刷新并由真实用户重新验收；图片替代文本支持全部 21 种界面语言。

## 后续使用 Cloudflare 加速

当前没有自有域名，**没有启用 Cloudflare 加速**。无法为不属于自己的 `github.io` 域名启用 Cloudflare DNS 代理。接入后仍以 GitHub Pages 为源站，不改用 Cloudflare Pages 或 Workers 承载。

1. 准备自有域名，将 DNS 托管到 Cloudflare；建议使用专属子域名，例如 `download.example.com`，不要直接改动正在使用的业务记录。
2. 先按 GitHub 指引验证域名归属并在仓库 Pages 设置中添加该自定义域名，避免悬空 DNS 带来的域名接管风险。只有真实域名确定后才维护对应 `CNAME` 文件，不提交示例域名。
3. 在 Cloudflare 为该子域名配置 CNAME，目标为 **`misaya.github.io`**，不是带路径的 `misaya.github.io/chamii-releases/`。先使用 **DNS only** 完成 GitHub 域名校验、证书签发和 HTTPS 验证。
4. 确认 GitHub Pages 的 **Enforce HTTPS** 可用，证书正常后开启 Cloudflare **Proxied**；SSL/TLS 采用 **Full (strict)**，不要使用 Flexible。如影响 GitHub 证书续期，临时关闭代理完成校验，再恢复并复查。
5. 对该站点主机名配置短时间的静态缓存。HTML 和 `releases.json` 建议边缘缓存不超过 5 分钟，浏览器不设置长时间强缓存；CSS/JS 没有内容哈希，同样不能设置 `immutable`。版本页发布后按需清理该主机名的缓存。
6. 核对自定义域名根路径下的资源、两个渠道和下载链接，并通过响应头确认 Cloudflare 代理与实际缓存命中。绑定自定义域名后，GitHub.io 入口可能重定向到自定义域名，源站承载仍是 GitHub Pages。

**网页加速不等于安装包加速。** 安装包仍直接从 `github.com/.../releases/download/...` 下载，更新清单仍使用既有地址；Cloudflare 只代理自有域名下的网页资源，不会自动代理 GitHub Release 附件或 `raw.githubusercontent.com`。若未来需要安装包加速，必须单独设计与验证下载分发，保留签名和 SHA-256，不在本次修改客户端端点。

参考：[GitHub 自定义域名配置](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)、[Cloudflare DNS 记录](https://developers.cloudflare.com/dns/manage-dns-records/reference/dns-record-types/)、[Cloudflare 代理状态](https://developers.cloudflare.com/dns/proxy-status/)。
