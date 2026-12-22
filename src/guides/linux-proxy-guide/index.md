---
title: Linux桌面与服务器环境机场客户端配置入门指南
description: 全面覆盖 Linux 桌面端（GUI）与无图形界面服务器（CLI）环境下的机场客户端选择、环境变量代理管理、systemd 后台托管、Docker 与包管理器代理以及安全注意事项。
surface: review
updatedAt: 2026-12-22
schemaType: Article
faq:
  - q: "Linux 桌面端最推荐哪几款支持机场订阅的图形客户端？"
    a: "主流开源选择包括 Clash Verge Rev（基于 Mihomo 内核，支持 .deb/.rpm/.AppImage，规则与覆写能力最强）、Hiddify（全平台界面统一，基于 sing-box 生态）以及 v2rayN 的 Linux 桌面版本。选择前先确认 CPU 架构（x86_64 还是 arm64）以及机场提供的订阅格式是否匹配。"
  - q: "没有图形界面的 Linux 服务器（VPS/WSL）怎么使用机场代理？"
    a: "无界面环境通常直接使用 Mihomo 或 sing-box 的官方命令行二进制文件，配合本地配置文件（YAML/JSON）并通过 systemd 托管后台运行。需要代理时在终端临时导出 http_proxy / https_proxy / all_proxy 环境变量，或通过 proxychains 等工具按命令调用，尽量不要在生产服务器上盲目开启全局 TUN 接管所有入站流量。"
  - q: "为什么我在 Linux 终端设置了 HTTP_PROXY，但 ping 或部分命令还是不走代理？"
    a: "ping 使用的是 ICMP 协议，普通 HTTP/SOCKS 代理环境变量只对遵循该规范的 TCP/HTTP 应用生效（如 curl、git、pip、wget）。此外，部分程序只识别小写 http_proxy 或大写 HTTP_PROXY，或者需要单独配置自身的代理参数（如 docker daemon、apt 或 git config）。"
  - q: "在 Linux 上配置 sudo 命令时为什么代理环境变量消失了？"
    a: "Linux 的 sudo 默认出于安全考虑会重置大多数环境变量，因此你在普通用户 shell 里 export 的 http_proxy/https_proxy 不会自动传给 sudo 进程。临时需要时可使用 sudo -E（保留当前环境）或直接在命令前显式传递变量（如 sudo http_proxy=... apt update）。"
  - q: "在远程 SSH 连接的 Linux 服务器上误开了全局 TUN 模式导致失联怎么办？"
    a: "开启全局 TUN 会修改系统路由表，如果 SSH 连接流量没有提前做直连排除，就可能瞬间断开且无法重连。解决只能通过云厂商控制台的 VNC / 救援模式登录关闭服务并恢复路由。因此远程服务器强烈建议仅使用本地 mixed/http/socks 监听端口 + 按需环境变量，不要轻易开全局透明代理。"
---

# Linux桌面与服务器环境机场客户端配置入门指南

使用 Windows 或 macOS 时，大多数教程都会让你双击安装图标、点开系统代理开关就完事。到了 **Linux** 世界，情况会明显分为两大阵营：**一类是使用 Ubuntu、Debian、Fedora、Arch 等发行版的桌面开发用户**，需要浏览器、IDE、终端、Git 和 AI 工具协同工作；**另一类则是操作无图形界面（Headless）服务器、NAS、树莓派或 WSL2 子系统的用户**，核心需求是让特定命令、镜像拉取或开发工具顺畅访问外部资源。

因为 Linux 发行版多样、包管理机制与桌面环境（X11/Wayland）各不相同，再加上远程服务器还有「改错路由导致 SSH 失联」的风险，照搬桌面操作很容易踩坑。这篇指南会把 **Linux 桌面端 GUI** 与 **无界面服务器 CLI** 两条路线彻底拆开讲清，涵盖架构核对、开源客户端选型、环境变量管理、`systemd` 后台托管、常用开发工具（Git / apt / Docker / pip / npm）代理配合、以及绝对要守住的安全红线。

