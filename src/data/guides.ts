export const GUIDE_GROUPS = [
  '机场推荐与选购',
  '套餐与消费决策',
  '品牌与服务评估',
  '客户端与订阅教程',
  '使用与故障排查',
  'AI与远程办公专题',
  '进阶客户端与运维',
] as const;

export type GuideGroup = (typeof GUIDE_GROUPS)[number];

export interface GuideMeta {
  slug: string;
  href: string;
  group: GuideGroup;
  title: string;
  desc: string;
  keyword: string;
}

export const GUIDE_INDEX: GuideMeta[] = [
  // A组：机场推荐与选购（10篇）
  { slug: '2027-buying-guide', href: '/guides/2027-buying-guide/', group: '机场推荐与选购', title: '2027机场推荐完整选购指南：从需求判断到套餐比较', desc: '梳理需求场景、预算边界、月付试错、套餐对比与风险核验的完整决策框架。', keyword: '2027机场推荐' },
  { slug: 'how-to-read-ranking', href: '/guides/how-to-read-ranking/', group: '机场推荐与选购', title: '2027机场排行榜应该怎么看：排名规则与选购逻辑', desc: '拆解榜单排序逻辑、商业披露标识、核验状态与个人需求匹配方法。', keyword: '2027机场排行榜' },
  { slug: 'beginner-checklist', href: '/guides/beginner-checklist/', group: '机场推荐与选购', title: '新手如何选择第一家机场：从注册到订阅导入全流程', desc: '面向零基础用户的完整入门路线，避开预付风险与假冒下载入口。', keyword: '新手机场推荐' },
  { slug: 'how-to-judge-stability', href: '/guides/how-to-judge-stability/', group: '机场推荐与选购', title: '机场推荐中的稳定性应该如何判断', desc: '解释晚高峰波动、运营商差异与长期连续观察的重要性，拒绝单一截图误导。', keyword: '稳定机场推荐' },
  { slug: 'cheap-vs-value', href: '/guides/cheap-vs-value/', group: '机场推荐与选购', title: '便宜机场和高性价比机场有什么区别', desc: '从直接月付门槛、每GB有效成本、条款透明度与隐性限制区分真正性价比。', keyword: '高性价比机场' },
  { slug: 'student-guide', href: '/guides/student-guide/', group: '机场推荐与选购', title: '学生党机场选购指南：如何控制长期使用成本', desc: '在有限预算下合理安排流量、避免冲动年付并做好合规设备管理。', keyword: '学生党机场推荐' },
  { slug: 'monthly-vs-annual', href: '/guides/monthly-vs-annual/', group: '机场推荐与选购', title: '机场月付和年付怎么选：现金流与风险收益对比', desc: '严格区分直接月付价与年付总价折算价，给出分阶段升级建议。', keyword: '机场月付和年付哪个好' },
  { slug: 'pre-purchase-verification', href: '/guides/pre-purchase-verification/', group: '机场推荐与选购', title: '机场购买前需要核验的关键事项清单', desc: '付款前逐项核对结账总价、优惠码、重置周期、设备上限与退款条款。', keyword: '机场购买前需要注意什么' },
  { slug: 'backup-plan-guide', href: '/guides/backup-plan-guide/', group: '机场推荐与选购', title: '机场长期使用如何准备备用方案', desc: '讲解主备分离策略、不同周期搭配、订阅备份与突发故障应急思路。', keyword: '机场备用方案' },
  { slug: 'avoid-hype', href: '/guides/avoid-hype/', group: '机场推荐与选购', title: '机场套餐选择中的常见误区与风险识别', desc: '剖析折算价误导、虚假测速截图、夸张宣传与隐藏商业合作等常见陷阱。', keyword: '机场宣传识别' },

  // B组：套餐与消费决策（10篇）
  { slug: 'package-cost-calculation', href: '/guides/package-cost-calculation/', group: '套餐与消费决策', title: '机场套餐价格比较指南：如何计算真实使用成本', desc: '结合月付、年付、优惠码与高倍率节点系数计算实际有效单价。', keyword: '机场套餐价格比较' },
  { slug: 'traffic-guide', href: '/guides/traffic-guide/', group: '套餐与消费决策', title: '机场每月流量应该如何规划与估算', desc: '按网页办公、AI工具交互、视频分辨率与大文件同步估算合适GB档位。', keyword: '机场每月流量多少够用' },
  { slug: 'multiplier-explained', href: '/guides/multiplier-explained/', group: '套餐与消费决策', title: '机场倍率是什么意思：流量消耗如何准确计算', desc: '详解 0.5x、1x、1.5x、2x 节点倍率机制及其对真实成本的影响。', keyword: '机场倍率是什么意思' },
  { slug: 'unlimited-devices', href: '/guides/unlimited-devices/', group: '套餐与消费决策', title: '机场不限设备数量是什么意思：合理使用边界说明', desc: '区分并发设备数、在线IP限制、速率限制与账号共享风控规则。', keyword: '机场不限设备' },
  { slug: 'billing-cycles-guide', href: '/guides/billing-cycles-guide/', group: '套餐与消费决策', title: '机场月付、季付、半年付和年付完整对比', desc: '从退出成本、折扣幅度、服务周期变化与资金安全维度横向分析。', keyword: '机场付款周期' },
  { slug: 'coupon-guide', href: '/guides/coupon-guide/', group: '套餐与消费决策', title: '机场优惠码的使用方法与常见失效原因', desc: '详解首单优惠、循环折扣、满减门槛与结账金额最终复核步骤。', keyword: '机场优惠码怎么使用' },
  { slug: 'refund-guide', href: '/guides/refund-guide/', group: '套餐与消费决策', title: '机场退款政策应该如何阅读与保留凭证', desc: '拆解退款时限、流量消耗门槛、手续费、余额退回与争议沟通要点。', keyword: '机场退款政策怎么看' },
  { slug: 'traffic-reset-rules', href: '/guides/traffic-reset-rules/', group: '套餐与消费决策', title: '机场流量重置、结转和清零规则深度解析', desc: '对比自然月重置、订单日重置、付费重置包与一次性不限时流量规则。', keyword: '机场流量重置规则' },
  { slug: 'low-price-plan-risks', href: '/guides/low-price-plan-risks/', group: '套餐与消费决策', title: '机场低价套餐有哪些需要注意的地方', desc: '分析超低价套餐可能伴随的限速、高倍率、短周期活动价与售后限制。', keyword: '低价机场注意事项' },
  { slug: 'match-plan-to-needs', href: '/guides/match-plan-to-needs/', group: '套餐与消费决策', title: '如何判断机场套餐是否适合自己的真实需求', desc: '用使用频率、设备数量、网络场景与预算弹性建立个人化选购矩阵。', keyword: '机场套餐怎么选' },

  // C组：品牌与服务评估（10篇）
  { slug: 'how-to-read-brand-archive', href: '/guides/how-to-read-brand-archive/', group: '品牌与服务评估', title: '如何阅读机场品牌档案：从已知参数到待核验项', desc: '教你区分已核验事实、部分核验信息与待核验字段，减少盲目下单。', keyword: '机场品牌档案' },
  { slug: 'verify-operation-time', href: '/guides/verify-operation-time/', group: '品牌与服务评估', title: '机场运营时间应该如何核验', desc: '通过域名变更史、公告连续性与多来源交叉印证避免轻信夸张年数。', keyword: '机场运营时间核验' },
  { slug: 'official-vs-affiliate-links', href: '/guides/official-vs-affiliate-links/', group: '品牌与服务评估', title: '机场官方入口与第三方推广链接的区别与识别', desc: '透明解释推广链接机制、返佣披露规范与防范仿冒钓鱼站的方法。', keyword: '机场官方入口识别' },
  { slug: 'data-completeness-check', href: '/guides/data-completeness-check/', group: '品牌与服务评估', title: '如何判断机场套餐与服务资料是否完整', desc: '列出衡量信息透明度的核心字段与常见隐瞒项。', keyword: '机场资料完整度' },
  { slug: 'basics', href: '/guides/basics/', group: '品牌与服务评估', title: '机场基础知识科普：节点地区、线路架构与协议一次看懂', desc: '用通俗语言解释订阅、中转、专线术语、节点地区与倍率关系。', keyword: '机场节点地区与线路' },
  { slug: 'evaluate-customer-support', href: '/guides/evaluate-customer-support/', group: '品牌与服务评估', title: '机场客服与工单服务应该如何客观评价', desc: '围绕响应速度、问题解决能力、文档质量与售后边界建立观察维度。', keyword: '机场客服评价' },
  { slug: 'verify-announcements', href: '/guides/verify-announcements/', group: '品牌与服务评估', title: '机场公告和运营状态应该如何核验', desc: '看懂维护公告、节点迁移通知、计费变更与异常停机说明。', keyword: '机场运营状态' },
  { slug: 'decode-vague-claims', href: '/guides/decode-vague-claims/', group: '品牌与服务评估', title: '如何识别机场宣传中的模糊描述与绝对化承诺', desc: '逐条拆解「全线专线」「不限速」「永久稳定」等模糊表述背后的待核验问题。', keyword: '机场模糊宣传识别' },
  { slug: 'long-term-stability-metrics', href: '/guides/long-term-stability-metrics/', group: '品牌与服务评估', title: '机场长期服务稳定性有哪些可观察指标', desc: '在没有探针数据时，如何用公告频率、套餐连续性与多时段自测建立记录。', keyword: '机场稳定性指标' },
  { slug: 'brand-comparison-standards', href: '/guides/brand-comparison-standards/', group: '品牌与服务评估', title: '机场品牌对比应该使用哪些统一标准', desc: '建立可复核、无偏向的跨品牌横向比较表设计方法与权重思路。', keyword: '机场品牌对比标准' },

  // D组：客户端与订阅教程（10篇）
  { slug: 'tutorials', href: '/guides/tutorials/', group: '客户端与订阅教程', title: 'Clash机场订阅导入完整教程与通用配置说明', desc: '覆盖主流 Clash 生态客户端的订阅导入、规则模式与系统代理基础步骤。', keyword: 'Clash机场订阅导入' },
  { slug: 'clash-verge-rev-guide', href: '/guides/clash-verge-rev-guide/', group: '客户端与订阅教程', title: 'Clash Verge Rev机场订阅配置完整指南', desc: '详解安装包选择、订阅更新、TUN模式、规则覆写与常见问题处理。', keyword: 'Clash Verge Rev配置' },
  { slug: 'shadowrocket-guide', href: '/guides/shadowrocket-guide/', group: '客户端与订阅教程', title: 'Shadowrocket小火箭机场订阅导入教程', desc: '讲解外区商店下载注意事项、Subscribe订阅导入、分流模式与排错。', keyword: 'Shadowrocket订阅导入' },
  { slug: 'stash-guide', href: '/guides/stash-guide/', group: '客户端与订阅教程', title: 'Stash机场订阅使用指南：iOS与macOS统一体验', desc: '适合苹果生态用户的 Clash 规则兼容客户端入门与进阶覆写思路。', keyword: 'Stash使用指南' },
  { slug: 'v2rayn-guide', href: '/guides/v2rayn-guide/', group: '客户端与订阅教程', title: 'v2rayN机场订阅配置教程（Windows与桌面端）', desc: '从解压目录、订阅分组、内核选择到系统代理与路由设置的完整说明。', keyword: 'v2rayN配置教程' },
  { slug: 'v2rayng-guide', href: '/guides/v2rayng-guide/', group: '客户端与订阅教程', title: 'v2rayNG机场订阅配置教程（Android安卓端）', desc: '说明 APK 架构选择、订阅更新、分应用代理与后台保活设置。', keyword: 'v2rayNG配置教程' },
  { slug: 'iphone-subscription-faq', href: '/guides/iphone-subscription-faq/', group: '客户端与订阅教程', title: 'iPhone机场订阅导入常见问题与解决步骤', desc: '排查 Apple ID 区域、VPN 权限弹窗、网络切换与证书/时间误差问题。', keyword: 'iPhone机场订阅' },
  { slug: 'windows-client-guide', href: '/guides/windows-client-guide/', group: '客户端与订阅教程', title: 'Windows机场客户端选择和配置指南', desc: '对比 Clash Verge Rev、v2rayN、Hiddify 的适用场景与代理冲突排查。', keyword: 'Windows机场客户端' },
  { slug: 'macos-client-guide', href: '/guides/macos-client-guide/', group: '客户端与订阅教程', title: 'macOS机场客户端安装与订阅教程（M芯片与Intel）', desc: '区分 aarch64 与 x64 安装包、系统权限授权与终端代理配置要点。', keyword: 'macOS机场客户端' },
  { slug: 'subscription-link-expired', href: '/guides/subscription-link-expired/', group: '客户端与订阅教程', title: '机场订阅链接失效的原因及完整排查方法', desc: '定位地址变更、套餐到期、流量耗尽、网络拦截与客户端缓存问题。', keyword: '机场订阅链接失效' },

  // E组：使用与故障排查（10篇）
  { slug: 'connection-failed-guide', href: '/guides/connection-failed-guide/', group: '使用与故障排查', title: '机场连接失败的常见原因与系统化排查流程', desc: '按设备时间、本地网络、订阅状态、代理模式到节点替换逐步定位故障。', keyword: '机场连接失败排查' },
  { slug: 'high-latency-guide', href: '/guides/high-latency-guide/', group: '使用与故障排查', title: '机场节点延迟高应该如何判断与优化', desc: '区分测速延迟与实际网页体验，排查本地Wi-Fi、跨网路由与晚高峰拥堵。', keyword: '机场节点延迟高' },
  { slug: 'timeout-vs-expired', href: '/guides/timeout-vs-expired/', group: '使用与故障排查', title: '机场连接超时与订阅失效的区别及处理办法', desc: '通过提示信息、更新时间与官网后台状态快速判断属于哪一类故障。', keyword: '机场连接超时' },
  { slug: 'abnormal-traffic-usage', href: '/guides/abnormal-traffic-usage/', group: '使用与故障排查', title: '机场流量消耗异常如何排查与控制', desc: '核查高倍率节点、系统自动更新、云盘同步、后台视频与订阅泄露风险。', keyword: '机场流量消耗异常' },
  { slug: 'cannot-update-subscription', href: '/guides/cannot-update-subscription/', group: '使用与故障排查', title: '机场客户端无法更新订阅怎么办', desc: '解决 DNS 污染、代理回环、User-Agent 限制、TLS 异常与备用地址切换。', keyword: '客户端无法更新订阅' },
  { slug: 'node-ok-no-internet', href: '/guides/node-ok-no-internet/', group: '使用与故障排查', title: '机场节点显示正常但无法上网怎么办', desc: '重点排查系统代理开关、浏览器插件冲突、TUN权限、DNS泄露与本地防火墙。', keyword: '节点正常无法连接' },
  { slug: 'multi-device-issues', href: '/guides/multi-device-issues/', group: '使用与故障排查', title: '机场多设备使用的常见问题与分流建议', desc: '说明多终端同时在线时的IP限制、规则同步、流量统计与安全管理。', keyword: '机场多设备使用' },
  { slug: 'unstable-connection-guide', href: '/guides/unstable-connection-guide/', group: '使用与故障排查', title: '机场连接不稳定的原因与分层排查方法', desc: '从路由器质量、蜂窝网络切换、节点负载与协议兼容性角度逐层排查。', keyword: '机场连接不稳定' },
  { slug: 'restore-subscription-new-device', href: '/guides/restore-subscription-new-device/', group: '使用与故障排查', title: '机场更换设备后如何安全恢复订阅', desc: '讲解官方后台重新获取订阅、旧设备清理与避免泄露订阅地址的方法。', keyword: '更换设备恢复订阅' },
  { slug: 'account-subscription-security', href: '/guides/account-subscription-security/', group: '使用与故障排查', title: '机场使用过程中如何做好账号和订阅安全管理', desc: '涵盖强密码、重置订阅链接、防范钓鱼入口与公共Wi-Fi安全注意事项。', keyword: '机场账号订阅安全' },
  // F/G组：AI与远程办公 + 进阶客户端与运维（20篇）
  { slug: 'chatgpt-access-guide', href: '/guides/chatgpt-access-guide/', group: 'AI与远程办公专题', title: "ChatGPT访问与节点选择指南：常见风控、验证与稳定使用方案", desc: "梳理ChatGPT网页端、桌面客户端与移动端在代理环境下的地区选择、频繁验证排查、登录报错定位、会话中断处理与规则分流建议，帮助读者建立可复核的日常稳定使用方案。", keyword: "ChatGPT访问与节点选择指南" },
  { slug: 'claude-access-guide', href: '/guides/claude-access-guide/', group: 'AI与远程办公专题', title: "Claude使用与网络环境指南：长文本场景下的节点稳定性要求", desc: "结合Claude在账号风控、长上下文对话、Artifact预览、文件上传与Projects协作中的真实需求，讲解固定地区策略、断流排查、网络一致性习惯与月付评估流程。", keyword: "Claude使用与网络环境指南" },
  { slug: 'gemini-access-guide', href: '/guides/gemini-access-guide/', group: 'AI与远程办公专题', title: "Gemini访问与地区支持说明：账号设置与常见报错排查", desc: "拆解Google Gemini在账号地区归属、付款资料、网络出口位置、浏览器语言与规则分流之间的联动关系，系统排查不支持地区提示、功能入口缺失与多端同步异常。", keyword: "Gemini访问与地区支持说明" },
  { slug: 'perplexity-research-guide', href: '/guides/perplexity-research-guide/', group: 'AI与远程办公专题', title: "Perplexity科研与资料检索场景：代理规则与分流建议", desc: "围绕学术文献检索、多标签并发查阅、引文来源核验、长文报告生成与文件分析场景，讲解Perplexity的代理规则设计、DNS稳定性优化与低成本月付验证流程。", keyword: "Perplexity科研与资料检索场景" },
  { slug: 'cursor-copilot-proxy-guide', href: '/guides/cursor-copilot-proxy-guide/', group: 'AI与远程办公专题', title: "Cursor与GitHub Copilot代理配置指南：IDE与终端分流教程", desc: "详解Cursor、VS Code及GitHub Copilot在代理环境下的编辑器插件、语言服务器、内置终端环境变量、Git操作与TUN模式协同配置，避免浏览器正常但IDE连不上的常见问题。", keyword: "Cursor与GitHub Copilot代理配置指南" },
  { slug: 'claude-code-cli-proxy-guide', href: '/guides/claude-code-cli-proxy-guide/', group: 'AI与远程办公专题', title: "Claude Code与命令行AI工具代理设置完整教程", desc: "系统对比TUN模式与HTTP/HTTPS环境变量两种命令行代理方案，覆盖Windows PowerShell、macOS zsh与Linux bash下的Claude Code及CLI AI工具超时排查、证书错误定位与本地回环绕过。", keyword: "Claude Code与命令行AI工具代理设置完整教程" },
  { slug: 'midjourney-video-ai-traffic-guide', href: '/guides/midjourney-video-ai-traffic-guide/', group: 'AI与远程办公专题', title: "Midjourney与视频类AI工具流量规划指南", desc: "拆解AI图片生成、批量抽卡预览、高清放大、图生视频、素材上传与成品下载对机场套餐流量的真实消耗规律，结合节点倍率计算有效成本并给出实用的省流量与分流建议。", keyword: "Midjourney与视频类AI工具流量规划指南" },
  { slug: 'ai-tools-airport-selection', href: '/guides/ai-tools-airport-selection/', group: 'AI与远程办公专题', title: "重度AI工具用户如何选择机场：IP质量、流量与稳定性权衡", desc: "面向每天高频串联ChatGPT、Claude、Gemini、Perplexity、Cursor与命令行AI的重度用户，建立涵盖节点地区、出口稳定性、流量倍率、条款透明度、月付试错与主备分离的综合选购框架。", keyword: "重度AI工具用户如何选择机场" },
  { slug: 'remote-work-proxy-guide', href: '/guides/remote-work-proxy-guide/', group: 'AI与远程办公专题', title: "跨境办公与远程协作机场选购与分流规则指南", desc: "围绕跨国在线文档、海外视频会议、企业邮件客户端、即时协作工具与国内外混合办公场景，讲解清晰的分流规则设计、上行稳定性保障、多设备安全边界与机场主备选购建议。", keyword: "跨境办公与远程协作机场选购与分流规则指南" },
  { slug: 'multi-ai-account-security', href: '/guides/multi-ai-account-security/', group: 'AI与远程办公专题', title: "多AI账号同时使用的网络隔离与防风控注意事项", desc: "面向同时管理个人、工作及多款AI工具账号的用户，讲解浏览器Profile隔离、出口地区一致性、并发切换避坑、凭证安全与订阅防泄露等低成本实用防风控习惯。", keyword: "多AI账号同时使用的网络隔离与防风控注意事项" },
  { slug: 'sing-box-guide', href: '/guides/sing-box-guide/', group: '进阶客户端与运维', title: "sing-box机场订阅配置入门：SRS规则集与跨平台部署说明", desc: "深入解析 sing-box 官方客户端 SFA、SFI、SFM 的平台定位、JSON 配置结构、SRS 二进制规则集机制、低内存运行优化、机场订阅导入与常见报错排查全流程。", keyword: "sing-box机场订阅配置入门" },
  { slug: 'hiddify-guide', href: '/guides/hiddify-guide/', group: '进阶客户端与运维', title: "Hiddify全平台机场客户端使用指南：订阅导入与协议兼容", desc: "全面介绍 Hiddify 开源客户端在 Windows、macOS、Linux、Android 与 iOS 上的官方下载安装、机场订阅导入、核心参数配置、统一界面体验与常见故障排查。", keyword: "Hiddify全平台机场客户端使用指南" },
  { slug: 'clash-meta-android-guide', href: '/guides/clash-meta-android-guide/', group: '进阶客户端与运维', title: "Clash Meta for Android配置指南：分应用代理与规则模式", desc: "详解 Clash Meta for Android（基于 Mihomo 内核）的官方 APK 架构选择、机场订阅导入与自动更新、规则模式与策略组切换、分应用代理、电池保活与常见故障排查。", keyword: "Clash Meta for Android配置指南" },
  { slug: 'openclash-router-guide', href: '/guides/openclash-router-guide/', group: '进阶客户端与运维', title: "OpenClash软路由部署与机场订阅分流注意事项", desc: "系统讲解 OpenClash 在 OpenWrt 软路由环境下的部署前置条件、Fake-IP 与 Redir-Host 模式选择、家庭局域网透明代理、DNS 防泄漏、订阅更新与配置备份回滚策略。", keyword: "OpenClash软路由部署与机场订阅分流注意事项" },
  { slug: 'linux-proxy-guide', href: '/guides/linux-proxy-guide/', group: '进阶客户端与运维', title: "Linux桌面与服务器环境机场客户端配置入门指南", desc: "全面覆盖 Linux 桌面端（GUI）与无图形界面服务器（CLI）环境下的机场客户端选择、环境变量代理管理、systemd 后台托管、Docker 与包管理器代理以及安全注意事项。", keyword: "Linux桌面与服务器环境机场客户端配置入门指南" },
  { slug: 'clash-mi-guide', href: '/guides/clash-mi-guide/', group: '进阶客户端与运维', title: "Clash Mi极简跨平台客户端使用与订阅导入指南", desc: "面向追求极简操作体验的多设备用户，介绍 Clash Mi（基于 Mihomo 内核）的官方获取方式、跨平台界面逻辑、机场订阅导入、节点切换、分流模式与日常维护排错步骤。", keyword: "Clash Mi极简跨平台客户端使用与订阅导入指南" },
  { slug: 'nekobox-surfboard-guide', href: '/guides/nekobox-surfboard-guide/', group: '进阶客户端与运维', title: "NekoBox与Surfboard安卓进阶客户端对比与选购建议", desc: "从内核生态、订阅与配置格式、分流规则灵活性、资源占用、项目维护状态与适用人群等维度，客观对比安卓端 NekoBox 与 Surfboard，并提供实用选购与切换建议。", keyword: "NekoBox与Surfboard安卓进阶客户端对比与选购建议" },
  { slug: 'airport-annual-cost-audit', href: '/guides/airport-annual-cost-audit/', group: '进阶客户端与运维', title: "如何做个人年度机场支出盘点：从账单核对到套餐精简", desc: "提供一套可落地的个人年度机场支出盘点框架，涵盖历史账单汇总、区分直接月付价与年付折算价、识别闲置与重复订阅、计算有效单GB成本，以及合理精简套餐控制年度预算的方法。", keyword: "如何做个人年度机场支出盘点" },
  { slug: 'airport-migration-checklist', href: '/guides/airport-migration-checklist/', group: '进阶客户端与运维', title: "更换机场服务商完整迁移清单：备份、并行测试与旧账号清理", desc: "提供一套零中断更换机场服务商的五阶段迁移清单，涵盖旧配置与自定义规则备份、新服务商小额月付核验、新旧并行对照测试、多端客户端平滑切换，以及取消自动续费与旧订阅安全清理。", keyword: "更换机场服务商完整迁移清单" },
  { slug: '2027-airport-market-outlook', href: '/guides/2027-airport-market-outlook/', group: '进阶客户端与运维', title: "2027年机场服务选购趋势观察：透明度、折算口径与理性消费", desc: "结合 2026 至 2027 年机场信息生态与开源客户端演变，客观剖析价格折算口径规范、商业披露透明度、AI 与多设备真实需求、开源客户端多元化，以及面向 2027 年的理性选购原则。", keyword: "2027年机场服务选购趋势观察" },
];
