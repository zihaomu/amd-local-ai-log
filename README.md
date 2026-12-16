# AMD Local AI Log

[**中文年表**](https://zihaomu.github.io/amd-local-ai-log/?lang=zh)　·　[**English timeline**](https://zihaomu.github.io/amd-local-ai-log/?lang=en)　·　[补充记录或纠错 / Report an issue](https://github.com/zihaomu/amd-local-ai-log/issues/new)

同一台机器，去年能跑哪些模型？换个推理后端，速度会差多少？这份中英文交互年表把模型发布、软件适配和公开实测放在同一条时间轴上，覆盖 Radeon RX 7900 XTX、RX 9070 XT、Ryzen AI Max+ 395 和 Radeon AI PRO R9700。

Explore model releases, engine updates and public benchmarks on AMD hardware in English or Chinese. Open a record to inspect the setup and source. See the [English guide](#english-guide) and [community index](COMMUNITY.en.md).

[![AMD 本地推理编年史界面预览](年表预览.png)](https://zihaomu.github.io/amd-local-ai-log/)

## 从哪里开始

- **切换语言**　点击右上角的 English 或中文，保留当前日期、硬件、选中的读数和搜索词。浏览器会记住手动选择，带有 `?lang=zh` 或 `?lang=en` 的链接优先使用指定语言。
- **点模型看实测**　点击年表上方的模型，直接查看该模型的历次实测。点读数展开配置，点右侧的来源或 ↗ 直接打开报告。点击窗口标题可换模型。试试 [Qwen4](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&model=q4)、[Flash-Next](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&model=flash) 或 [DeepSeek-R1](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&model=r1)。
- **看一遍演变过程**　年表从 2025 年 1 月 20 日的 DeepSeek-R1 开始。点击「导览」回顾八个节点，或用左右方向键逐项浏览。要直接看全卷，点「最新」。
- **查一款硬件**　选择硬件并拖动月份。桌面端同一硬件在同月有三组以上实测时，点击蓝色组数展开。「引擎与工具」按首条收录记录逐行出现，新版本沿时间轴加入。点选软件或实测查看截至当天的版本，拖动月份查看截至月底的版本。回退时，晚于当前时间的行和版本会隐藏。手机端按日期倒序浏览。
- **核对一组数据**　在「实测档案」搜索 `Halogen 395`、`Qwen4 395` 或 `Crucible GLM`，点击结果查看解码方式、测试条件及原文。
- **找社区项目**　点击绿色版本节点查看适配记录和来源。打开 2026 年 12 月 15 日的 R9700 六引擎横测，点读数旁的名称可查看 [Radiance](https://codeberg.org/StillDeadcode/radiance)、[Paiton](https://github.com/Eliovp-BV/paiton-vllm-plugin)、[Saber](https://github.com/GGZ14/saber-engine)、[RAD](https://github.com/metaspartan/rad)、[TensorFold](https://github.com/ashhart/TensorFold) 和 [Strata](https://github.com/Niko1221/Strata) 的项目记录。点击「查看六引擎吞吐、预填与延迟」可查看 [R9700 的五项指标和加载配置](COMMUNITY.md#radeon-ai-pro-r9700-六引擎横测)。
- **查 Strix Halo**　在「395 / Strix Halo」下，年表把明确标注 395 的测量和只写平台的测量分行显示。[社区索引](COMMUNITY.md)另列 Halogen、Gufo、Crucible、Talus 等项目，以及测试仓库和论坛。

## 怎样读数据

**追溯原文**　电脑上把鼠标移到节点上，或用 Tab 键聚焦节点，再选 ↗ 打开原文。手机上每条记录右侧都有 ↗。同月合并的节点可先点组数，再选具体报告。多条读数来自同一份报告时会共用来源。六引擎横测中，点引擎名看项目，点 ↗ 看测试者发布的原图。

首卷从 2025 年 1 月到 2026 年 12 月 16 日，收录 11 个模型发布节点、44 条软件记录和 63 组实测，共 211 条生成读数。Ryzen AI Max+ 395 有 44 组、155 条读数，另有 3 组、13 条仅注明 Strix Halo 平台或核显的读数。单卡 R9700 有 10 组、31 条读数。数据来自项目发布记录、厂商技术报告和社区测试。本站独立整理，未逐项复测。空白表示缺少收录记录。

年表中的速度以 tok/s 表示。各项测试使用的模型、量化、上下文和解码方式可能不同，请先核对条件。每个详情面板的横条只在该组内比较。预填、首 token 等待时间和多路合计吞吐在说明或横测表中单列，不计入生成读数。

## 本地查看与更新

下载 [index.html](index.html) 后可直接用浏览器打开。网页内嵌了数据、样式和脚本，打开外部来源时需要联网。GitHub Pages 从 `main` 分支根目录发布。

补充记录时，请提供原始链接、日期、硬件型号、模型和软件版本。测速记录请尽量附上量化方式、输入输出长度、解码设置和统计方法，便于其他人复核。

更新后可运行 `node scripts/check-sources.mjs`，离线检查每个节点和每条读数的来源标注与链接格式。请另行打开原文，核对链接是否可访问、数据是否一致。

## English guide

- **Choose a language.** The switch in the header keeps your date, hardware, selected reading and search. The browser remembers manual choices when storage is available. The links above override that preference.
- **Explore the timeline.** Start the tour or use the arrow keys to step through events. Each engine appears on the date of its first record. Drag the slider for a month-end view or select Latest for the entire timeline. On phones the newest records appear first.
- **Select a model.** Open [Qwen4](https://zihaomu.github.io/amd-local-ai-log/?lang=en&model=q4), [Flash-Next](https://zihaomu.github.io/amd-local-ai-log/?lang=en&model=flash) or any model on the timeline to see its readings across dates. Use the title to switch models. Select a row for test details or the source arrow to open the report in a new tab.
- **Trace a source.** Hover over a point or focus it with Tab, then follow ↗. On phones, use ↗ beside each record. For a grouped month, select the count to see individual reports. Readings from the same report can share a link. In the six-engine comparison, the engine name opens the project and ↗ opens the tester’s original chart.
- **Find a benchmark.** Search for `Halogen 395`, `Radiance Strix Halo` or `paiton-vllm-plugin` in Benchmarks. Both languages are searchable. The 395 / Strix Halo filter includes results that only identify the platform. Search for `395` to see tests that specify the CPU.
- **Compare engines.** In the December 15 R9700 comparison, select Paiton, Radiance, Saber, RAD, TensorFold or Strata for its repository and records. The full table includes throughput, prefill, latency and file sizes.

The timeline covers January 2025 through December 16, 2026. Its 11 model releases, 44 software events and 63 sets of benchmarks include 211 decode readings. Of those, 155 specify the 395, 13 identify only Strix Halo or its GPU and 31 cover a single R9700. The remaining readings cover the RX 7900 XTX and RX 9070 XT.

Results come from publishers and community testers. We have not independently rerun each test. Check quantization, context, hardware and decoding settings before comparing speeds. Bars scale within one record. Prefill, first-token latency and aggregate throughput are reported separately.

Open [index.html](index.html) directly for offline use. GitHub Pages serves the root of `main`. To contribute, include the source, date, hardware, model and software version. For tests, add input and output lengths, quantization, decoding settings and how you summarized repeated runs.

Run `node scripts/check-sources.mjs` to check attribution and link format for all events and readings offline. Open the original reports separately to verify availability and values.