如果你同时在多台设备间切换，也可以结合站内的 [客户端下载中心](/clients/)、[sing-box机场订阅配置入门](/guides/sing-box-guide/) 和 [Hiddify全平台机场客户端使用指南](/guides/hiddify-guide/) 对照查阅。

## 一、先确认你的 Linux 环境：桌面 GUI vs 无界面服务器

动手前花十秒钟运行一条终端命令，就能避免下错安装包：

- **确认 CPU 架构**：在终端运行 `uname -m`。返回 `x86_64` 代表常规 Intel/AMD 64 位处理器（对应下载包名里的 `amd64` / `x64` / `x86_64`）；返回 `aarch64` 代表 ARM64 设备（如树莓派 64 位系统、ARM 服务器、Apple Silicon 虚拟机等，对应下载包名里的 `arm64` / `aarch64`）。
- **确认发行版与包格式**：
  - Ubuntu / Debian / Linux Mint / Pop!_OS → 优先选 `.deb`；
  - Fedora / RHEL / CentOS / AlmaLinux → 优先选 `.rpm`；
  - Arch Linux / Manjaro → 可查看官方仓库或正规社区包说明；
  - 不确定或希望跨发行版免安装 → 选 `.AppImage`（注意部分精简系统需先安装 `libfuse2` 并执行 `chmod +x` 授权）。
- **确认是否有图形界面**：桌面办公电脑直接选 GUI 客户端；纯命令行服务器、SSH 远程主机、Docker 容器宿主机强烈建议只用 CLI 内核（`mihomo` 或 `sing-box`）。

## 二、路线一：Linux 桌面端 GUI 客户端选择与安装要点

如果你的主力机是 Linux 桌面（用来写代码、查资料、跑 AI CLI 工具），目前最推荐以下三款持续维护的开源客户端：

| 客户端 | 底层生态 | 推荐订阅格式 | 核心优势与适用场景 |
| --- | --- | --- | --- |
| **Clash Verge Rev** | Mihomo（原 Clash Meta） | Clash / Mihomo YAML | **桌面端综合首选**，界面现代、规则覆写强大、支持 Service Mode 与 TUN 虚拟网卡，适合重度开发与日常办公 |
| **Hiddify** | sing-box 生态 | sing-box / 通用兼容订阅 | 五端界面完全一致，开箱即用门槛低，适合同时在手机与 Windows/macOS 上使用 Hiddify 的多平台用户 |
| **v2rayN（Linux 桌面版）** | Xray / sing-box 等核心 | Base64 / 通用订阅 | 轻量实用，适合习惯 Windows 端 v2rayN 列表逻辑、只需要清晰节点管理和本地端口转发的用户 |

### 桌面端安装的 4 个高频避坑点

1. **只认准官方 GitHub Releases**：Linux 圈虽然普遍安全意识较强，但依然不要从不明论坛或网盘下载别人重新打包的二进制文件。下载前核对仓库名、发布时间和 SHA256 校验值（如有提供）。
2. **Wayland 环境下的显示与托盘图标问题**：如果你使用新版 Ubuntu / Fedora 默认的 Wayland 会话，部分基于 Electron/Tauri 或旧托盘协议的客户端可能会出现系统托盘图标消失、窗口模糊或缩放异常。遇到时可确认桌面环境是否安装了托盘扩展（如 GNOME 下的 AppIndicator 扩展），或者关注客户端官方 Issues 中针对 Wayland 的启动参数说明。
3. **系统代理 vs 终端代理不是一回事**：在 Linux 桌面客户端里打开「System Proxy（系统代理）」，通常只会写入 GNOME/KDE 的桌面网络设置（Chrome/Firefox 等浏览器会读取它）。**但打开一个终端（Terminal）后，里面的 `curl`、`git`、`wget`、`pip`、`npm` 往往并不会自动走系统代理**！你需要额外在终端配置环境变量（见下文第四节），或者直接开启客户端的 **TUN 虚拟网卡模式**（通常需先安装 Service Mode 或授予网络权限）。
4. **注意多开冲突**：如果你打算从 Hiddify 切换到 Clash Verge Rev，记得先完全退出旧客户端并确认后台没有残留进程占用 `7890`/`7897`/`2080` 等常用本地端口。

