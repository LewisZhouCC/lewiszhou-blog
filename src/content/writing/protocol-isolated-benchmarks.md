---
title: "综合 AI 榜单为何误导选型：40 个协议隔离基准实测"
description: "单一综合均分会掩盖框架与模型的交叉反转、50–150 倍的帕累托成本塌缩，以及商业视频垂类分化。基于 2026 实测数据，拆解工程选型的真实边界。"
lang: zh-CN
urlSlug: protocol-isolated-benchmarks
translationKey: protocol-isolated-benchmarks
publishedAt: 2026-12-26
category: systems
draft: false
---

每隔几周，就会有新模型在某个综合 AI 排行榜拿下第一；但几乎同样频繁地，工程团队把“榜一模型”切进真实产线后，却发现它要么在自家编码 Agent 框架里水土不服，要么让单次任务账单涨了三五倍，要么在商业视频交付上反而不如排在后面、单价便宜得多的模型。

这不是评测机构的偶发失误，而是“综合榜单”本身的结构问题。本文所指的综合榜单，是把不同评测协议、不同 Agent 框架、甚至不同业务域的结果强行加权平均成单一总分的榜单——它不同于在严格固定底座与同一套题集上运行的固定协议多任务基准。一旦把模型权重、外层脚手架（Harness）和场景分布混成一个均分，同时抹掉单位成本，工程选型真正要拍板的变量就全被藏起来了。

