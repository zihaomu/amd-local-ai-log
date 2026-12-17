# AMD Local AI Log

[**速度看板**](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&view=dashboard)　·　[**Dashboard**](https://zihaomu.github.io/amd-local-ai-log/?lang=en&view=dashboard)　·　[中文年表](https://zihaomu.github.io/amd-local-ai-log/?lang=zh)　·　[English timeline](https://zihaomu.github.io/amd-local-ai-log/?lang=en)　·　[补充记录或纠错 / Report an issue](https://github.com/zihaomu/amd-local-ai-log/issues/new)

想在自己的 AMD 设备上跑一个模型，哪些引擎达到过目标速度？打开速度看板，选模型和硬件，输入最低 tok/s。也可以回到交互年表，查看模型发布、软件适配和公开实测的演变。

Pick a model, AMD device and minimum speed to find engine repositories and original reports. The timeline tracks releases and software support. See the [English guide](#english-guide) and [community index](COMMUNITY.en.md).

[![模型速度看板，左侧选择模型，右侧按速度查找引擎仓库和实测原文](速度看板.png)](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&view=dashboard)

<details>
<summary>展开交互年表预览 / Preview the timeline</summary>

[![AMD 本地推理编年史界面预览](年表预览.png)](https://zihaomu.github.io/amd-local-ai-log/)

</details>

## 从哪里开始

- **按目标速度找仓库**　试试 [Max+ 395 上 Qwen4-35B-A3B 解码至少 100 tok/s 的项目](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&view=dashboard&model=Qwen4-35B-A3B&hw=h&min=100&repo=1)。看板按具体模型名列出实测，手机上点「选择模型」打开目录。可以继续搜索引擎、量化或配置，点模型名旁的链接图标分享筛选结果。
- **核对速度**　「引擎汇总」显示每个引擎在各硬件上符合条件的最高读数。展开查看各次测试，或切换到「全部读数」。解码与可能包含首字等待的单路输出分开筛选。量化、上下文、任务和功耗都会影响结果。
- **打开项目或原文**　「仓库」打开项目主页，具体版本、分支和测试条件请看「原文」。仅有官网或仓库待核的记录仍保留原文，勾选「仅看有仓库」可将其隐藏。

- **切换语言**　点击右上角的 English 或中文，保留当前日期、硬件、选中的读数和搜索词。浏览器会记住手动选择，带有 `?lang=zh` 或 `?lang=en` 的链接优先使用指定语言。
- **点模型看实测**　点击年表上方的模型，直接查看该模型的历次实测。点读数展开配置，点右侧的来源或 ↗ 直接打开报告。点击窗口标题可换模型。试试 [Qwen4](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&model=q4)、[Flash-Next](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&model=flash) 或 [DeepSeek-R1](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&model=r1)。
- **看一遍演变过程**　年表从 2025 年 1 月 20 日的 DeepSeek-R1 开始。点击「导览」回顾八个节点，或用左右方向键逐项浏览。要直接看全卷，点「最新」。
- **查一款硬件**　选择硬件并拖动月份。桌面端同一硬件在同月有三组以上实测时，点击蓝色组数展开。达到八组时可在弹窗内按模型、引擎或来源筛选。「引擎与工具」按首条收录记录逐行出现，新版本沿时间轴加入。点选软件或实测查看截至当天的版本，拖动月份查看截至月底的版本。回退时，晚于当前时间的行和版本会隐藏。手机端按日期倒序浏览。
- **核对一组数据**　在「实测档案」搜索 `Halogen 395`、`Qwen4 395` 或 `Crucible GLM`，点击结果查看解码方式、测试条件及原文。
- **按原始来源查**　在「实测档案」选择 [X](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&source=x)、[Reddit](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&source=reddit)、[论坛](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&source=forum)、[GitHub PR 正文](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&source=github-pr)或[具体评论](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&source=github-comment)。筛选后还可以输入模型、作者、仓库或域名。参见[来源分布和检索范围](COMMUNITY.md#按原始来源查找)。
- **找社区项目**　点击绿色版本节点查看适配记录和来源。打开 2026 年 12 月 15 日的 R9700 六引擎横测，点读数旁的名称可查看 [Radiance](https://codeberg.org/StillDeadcode/radiance)、[Paiton](https://github.com/Eliovp-BV/paiton-vllm-plugin)、[Saber](https://github.com/GGZ14/saber-engine)、[RAD](https://github.com/metaspartan/rad)、[TensorFold](https://github.com/ashhart/TensorFold) 和 [Strata](https://github.com/Niko1221/Strata) 的项目记录。点击「查看六引擎吞吐、预填与延迟」可查看 [R9700 的五项指标和加载配置](COMMUNITY.md#radeon-ai-pro-r9700-六引擎横测)。
- **查 Strix Halo**　在「395 / Strix Halo」下，年表把明确标注 395 的测量和只写平台的测量分行显示。[社区索引](COMMUNITY.md)另列 Halogen、Gufo、Crucible、Talus 等项目，以及测试仓库和论坛。

## 怎样读数据

**追溯原文**　电脑上把鼠标移到节点上，或用 Tab 键聚焦节点，再选 ↗ 打开原文。手机上每条记录右侧都有 ↗。同月合并的节点可先点组数，再选具体报告。多条读数来自同一份报告时会共用来源。六引擎横测中，点引擎名看项目，点 ↗ 看测试者发布的原图。

截至 2026 年 12 月 17 日，共收录 **16 个模型发布节点、68 条软件记录、541 组实测、1,956 条读数**。同一份报告可以涉及多个模型或设备，一组实测可包含多个长度、配置和重复轮次。数字反映收录量，空白处表示暂未收录。

| 测试平台 | 实测组数 | 读数 |
|---|---:|---:|
| Ryzen AI Max+ 395 单机核显 | 281 | 1,024 |
| 只注明 Strix Halo 或核显的单设备 | 81 | 232 |
| RX 7900 XTX 单卡 | 19 | 70 |
| RX 9070 XT 单卡 | 19 | 64 |
| Radeon AI PRO R9700 单卡 | 91 | 374 |
| 多卡、核显协作或多机 | 50 | 192 |

**按测试者或仓库找原始记录**　[bluepaun 的长上下文 CSV](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=bluepaun)有 214 条有效读数。[GEEKOM A9 Mega](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=GEEKOM)分列一至三台 395 的测试。[libstrix](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=libstrix)包括固定深度解码和单路服务测试。[DeepRiver](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=DeepRiver)分别列出首次请求和预热后结果。输入 `ggml-org/llama.cpp` 可以只查[上游仓库的原帖](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=ggml-org%2Fllama.cpp)。带行号的 GitHub Markdown 链接会进入源码视图。

**从报告查到每一轮测试**　[DeepSeek V4 Flash](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&model=v4) 和 [V4.1 Flash](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&model=v41) 各有模型页。实测档案支持按项目、来源和编号查找。试试 [Project Maya](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=Maya)、[Almond](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=Almond)、[vLLM](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=vLLM)、[SGLang](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=SGLang)、[FreeToken](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=FreeToken)、[FreeToken #980](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=FreeToken%20%23980) 和 [GitHub 评论](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=comment)。查询 `395` 包含以 395 为主机的协作测试，叠加「395 / Strix Halo」筛选可以排除外接显卡与集群。

其中 203 条直接来自 vLLM、SGLang、FreeToken 三个上游仓库的 40 个链接，含 21 条出自评论的读数。比如 [vLLM 双 R9700 测试](https://github.com/vllm-project/vllm/issues/28649#issuecomment-4488080754)、[SGLang 的 395 多模型测试](https://github.com/sgl-project/sglang/pull/31137)和 [FreeToken 四卡单路与并发对照](https://github.com/FlashML-org/FreeToken/pull/969)。按引擎搜索也能找到其他仓库发布的实测。

1,956 条读数中，1,842 条为解码速度，114 条标为「单路输出」，后者按原报告的单路服务吞吐统计，可能包含首 token 等待。Issue、PR 和评论取发帖日期，后续编辑可能补充新数据。PR 测试不表明相应改动已合并或随正式版本发布。本站未逐项复测。

年表中的速度以 tok/s 表示。各项测试使用的模型、量化、上下文和解码方式可能不同，请先核对条件。每个详情面板的横条只在该组内比较。预填、首 token 等待时间和多路合计吞吐在说明或横测表中单列，不计入生成读数。

## 本地查看与更新

下载 [index.html](index.html) 后可直接用浏览器打开。网页内嵌了数据、样式和脚本，打开外部来源时需要联网。GitHub Pages 从 `main` 分支根目录发布。

补充记录时，请提供原始链接、日期、硬件型号、模型和软件版本。测速记录请尽量附上量化方式、输入输出长度、解码设置和统计方法，便于其他人复核。

查找增量线索时，可以用 GitHub CLI 和 Node.js 运行 `node scripts/find-reports.mjs 2026-12-14`，也可以在日期后指定一个或多个仓库，如 `FlashML-org/FreeToken`。脚本按更新时间搜索 Issue、PR 正文和讨论评论，输出待核对的原帖链接。`indexed` 表示该链接已经用于读数，仍可能有更新。候选列表可能含误报，脚本不会修改年表。

更新后可运行 `node scripts/check-sources.mjs`，离线检查来源标注、链接格式及跨引擎对照组的仓库映射，统计各类来源和仓库覆盖量。请另行打开原文，核对链接是否可访问、数据是否一致。

还可运行 `node scripts/verify-readings.mjs`，通过 GitHub CLI 在线比对带行号的固定版本、Issue、PR 和评论。脚本检查所指范围内有无相同数值。请另行核对列名、设备和计时口径。网页、图片等其余来源会单列为未检查。

## English guide

- **Find a repository by speed.** Try [Qwen4-35B-A3B on Max+ 395 at 100 tok/s or more](https://zihaomu.github.io/amd-local-ai-log/?lang=en&view=dashboard&model=Qwen4-35B-A3B&hw=h&min=100&repo=1). Select a model from the catalog or tap **Choose model** on mobile. Filter by engine, quantization or setup. Copy the filtered link beside the model name.
- **Check the numbers.** The dashboard shows the highest matching reading per engine and hardware configuration. Expand a row or select **All readings** for individual results. Output rates can include time to first token and are listed separately from decode speeds. Workload, quantization, context and power settings vary.
- **Follow the links.** **Repo** opens the project. **Source** opens the original test for the exact version, branch and setup. **With repo** hides results with only a product website or an unconfirmed repository.
- **Choose a language.** The switch in the header keeps your date, hardware, selected reading and search. The browser remembers manual choices when storage is available. The links above override that preference.
- **Explore the timeline.** Start the tour or use the arrow keys to step through events. Each engine appears on the date of its first record. Drag the slider for a month-end view or select Latest for the entire timeline. On phones the newest records appear first.
- **Select a model.** Open [Qwen4](https://zihaomu.github.io/amd-local-ai-log/?lang=en&model=q4), [Flash-Next](https://zihaomu.github.io/amd-local-ai-log/?lang=en&model=flash) or any model on the timeline to see its readings across dates. Use the title to switch models. Select a row for test details or the source arrow to open the report in a new tab.
- **Trace a source.** Hover over a point or focus it with Tab, then follow ↗. On phones, use ↗ beside each record. For a grouped month, select the count to see individual reports. Readings from the same report can share a link. In the six-engine comparison, the engine name opens the project and ↗ opens the tester’s original chart.
- **Filter by source** in Benchmarks. Browse [X](https://zihaomu.github.io/amd-local-ai-log/?lang=en&source=x), [Reddit](https://zihaomu.github.io/amd-local-ai-log/?lang=en&source=reddit), [forums](https://zihaomu.github.io/amd-local-ai-log/?lang=en&source=forum), [PR descriptions](https://zihaomu.github.io/amd-local-ai-log/?lang=en&source=github-pr) or [individual comments](https://zihaomu.github.io/amd-local-ai-log/?lang=en&source=github-comment), then narrow by model, author, repository or domain. See [source coverage](COMMUNITY.en.md#find-the-original-report).
- **Find a benchmark.** Search for `Halogen 395`, `Radiance Strix Halo` or `paiton-vllm-plugin` in Benchmarks. Both languages are searchable. The 395 / Strix Halo filter includes results that only identify the platform. Search for `395` to see tests that specify the CPU.
- **Compare engines.** In the December 15 R9700 comparison, select Paiton, Radiance, Saber, RAD, TensorFold or Strata for its repository and records. The full table includes throughput, prefill, latency and file sizes.

The timeline runs from January 2025 through December 17, 2026. It covers 16 releases, 68 software events and 541 benchmark groups with 1,956 readings. Single-device totals are 1,024 for the 395, 232 for Strix Halo without a CPU model, 70 for the 7900 XTX, 64 for the 9070 XT and 374 for the R9700. The remaining 192 cover multiple GPUs, systems with a helper GPU or clusters. A report can contribute several groups. A group can include different configurations, depths or repeated runs.

Filter by the tester or repository to see [bluepaun’s context sweep](https://zihaomu.github.io/amd-local-ai-log/?lang=en&q=bluepaun), [GEEKOM’s A9 Mega comparisons](https://zihaomu.github.io/amd-local-ai-log/?lang=en&q=GEEKOM), [libstrix on vLLM](https://zihaomu.github.io/amd-local-ai-log/?lang=en&q=libstrix), [DeepRiver cold and warm tests](https://zihaomu.github.io/amd-local-ai-log/?lang=en&q=DeepRiver) or [upstream llama.cpp threads](https://zihaomu.github.io/amd-local-ai-log/?lang=en&q=ggml-org%2Fllama.cpp). Monthly lists with eight or more tests have a search box. Links to specific lines of GitHub Markdown open in source view.

Open [DeepSeek V4 Flash](https://zihaomu.github.io/amd-local-ai-log/?lang=en&model=v4) or [V4.1 Flash](https://zihaomu.github.io/amd-local-ai-log/?lang=en&model=v41), or browse [Project Maya](https://zihaomu.github.io/amd-local-ai-log/?lang=en&q=Maya), [Almond](https://zihaomu.github.io/amd-local-ai-log/?lang=en&q=Almond), [vLLM](https://zihaomu.github.io/amd-local-ai-log/?lang=en&q=vLLM), [SGLang](https://zihaomu.github.io/amd-local-ai-log/?lang=en&q=SGLang) and [FreeToken](https://zihaomu.github.io/amd-local-ai-log/?lang=en&q=FreeToken). Search by thread number, such as [FreeToken #980](https://zihaomu.github.io/amd-local-ai-log/?lang=en&q=FreeToken%20%23980), or browse [comments](https://zihaomu.github.io/amd-local-ai-log/?lang=en&q=comment). Search for `395` with the 395 / Strix Halo device filter for single systems without extra cards.

Of the 1,956 readings, 203 come directly from 40 links in the vLLM, SGLang and FreeToken repositories, including 21 readings in comments. Examples include [two R9700s running vLLM](https://github.com/vllm-project/vllm/issues/28649#issuecomment-4488080754), [SGLang on the 395](https://github.com/sgl-project/sglang/pull/31137) and [FreeToken concurrency tests](https://github.com/FlashML-org/FreeToken/pull/969). Searching by engine also finds tests from other repositories.

The 1,842 decode readings and 114 rows marked **Output rate** use different timing conventions. Single-stream output rates may include the wait for the first token. Issues, PRs and comments use the posting date and may be edited later. A PR benchmark does not imply a merge or a release.

Results come from publishers and community testers. We have not independently rerun each test. Check quantization, context, hardware and decoding settings before comparing speeds. Bars scale within one record. Prefill, first-token latency and aggregate throughput are reported separately.

Open [index.html](index.html) directly for offline use. GitHub Pages serves the root of `main`. To contribute, include the source, date, hardware, model and software version. For tests, add input and output lengths, quantization, decoding settings and how you summarized repeated runs.

Run `node scripts/check-sources.mjs` to check attribution, URL formats and repository mappings in cross-engine tests offline. It also reports source and repository coverage. Open the original reports separately to verify availability and values.

With Node.js and the GitHub CLI, run `node scripts/find-reports.mjs 2026-12-14` to find candidate issues, PRs and conversation comments updated since that date. Optionally append repositories such as `FlashML-org/FreeToken`. An `indexed` link already has a reading and may contain later edits. The script only prints leads for review.


For online checks, run `node scripts/verify-readings.mjs` with GitHub CLI. It looks for each numeric value in the linked lines of a pinned file or in the original GitHub issue, PR or comment. Check the column, device and timing method separately. The script reports how many readings use other sources such as articles and images.