## 三、路线二：无图形界面服务器 / WSL2 的 CLI 部署思路

在没有桌面的 Linux 服务器、NAS、树莓派或 WSL2 中，安装一个带浏览器内核（WebView/Electron）的 GUI 客户端毫无意义，只会白白吃掉几百 MB 内存。最干净、最稳定、最容易排错的做法是：**直接运行单个静态编译的开源内核二进制（`mihomo` 或 `sing-box`），仅监听本机回环地址 `127.0.0.1` 的 HTTP/SOCKS5 混合端口**。

### 1. 标准目录规划（方便维护与回滚）

不要把内核和配置文件随手扔在 `/root` 或 `/tmp` 里。推荐按 Linux 标准习惯建立独立目录，例如：

- `/usr/local/bin/mihomo`（或 `/usr/local/bin/sing-box`）：存放可执行内核文件；
- `/etc/mihomo/`（或 `/etc/sing-box/`）：存放主配置文件 `config.yaml` / `config.json` 与必要的规则集/GEO 文件；
- 文件权限尽量收紧（配置文件里包含机场订阅凭证或节点密码，建议只允许运行该服务的用户读取，不要设为 `777`）。

### 2. 安全获取与更新配置

如果服务器本身暂时无法直连拉取机场订阅 URL，切勿强行在网上找第三方转换站。稳妥做法是：**先在你自己的个人电脑上从机场官方后台下载/保存对应的配置文件（并检查无误），再通过 `scp` 或 SFTP 安全传到服务器的 `/etc/mihomo/config.yaml`**。

同时**务必检查配置文件里的两个安全字段**：

- **监听地址**：确认 `mixed-port` 或 `socks-port` 配合 `bind-address: 127.0.0.1`（或 `allow-lan: false`）。除非你非常清楚内网防火墙边界，否则**严禁把代理端口绑定到 `0.0.0.0` 并暴露在公网服务器上**，否则几小时内就会被全网扫描器白嫖跑光全部机场流量甚至引发合规风险。
- **控制面板 API（`external-controller`）**：如果服务器不需要远程可视化切换节点，建议直接关闭或仅监听 `127.0.0.1:9090`，且必须设置足够复杂的随机 `secret` 密钥。
- **关闭默认 TUN（尤其远程 SSH 服务器！）**：在远程 VPS 上运行机场内核时，**强烈建议关闭 `tun.enable`（设为 `false`）**。因为一旦 TUN 接管默认路由而没有正确排除 SSH 端口和服务端 IP，你敲下回车的那一刻 SSH 连接就会立刻卡死失联。

### 3. 使用 `systemd` 实现开机自启与日志管理

配置好文件后，先在前台手动测试一次启动，确认没有 `config error` 或端口占用报错。确认能正常跑通后，再编写一个简短的 `systemd` 服务单元文件（例如 `/etc/systemd/system/mihomo.service`）：

```ini
[Unit]
Description=Mihomo Proxy Service
After=network.target

[Service]
Type=simple
ExecStart=/usr/local/bin/mihomo -d /etc/mihomo
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target
```

启用并启动后，日常维护只需要两条熟悉的标准命令：

- 查看运行状态与最近日志：`systemctl status mihomo` 或 `journalctl -u mihomo -n 50 --no-pager`
- 修改配置后安全重载：`systemctl restart mihomo`