为了不再对着不可比的截图做选型，我整理并维护了 [BenchAtlas](https://bench.lewiszhou.dev/zh/)，把 8 个工程任务域的 40 个公开评测按协议与评测对象严格隔离（区分 `model`、`framework`、`compound` 组合栈与 `mixed` 范围）。回看 2026 年 12 月的实测数据，有三个现象最直接地说明了综合均分为什么会误导团队。

*数据说明：正文引用的精确数字均基于 2026 年 12 月 26 日核验的快照（各榜单具体快照日期已标注）；文中嵌入的实时 SVG 卡片（标签为英文原版）由边缘接口动态输出保留一位小数或取整的 Top 3 排名，会随榜单更新自动刷新。*

## 一、框架与模型同等重要，而且跨模型会出现彻底反转

很多研发团队习惯把终端编码 Agent 当作模型 API 的一层薄壳：先按榜单选出最强模型，再塞进团队常用的 CLI 工具里。但 [Artificial Analysis](https://artificialanalysis.ai/agents/coding-agents) 的控制变量实测（2026-12-24 快照）说明，这个假设在工程上并不成立。

在两张严格隔离框架的榜单中，评测方让 15 款 CLI 编码框架在同一套固定协议题集（AA Coding Agent Index v2.1，包含 FrontierCode-AA 2.0、SWE-Atlas-QnA-AA 与 Terminal-Bench 4.1，共 322 题 × 3 轮）上同台竞技，唯一的变量是底座模型分别锁死在 OpenAI 的 GPT-6 Luna (Max) 和开源权重的 GLM-5.3-Flash (Max)（个别框架在两批测试间有小版本补丁差异，但单张榜单内的底座模型与评测协议严格一致）。

| 编码框架 | GPT-6 Luna（排名 / 综合指数 / 单题花费） | GLM-5.3-Flash（排名 / 综合指数 / 单题花费） | 排名变化 |
| --- | --- | --- | --- |
| Codex | #1 · 25.89% · $0.19 | #15 · 27.78% · $0.59 | 跌 14 位（#1 → #15） |
| Claude Code | #6 · 22.22% · $0.18 | #1 · 38.95% · $0.58 | 升 5 位（#6 → #1） |
| OpenCode | #5 · 22.87% · $0.16 | #2 · 38.53% · $0.60 | 升 3 位 |
| `mini-swe-agent` | #2 · 25.05% · $0.16 | #3 · 37.89% · $0.65 | 降 1 位 |
| Pi | #9 · 21.21% · $0.11 | #14 · 29.84% · $0.41 | 降 5 位 |
| ZCode | #12 · 21.10% · $0.98 | #7 · 36.82% · $0.55 | 升 5 位 |
| Qwen Code | #15 · 17.15% · $0.17 | #12 · 34.75% · $0.54 | 升 3 位 |

这组对照直接暴露了两个事实：

1. **同一套模型权重，换框架就能拉开代差级差距。** 在锁死 GPT-6 Luna 时，第一名 Codex（25.89%）比第十五名 Qwen Code（17.15%）高出 **8.74 个百分点**（相对提升 51.0%）；单题花费更是拉开 **8.9 倍**（Pi 仅 $0.11，ZCode 高达 $0.98，平均耗时也从 18.9 分钟拉到 75.7 分钟）。在锁死 GLM-5.3-Flash 时，框架间的分差进一步扩大到 **11.17 个百分点**（38.95% 对 27.78%），单题花费跨度达 **2.4 倍**（第 8 名 Mistral Vibe $0.38 对第 9 名 Devin CLI $0.91）。
2. **框架排名不能直接跨模型迁移。** Codex 在 GPT-6 Luna 上稳居第一，换到 GLM-5.3-Flash 却直接跌到 15 款框架中的最后一名（#15）；Claude Code 则恰好相反，从 GPT-6 Luna 上的第 6 名（22.22%）跃升为 GLM-5.3-Flash 第一名（38.95%）。两张榜单中，只有 `mini-swe-agent` 始终稳居前三（#2 与 #3）。

以下两张实时 Top 3 卡片直观呈现了固定模型切换后前三名的变化：

<a href="https://bench.lewiszhou.dev/zh/benchmarks/aa-coding-harness-gpt-6-luna/"><img src="https://bench.lewiszhou.dev/badge/benchmark/aa-coding-harness-gpt-6-luna/top3.svg?theme=light" alt="BenchAtlas 实时榜单：固定 GPT-6 Luna 底座下 AA 编码框架 Top 3" width="420" height="154" loading="lazy" decoding="async" /></a>

<a href="https://bench.lewiszhou.dev/zh/benchmarks/aa-coding-harness-glm-5-3-flash/"><img src="https://bench.lewiszhou.dev/badge/benchmark/aa-coding-harness-glm-5-3-flash/top3.svg?theme=light" alt="BenchAtlas 实时榜单：固定 GLM-5.3-Flash 底座下 AA 编码框架 Top 3" width="420" height="154" loading="lazy" decoding="async" /></a>

在真实工程里，提示词结构、工具调用纠错、上下文压缩与终端循环机制都高度耦合于特定模型家族。如果榜单在汇报模型分数时不锁死框架，或者团队拿着某套模型下的框架排名去配另一家模型，测到的其实是不可拆分的交叉项（完整的跨榜单对照可看 [Claude Code 与 Codex 逐项对比](https://bench.lewiszhou.dev/zh/compare/claude-code-vs-codex/)）。

## 二、真实的成本塌缩曲线：为什么盲选第一名常常是劣势解

静态榜单的第二个盲区，是看不到“达到同等能力门槛的价格在以什么斜率塌缩”。要如实画出成本曲线，先得做日期清洗：很多聚合站把历史条目回填到同一天导入，画出来的“断崖下跌”其实是数据噪音。在 BenchAtlas 的 40 个榜单中，[趋势雷达](https://bench.lewiszhou.dev/zh/trends/) 主动排除了 25 个不符合时序条件的榜单（13 个单快照、10 个稀疏覆盖、2 个时间跨度过窄，批量集中日期异常为 0），只保留 15 个具备干净多月时间线的基准。

按**模型发布日期**（而非统一重测的评测日期）排列这批干净时间线，2026 年达到固定能力门槛的成本在几个月内下降了一到两个数量级：

| 基准与计价单位 | 能力门槛 | 首个达标有价方案 → 后续最低价达标方案（按发布日） | 成本降幅 |
| --- | --- | --- | --- |
| Terminal-Bench 4.1（`$/次`，2026-12-26） | ≥ 50% | 2026-07-24 Claude Code + Opus 5（53.33%，$18.44）→ 2026-12-14 Claude Code + DeepSeek V4.1 Flash 1214（56.97%，$0.21） | 降 87.8 倍（约 4.7 个月） |
| ARC-AGI-2（`$/1M`，2026-12-04） | ≥ 60% | 2026-02-04 Claude Opus 4.6（69.17%，$10.00）→ 2026-10-17 DeepSeek V4.1 Flash 1017（78.06%，$0.065） | 降 153.8 倍（约 8.4 个月） |
| SWE-bench Verified（`$/1M`，2026-12-26） | ≥ 80% | 2026-04-16 Claude Opus 4.7（82.0%，$10.00）→ 2026-07-31 DeepSeek-V4-Flash（88.8%，$0.1125） | 降 88.9 倍（约 3.5 个月） |

这里必须区分计价单位。[ARC-AGI-2](https://arcprize.org/leaderboard)（≥ 60% 降 153.8 倍、≥ 70% 降 69.2 倍）与 SWE-bench Verified（≥ 80% 降 88.9 倍、≥ 95% 降 49.7 倍；该榜已于 2026 年 8 月在 97.0% 附近趋于饱和）使用的是百万 Token 综合挂牌价，无法反映推理 Token 膨胀与 Agent 多次重试的真实开销。而 [Terminal-Bench 4.1](https://www.tbench.ai/?version=4.1) 记录的是**真实端到端单次任务花费**：SOTA 从 2 月的 2.73%（$11.06/次）一路拉升到 11 月的 71.21%（$6.02/次），跨过 50% 门槛的真实花费不到五个月就跌了 **87.8 倍**（$18.44 降到 $0.21，通过率还高出 3.64 个百分点），跨过 60% 门槛也在两个半月内跌了 **9.3 倍**（$9.90 降到 $1.06）。

一旦把“通过率”和“真实账单”放到同一张坐标系里，通过 [预算选型器](https://bench.lewiszhou.dev/zh/finder/) 观察帕累托前沿，就会发现只看总榜排名的代价极高：

- **Terminal-Bench 4.1**（60 个有价组合栈，仅 8 个位于帕累托前沿，2026-12-26）：第一名 GitHub Copilot + Copilot Fusion 通过率为 71.21% ± 2.9%、单次 $6.02；第二名 Claude Code + Claude Opus 5.6 通过率 70.30% ± 2.3%、单次却要 $11.27——在 330 次采样误差内基本打平，成本却高出 1.87 倍，属于**被严格支配的劣势解**。沿着前沿往下看，第三名 Claude Code + Claude Sonnet 5.6（69.39%，$5.06）比 Opus 5.6 便宜 2.23 倍；第十名 Codex + GPT-6.2 Sol（61.52%，$1.06）比榜一便宜 5.7 倍；第十七名 Claude Code + DeepSeek V4.1 Flash 1214（56.97%，$0.21）以 **28.7 倍更低的单次花费拿到了榜一 80.0% 的任务通过率**。
- **AA Coding Agent Index v2.1**（44 个有价组合栈，7 个位于前沿，2026-12-24）：第一名 Perplexity CLI + Carbon + Opus 5.5 Critic（60.22%，$10.92/题）仅领先第二名 GitHub Copilot + Copilot Fusion（60.14%，$4.13/题）0.08 个百分点，花费却贵了 **2.64 倍**；即使锁死在同一个 Claude Code 框架内，Sonnet 5.6（57.29%，$3.93/题）也比 Opus 5.6（59.80%，$10.92/题）省下 2.78 倍费用。

<a href="https://bench.lewiszhou.dev/zh/benchmarks/terminal-bench-4-1/"><img src="https://bench.lewiszhou.dev/badge/benchmark/terminal-bench-4-1/top3.svg?theme=light" alt="BenchAtlas 实时榜单：Terminal-Bench 4.1 端到端组合栈 Top 3" width="420" height="154" loading="lazy" decoding="async" /></a>

## 三、商业视频交付与通用盲测榜单的明显分化

视频生成领域暴露了综合榜单的第三个盲区：**商业垂类之间的排名反转**。国际通用盲测（如 LMArena Video 与 AA Video Arena v2.1）主要衡量开放提示词的画面美感，既不拆分商业场景，也不附带每秒成片价格；并且其公开快照（2026-11-29）比国内高频更新的商业评测（2026-12-23）滞后了 24 天，年底一批主力新版本尚未收敛。

更有说服力的证据来自**同一快照日**（2026-12-23）的商业垂类对照：[OiiOii 视频竞技场](https://www.oiioii.ai/arena) 按电商、短剧、品牌广告拆分独立子榜并标注人民币每秒挂牌价（总榜单模型最高 740 票，各子榜最高 234 / 204 / 115 票），同时参照 LibTV 创作者盲测（累计 6,129 票）：

| 模型（挂牌单价） | OiiOii 电商子榜 | OiiOii 短剧子榜 | LibTV 创作者盲测 |
| --- | --- | --- | --- |
| HappyWan（¥0.60/s） | #1 · 1294.21 (±54) | #3 · 1169.09 (±51) | #3* · 1084.1 (±25) |
| Seedance 2.6（¥1.64/s） | #2 · 1206.70 (±53) | #1 · 1283.37 (±61) | #2 · 1095.9 (±23) |
| Seedance 2.5（¥1.51/s） | #4 · 1160.13 (±52) | #2 · 1243.51 (±57) | #4 · 1079.5 (±25) |
| Kling 4.5 Preview（¥1.00/s） | #7 · 1038.31 (±79) | 未上榜 | #1 · 1111.4 (±36) |

*\*注：LibTV 评测条目为 HappyWan Prime 而非基础版 HappyWan；Kling 4.5 Preview 在电商子榜目前样本量为 83 票（误差 ±79），置信区间较宽。*

把 [OiiOii 商业视频总榜](https://bench.lewiszhou.dev/zh/benchmarks/oiioii-video-arena/) 拆开来看，两个业务信号非常清晰：

- **电商与短剧出现统计显著的反转。** OiiOii 总榜第一是 Seedance 2.6（1211.68 Elo，¥1.64/s），HappyWan 排第二（1189.61，¥0.60/s）。但切到**电商子榜**后格局完全倒转：HappyWan 升至第一（1294.21，胜率 82.9%），以 **2.73 倍更低的每秒单价领先 Seedance 2.6（1206.70，74.6%）多达 +87.51 Elo**，直接把 Seedance 2.6 挤出了电商帕累托前沿。可一换到**短剧子榜**，Seedance 2.6（1283.37 ± 61）又反超 HappyWan（1169.09 ± 51）**+114.28 Elo**——置信区间完全不重叠，连 Seedance 2.5（1243.51）也稳压一头排在第二。
- **创作者审美偏好不等于商品转化交付。** 在 LibTV 上，Kling 4.5 Preview（1111.4 ± 36）与 Seedance 2.6（1095.9 ± 23）处在同一梯队（置信区间有重叠；OiiOii 品牌广告子榜前两名 1214.59 ± 69 与 1186.64 ± 74 同样存在区间重叠）。如果只看总榜拍板，电商团队会多花 2.73 倍预算买一个在商品演示里落后的模型，而短剧团队若盲目按单价省钱，则会承受超过 100 Elo 的叙事连贯性损失。

<a href="https://bench.lewiszhou.dev/zh/benchmarks/oiioii-video-ecommerce/"><img src="https://bench.lewiszhou.dev/badge/benchmark/oiioii-video-ecommerce/top3.svg?theme=light" alt="BenchAtlas 实时榜单：OiiOii 商业视频电商子榜 Top 3" width="420" height="154" loading="lazy" decoding="async" /></a>

## 四、把评测当成可版本化的参考，而不是一次性的截图

当框架排名会随模型翻转、编码达标成本在五个月内跌掉 87.8 倍时，把某天的排行榜截图贴进技术方案或汇报材料里，往往过不了一个季度就会变成过时结论。

在我自己的工程实践里，逐渐换成了三种更轻的做法：

1. **在编码 Agent 里直接查询隔离后的结构化基准。** 写方案或选型时不再翻二手测评帖，直接给 Agent 挂一个免密钥的 MCP 评测源。例如在 Claude Code 中接入 BenchAtlas 只需一行命令：

```bash
claude mcp add --transport http benchatlas https://bench.lewiszhou.dev/mcp
```

2. **用被动订阅替代刷信息流。** 通过 [BenchAtlas 变动订阅](https://bench.lewiszhou.dev/zh/alerts/) 只盯住业务真正依赖的那几个榜单（RSS / JSON Feed），只有当关键排名变化时才介入重估，避免被每一次模型发布打断节奏。
3. **在内部 ADR 与文档里嵌入实时卡片。** 本文嵌入的四张 Top 3 卡片全部来自边缘实时渲染的 SVG 接口（用法见 [BenchAtlas API 文档](https://bench.lewiszhou.dev/zh/api-docs/)），几个月后再回看这篇文章时，正文保留的是当年决策依据的快照，卡片呈现的则是当下的最新前沿。

## 边界与三条可复用的选型原则

公开基准的能力边界同样需要提前说清：

- **公开榜只做初筛，不替代验收。** 协议隔离的公开基准能帮你把候选集缩到 2–3 个，但最终上线前，仍需要用自己业务里的 30–50 个真实样本跑一遍私有回归。
- **挂牌价不等于真实账单。** Prompt Cache 命中率、工具重试策略、限流降级和延迟 SLA 都会让生产环境的实际单价明显偏离 `$/1M` 挂牌价或基准的 `$/次` 均值。
- **快照时差与样本噪音必须读出来。** 不同评测方的更新节奏不一（如国际视频榜 2026-11-29 与国内商业榜 2026-12-23 相差 24 天），样本量偏小的子榜条目（如 Kling 4.5 Preview 电商仅 83 票）只能当方向参考，不能当作定论。

在这些前提下，40 个隔离基准给工程团队留下三条相对稳定的经验：

1. **绝不跨框架对比模型，也不要把某款框架在 A 模型上的排名直接外推到 B 模型。**
2. **沿着真实交付单位（`$/次`、`$/题`、`¥/秒`）的帕累托前沿做预算决策，而不是盲从总榜第一。**
3. **按具体商业垂类隔离评测，用可自动刷新的版本化引用替代静态截图。**

最后留一个我自己在持续观察的问题：随着多模型路由栈（例如 Copilot Fusion、Carbon + Opus 5.5 Critic）和激进的上下文缓存逐渐成为编码 Agent 的默认配置，公开基准该如何定义“每合并一个有效改动（PR）的真实墙钟成本”，又不用强迫厂商暴露内部路由细节？