这套方案没有任何花哨依赖，占用内存通常只有几十 MB，即使服务器重启也能平稳恢复。

## 四、环境变量代理管理：优雅地「按需开启、随时关闭」

在 Linux 终端里，最实用且不容易把系统环境搞乱的做法，是在 `~/.bashrc` 或 `~/.zshrc` 里加两个极简的开关函数（假设你本地客户端或 CLI 内核的混合代理端口是 `7897`；如果使用其他端口如 `7890` 或 `2080`，按实际替换即可）：

```bash
proxy_on() {
  export http_proxy="http://127.0.0.1:7897"
  export https_proxy="http://127.0.0.1:7897"
  export all_proxy="socks5h://127.0.0.1:7897"
  export HTTP_PROXY="$http_proxy"
  export HTTPS_PROXY="$https_proxy"
  export ALL_PROXY="$all_proxy"
  export no_proxy="localhost,127.0.0.1,::1,192.168.0.0/16,10.0.0.0/8,172.16.0.0/12"
  export NO_PROXY="$no_proxy"
  echo "Terminal proxy enabled (7897)"
}

proxy_off() {
  unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY
  echo "Terminal proxy disabled"
}
```

### 为什么强烈建议同时写大小写和 `no_proxy`？

1. **大小写兼容性**：Linux 生态里不同工具习惯不同，有的只读小写 `https_proxy`，有的只读大写 `HTTPS_PROXY`，两边同时导最省心。
2. **使用 `socks5h://` 而不是 `socks5://`**：多出来的那个 `h` 代表域名解析（DNS）也通过代理端进行，能有效避免部分终端工具在本地提前解析海外域名导致污染超时。
3. **保留 `no_proxy` 内网白名单**：如果不排除 `localhost`、`127.0.0.1` 和常见局域网网段，当你本地起了开发服务（如 `http://127.0.0.1:3000`）或访问内网 GitLab 时，请求可能会绕去代理端口导致莫名报错。
4. **为什么不建议写死全局永久代理？**：如果你把 `export http_proxy=...` 直接裸写进 `~/.bashrc` 每次打开终端都自动生效，那么哪天你没开客户端或者内核维护停掉了，你打开终端连本地的很多命令都会卡住超时。用 `proxy_on` / `proxy_off` 按需开关才是最干净的工程习惯。

## 五、常用开发工具与包管理器代理速查表

很多新手开完 `proxy_on` 后依然发现某些命令不走代理，下面是 Linux 开发环境最常见的几类工具特性汇总：

| 工具 / 场景 | 是否默认读取 `http_proxy` | 注意事项与排查要点 |
| --- | --- | --- |
| **`curl` / `wget`** | 是 | 测试连通性时建议带 `-I`（仅请求响应头）避免拉取大文件浪费机场流量 |
| **`git`（HTTPS 协议）** | 是 | 若只想对 GitHub 等特定域走代理，可通过 `git config` 按域名单独配置，不影响内网 Git |
| **`apt` / `dnf` / `pacman`** | 需注意 `sudo` | **`sudo` 默认清除环境变量**！需用 `sudo -E apt update` 或在命令前显式传递，或仅对特定仓库配置代理文件 |
| **`pip` / `npm` / `cargo` / `go`** | 大多数是 | 同时注意排查是否配置了冲突的国内镜像源；切勿让大体积依赖包长期走高倍率机场节点 |
| **Docker 拉取镜像 (`docker pull`)** | **否**（由守护进程执行） | `docker pull` 的实际请求由后台 `dockerd` 发出，不读取当前终端环境变量。需要为 `docker.service` 配置 `systemd` drop-in 环境变量（`HTTP_PROXY` / `HTTPS_PROXY` / `NO_PROXY`）并重载重启服务 |
| **IDE / 命令行 AI 工具（Cursor / Claude Code）** | 部分读取，部分需确认 | 桌面端可配合客户端规则分流或 TUN；终端 AI 工具建议先参考站内 [Claude Code与命令行AI工具代理设置完整教程](/guides/claude-code-cli-proxy-guide/) |
| **`ping`** | **否** | `ping` 走 ICMP 协议，根本不经过 HTTP/SOCKS 代理。测试代理是否生效不能靠 `ping` |

### 给 WSL2 用户的特别提示

如果你在 Windows 里使用 WSL2（Ubuntu 等），Windows 宿主机上运行着 Clash Verge Rev 或 Hiddify，而 WSL2 默认处于 NAT 网络模式，里面填 `127.0.0.1:7897` 有时访问不到宿主机。常见解决思路有两种：一是开启较新 Windows 11 / WSL2 支持的 **mirrored（镜像网络）模式**，让 WSL2 直接共享 `127.0.0.1`；二是在确认防火墙放行的前提下通过 WSL2 虚拟网关指向宿主机端口。

## 六、Linux 代理环境的安全与流量防漏守则

在桌面和服务器环境使用机场订阅，一定要养成下面四个习惯：

1. **绝不在公网服务器长期开放无认证代理端口**：哪怕只是「临时开十分钟测试」，只要绑定 `0.0.0.0` 且无密码，就极易被扫描器探测并滥用。
2. **定期核查节点倍率与大文件下载**：Linux 上跑一次 `docker pull`、下载一份数据集或拉取大型容器镜像动辄数 GB。如果此时开着 `2x`/`3x` 高倍率节点，流量消耗会非常惊人。开始大体积下载前，先切回常规 `1x` 节点或直连国内镜像站。
3. **不要把机场订阅链接明文提交进 Git 仓库**：很多开发者习惯用 dotfiles 仓库同步环境配置，千万别把包含订阅 URL 或 `config.yaml` 的文件不小心 `git push` 到公开 GitHub 仓库。一旦误传，立刻去机场后台重置订阅链接并清理仓库历史。
4. **保持理性选购与主备分离**：服务器或主力开发环境非常看重连续性，建议结合站内 [2027机场排行榜](/rankings/)、[机场资料库](/airports/) 和 [套餐列表](/packages/) 对比透明度与月付门槛，先月付验证稳定性，再考虑长期搭配。

## 七、SSH 远程开发、内网穿透与多项目环境中的代理隔离策略

在真实的 Linux 开发与运维工作流中，很多问题并不是「怎么连上代理」，而是**「怎么让该走代理的流量顺畅走代理，同时绝对不干扰内网资源、生产环境与 SSH 会话」**。下面梳理四类最常见的工程场景处理方式，照着做能省去大量排错时间。

### 1. VS Code Remote-SSH 与远程开发容器

如果你经常在本地电脑用 VS Code Remote-SSH 连到一台 Linux 开发机，最容易遇到的问题是「远程端下载 VS Code Server 扩展卡死」或者「终端里的 Copilot / 插件连不上」。这里要分清两条流量路径：

- **本地 → 远程服务器本身的 SSH 连接**：应该走直连（或者内网 VPN），不要绕道海外机场节点，否则延迟高还容易因为节点波动把 SSH 会话踢掉。
- **远程服务器内部向外拉取扩展 / API / Git 仓库**：应该通过远程服务器本机监听的 `127.0.0.1:7897` 代理端口（或者配合 VS Code 提供的安全反向端口转发功能）按需转发。排查时可以先在远程终端运行 `curl -I -x http://127.0.0.1:7897 https://example.com` 验证代理本身是否工作正常，再查插件自己的设置项。

### 2. Git 仓库的精细化按域名分流（避免影响公司内网 GitLab）

很多开发者一旦把 `http_proxy` 写死在全局环境里，访问公司内网的 GitLab 或私有代码库就会立刻报错。最干净的做法是不动全局环境变量，而是只针对需要代理的托管域名单独设置 Git 代理，或者在不需要代理的内网域名上明确置空：

- 通过 `git config --global http.https://github.com.proxy http://127.0.0.1:7897` 仅让特定海外仓库域名走代理；
- 这样一来，拉取开源代码流畅无比，推送公司内网项目时完全不受代理客户端开关状态的影响。
- 更多 IDE 与 Git 协同配置细节，还可以同步参考站内的 [Cursor与GitHub Copilot代理配置指南](/guides/cursor-copilot-proxy-guide/)。

### 3. Linux 常见代理排错四步法（日志优先于盲改）

当你在 Linux 下遇到命令行超时、TLS 错误或端口拒连时，不要急着删配置文件重装，按下面四步查最直接：

1. **查监听端口是否活着**：用 `ss -tulpn | grep 7897`（或你实际配置的端口号）确认代理内核确实正在监听 `127.0.0.1`，而不是崩溃退出了或者监听在了错误的端口上。
2. **查环境变量是否冲突**：运行 `env | grep -i proxy`，看看终端里是不是同时混着大小写不同的旧端口（比如以前写过 `7890`，现在换成了 `7897`）。很多莫名其妙的「连接被拒绝」就是因为残留了旧端口环境变量。
3. **查代理服务端日志**：如果用 `systemd` 托管，运行 `journalctl -u mihomo -n 100 --no-pager`（或对应服务名），直接看请求到达内核后是被 `DIRECT` 直连了、命中了哪个策略组、还是报了 `timeout` / `EOF` / `handshake failed`。
4. **查系统时间与 CA 根证书**：新装的精简版 Linux 容器或服务器有时缺少最新的根证书包（`ca-certificates`）或者时钟没有开启 NTP 同步，这会直接导致所有 HTTPS 请求与节点 TLS 握手失败。补充安装证书包并确认 `timedatectl` 显示时间已同步，问题往往迎刃而解。

### 4. Linux 桌面端与服务器双环境下的订阅管理建议

如果你同时拥有一台 Linux 笔记本和一两台常用开发机，最容易踩的坑是把同一份主力机场的订阅文件到处复制、久了连哪台机器上跑的是哪个版本都忘了。推荐遵守三条简洁习惯：

- **台账化记录端口与用途**：在自己的离线笔记或密码管理器里简单记下每台设备装的内核类型（Mihomo 还是 sing-box）、监听端口以及对应机场账号到期时间；
- **大流量下载优先切直连国内镜像**：无论是 `apt` 更新系统、`docker pull` 常用基础镜像，还是下载 Python/Node 依赖包，只要有稳定可靠的官方国内镜像源就优先直连镜像，把宝贵的机场套餐流量留给真正需要跨境访问的文档、API 与 AI 工具；
- **不要忽视并发设备与 IP 合理使用规则**：虽然大多数开发者只是在个人设备上低频使用，但如果多台分布在异地云机房的服务器同时挂着同一条个人机场订阅长期跑任务，很容易触发服务商的共享风控或异常 IP 限制。需要了解具体边界时，可以提前查阅站内的 [机场不限设备数量是什么意思](/guides/unlimited-devices/) 与 [机场多设备使用的常见问题与分流建议](/guides/multi-device-issues/)。

## 八、什么时候考虑「单机 CLI + 路由器网关」结合方案？

如果你在家里有一台 Ubuntu 台式机、一台 MacBook、外加几台开发测试用的树莓派或虚拟机，每台 Linux 机器都单独装一遍内核、手动同步一遍配置文件，后期更换机场或更新订阅时确实挺繁琐。这时候可以考虑更优雅的分层思路：

- **家庭局域网内固定设备**：交给已经配置好分流规则与下载绕过的软路由（例如 [OpenClash软路由部署与机场订阅分流注意事项](/guides/openclash-router-guide/)）统一处理；
- **随身携带的笔记本与外出设备**：继续使用桌面端 GUI 客户端（Clash Verge Rev 或 Hiddify）配合按需 `proxy_on` / `proxy_off` 函数；
- **云端或跨地域远程测试机**：保持克制，仅在确实需要拉取外部依赖的短时任务中临时启用仅监听 `127.0.0.1` 的轻量化 CLI 内核，任务结束随手关闭，既省流量又把安全风险压到最低。

无论你最终采用桌面 GUI 还是纯命令行方案，核心消费原则始终不变：**先看清套餐真实规则与价格口径、小额月付在真实环境下测试、不冲动年付、并做好主备分离**。欢迎随时结合站内的 [2027机场排行榜](/rankings/)、[机场资料库](/airports/)、[套餐列表](/packages/)、[客户端下载中心](/clients/) 与 [常见问题 FAQ](/faq/) 做进一步核验。

### 4. Linux 上使用代理时如何避免与防火墙（UFW / firewalld）冲突

在 Ubuntu/Debian 桌面或服务器上，不少人会顺手开启 `ufw` 防火墙；而在 Fedora/RHEL 系列上则默认启用 `firewalld`。正常情况下，只要你的代理内核只监听 `127.0.0.1` 回环地址，本机应用访问本地代理端口不会受到入站防火墙阻拦。只有在极少数「需要局域网内其他设备连接该主机代理」或开启了 TUN 虚拟网卡转发的场景下，才需要明确核查防火墙对相应虚拟网卡或内网网段的规则。**切忌为了图省事直接永久关闭防火墙或把端口对公网全部放行**。

## 常见问题（FAQ）

### Linux 桌面端最推荐哪几款支持机场订阅的图形客户端？

主流开源选择包括 Clash Verge Rev（基于 Mihomo 内核，支持 .deb/.rpm/.AppImage，规则与覆写能力最强）、Hiddify（全平台界面统一，基于 sing-box 生态）以及 v2rayN 的 Linux 桌面版本。选择前先确认 CPU 架构（x86_64 还是 arm64）以及机场提供的订阅格式是否匹配。

### 没有图形界面的 Linux 服务器（VPS/WSL）怎么使用机场代理？

无界面环境通常直接使用 Mihomo 或 sing-box 的官方命令行二进制文件，配合本地配置文件（YAML/JSON）并通过 systemd 托管后台运行。需要代理时在终端临时导出 http_proxy / https_proxy / all_proxy 环境变量，或通过 proxychains 等工具按命令调用，尽量不要在生产服务器上盲目开启全局 TUN 接管所有入站流量。

### 为什么我在 Linux 终端设置了 HTTP_PROXY，但 ping 或部分命令还是不走代理？

ping 使用的是 ICMP 协议，普通 HTTP/SOCKS 代理环境变量只对遵循该规范的 TCP/HTTP 应用生效（如 curl、git、pip、wget）。此外，部分程序只识别小写 http_proxy 或大写 HTTP_PROXY，或者需要单独配置自身的代理参数（如 docker daemon、apt 或 git config）。

### 在 Linux 上配置 sudo 命令时为什么代理环境变量消失了？

Linux 的 sudo 默认出于安全考虑会重置大多数环境变量，因此你在普通用户 shell 里 export 的 http_proxy/https_proxy 不会自动传给 sudo 进程。临时需要时可使用 sudo -E（保留当前环境）或直接在命令前显式传递变量（如 sudo http_proxy=... apt update）。

### 在远程 SSH 连接的 Linux 服务器上误开了全局 TUN 模式导致失联怎么办？

开启全局 TUN 会修改系统路由表，如果 SSH 连接流量没有提前做直连排除，就可能瞬间断开且无法重连。解决只能通过云厂商控制台的 VNC / 救援模式登录关闭服务并恢复路由。因此远程服务器强烈建议仅使用本地 mixed/http/socks 监听端口 + 按需环境变量，不要轻易开全局透明代理。
