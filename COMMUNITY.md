# AMD 本地推理社区与测试来源

[English](COMMUNITY.en.md) · [中文年表](https://zihaomu.github.io/amd-local-ai-log/?lang=zh)

整理于 2026-12-17。以 Ryzen AI Max+ 395（Strix Halo，Radeon 8060S，gfx1151）单机为主。文末另列 Radeon AI PRO R9700 单卡。下列读数引用测试者报告，本站未在本地复测。

[交互年表](https://zihaomu.github.io/amd-local-ai-log/)中的引擎按各自的首条收录记录出现。点击「最新」查看所有已收录的引擎和版本。打开 R9700 六引擎横测，在详情中点击引擎名可查看仓库、版本与实测。「实测档案」可搜 `Halogen 395`、`Radiance Strix Halo`、`R9700 Saber` 或仓库名 `paiton-vllm-plugin`。日期优先取实测日，缺失时使用报告、版本或更新日期。点击每条记录可查看当时的配置和原文。

## 按原始来源查找

截至 2026-12-17，1,956 条读数指向 821 个不同链接。点左列筛选实测档案，点右列直达原文。评论与正文分开统计，同一篇文档的不同行号算不同链接。一次测试可能有多种配置、多个长度和多轮读数。

| 来源 | 读数 | 不同链接 | 原文示例 |
|---|---:|---:|---|
| [X](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&source=x) | 52 | 27 | [thrawling 在同一台 395 上比较四种引擎](https://x.com/thrawling/status/2125584509173461295) |
| [Reddit](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&source=reddit) | 44 | 8 | [Qwen4 从 Q3 到 Q8 的五档量化](https://www.reddit.com/r/StrixHalo/comments/1ycvq4o/qwen435b_on_the_halo_every_quant_from_q3_to_q8/) |
| [社区论坛](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&source=forum) | 36 | 8 | [Framework Desktop 上的 Gufo、DFlash2 与 llama.cpp](https://community.frame.work/t/gufo-the-all-in-one-strix-halo-inference-engine/85083/17) |
| [GitHub Issue 正文](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&source=github-issue) | 105 | 26 | [R9700 上的 DeepSeek V4.1 Flash 1214](https://github.com/zephel01/Abyss/issues/78) |
| [GitHub PR 正文](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&source=github-pr) | 268 | 38 | [vLLM 在 395 上将 PLE 表留在磁盘的单用户日志](https://github.com/vllm-project/vllm/pull/69479) |
| [GitHub 评论](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&source=github-comment) | 133 | 21 | [RX 9070 XT 上复核 Strata #2492 的独立评论](https://github.com/Niko1221/Strata/pull/2492#issuecomment-7681769390) |
| [GitHub 文档与数据文件](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&source=github-file) | 1,248 | 678 | [WHIRL 的 395 与外接 R9700 分卡测试](https://github.com/tsaipifong/whirl-llm/blob/fc42f1f583cf8670f8520938ee55a2e1bbe3128e/docs/benchmarks.md?plain=1#L117) |
| [Hugging Face](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&source=huggingface) | 7 | 4 | [CIRU 的目标模型与 MTP 短请求测试](https://huggingface.co/ciruai/Qwen4-35B-A3B-CIRU-STRIX-IU4/blob/eef396829a5c4a5485c045f6526002cf6e8e26f3/benchmarks/README.md#L23) |
| [Zenn / Qiita](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&source=articles) | 34 | 2 | [Lemonade 八组配置和四种任务](https://zenn.dev/anjn/articles/05cbd04f980f56) |
| [其他来源](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&source=other) | 29 | 9 | [Radeon Arena 的引擎对照](https://radeon-arena.com/blog/model-qwen4-35b-a3b/) |

**本轮检索范围**　12 月 17 日用硬件型号、核显代号和项目名搜索 GitHub，在得到的 960 个 PR 和 760 个 Issue 中筛选正文，并对其中 228 个讨论串取得 862 条评论。另有两个讨论串的评论受访问限制。还查阅了项目的 `docs/`、模型目录和测试结果文件，以及公开的 X 帖子、Reddit、Framework、Level1Techs、Hugging Face、Zenn 和 Qiita。X 由公开链接追查原帖，包含回复。搜索有分页、时间和索引限制，私有群组、已删除内容与只有截图的结果仍可能遗漏。

**如何取数**　同一组数据在正文和评论中重复出现时优先链接最初的报告。X 采用原帖发布日期，只有区间的结果不拆成精确读数。作者明确标注的约数保留约号。比如 [SGLang 双 R9700 回帖](https://x.com/sincoice/status/2125654634387919240)中的单路为 118.38 tok/s，八路合计 450.83 tok/s 不进入单路记录。[AMD 论坛这篇 27B 报告](https://devcommunity.amd.com/t/amd-radeon-ai-pro-r9700-32gb-local-27b-ai-coding-at-39-5-tok-s-over-rocm-wsl2/1477)给出了两种可能的模型名称，暂不归到具体模型。

## DeepSeek V4 与上游实测

点左列浏览收录的读数，右列直达原始表格、PR 或具体评论。实测档案支持搜索 `FreeToken #980` 或 `vLLM 评论`。只看核显时，选择「395 / Strix Halo」。外接显卡和集群归入「多卡 / 多机」。

| 实测档案 | 原文与测试条件 |
|---|---|
| [DeepSeek V4 Flash](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&model=v4) | [ds4fa 的 395 项目自测](https://github.com/julianmb/ds4fa/blob/797a35fe7556891435eb0a6a93cd8796554e5cc3/README.md?plain=1#L218-L227)和 [MikeVeerman 的代码生成测试](https://github.com/MikeVeerman/Strix-Halo-bench/blob/7d398130ba7155aff5e5fd78438d9366a6b13855/Deepseek-v4-flash-bench/README.md#results)使用不同提示，峰值与代码任务应分开看。 |
| [Project Maya](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=Maya) | [pepuscz 的 V4.1 Flash 对照](https://github.com/pepuscz/strix-halo-llm/blob/cc95d124547aba947a4ffe8e10f8c19b4d590567/docs/BENCHMARKS.md?plain=1#L7-L64)在同一台 395 上测了核显单独运行、加一张和加两张 RX 7900 XTX。 |
| [Almond](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=Almond) | [Qwen3.8-27B 的 MTP 与 DFlash2](https://github.com/vincalkr/Almond/blob/dbf3c992ea9652b9601e093b47ae4279ba272f19/docs/MODELS.md?plain=1#L440-L456)和 [V4.1 Flash 的不同配置](https://github.com/vincalkr/Almond/blob/dbf3c992ea9652b9601e093b47ae4279ba272f19/docs/ds4/V41_EXACT_FAST.md?plain=1#L101-L121)分别列出了各轮读数。 |
| [vLLM](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=vLLM) | [PR #62202](https://github.com/vllm-project/vllm/pull/62202)分别测了单设备 gpt-oss 和多设备 DeepSeek。[Issue #28649 的评论](https://github.com/vllm-project/vllm/issues/28649#issuecomment-4488080754)按上下文长度记录双 R9700 的表现。 |
| [SGLang](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=SGLang) | [PR #31137](https://github.com/sgl-project/sglang/pull/31137)在 395 上测了 12 个模型。另看 [PR #43529 里的 R9700 测试评论](https://github.com/sgl-project/sglang/pull/43529#issuecomment-6500350618)。 |
| [FreeToken](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=FreeToken) | [PR #980](https://github.com/FlashML-org/FreeToken/pull/980)列出 Qwen4 在 R9700 上的多组配置。[PR #136 的评论](https://github.com/FlashML-org/FreeToken/pull/136#issuecomment-5739842722)另测了 gpt-oss-20b 的卸载模式。 |
| [libosmos](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=libosmos) | [gfx1151 解码表](https://github.com/mrsirg97-rgb/libosmos/blob/3c5a1afea9196ceba5eca33379c82bd7d73db6ec/README.md?plain=1#L155-L177)包含 V4.1 Flash 的 1017 和 1214 版本，统计时排除预填。 |
| [Unholy](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=Unholy) | [8060S 与两张 R9700 协作](https://github.com/ewtodd/unholy/blob/1a3af3037b1696909d20441a414c516b0216f99a/README.md?plain=1#L63-L78)的实测收在「多卡 / 多机」下。 |

## 上下文长度、引擎配置与复测

| 实测档案 | 原始记录与测试条件 |
|---|---|
| [bluepaun](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=bluepaun) | [395 的长上下文 CSV](https://github.com/bluepaun/amd-strix-halo-context-bench/blob/55abbce5f3897a52002522fa2dda82bf087f2b87/benchmark_results.csv#L1-L216)。16 种模型与量化组合，共 214 个有效读数。Mistral 10K 一行标记为输出异常，已跳过。 |
| [ROG Flow Z13](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=Roland%20Pascua) | Roland Pascua 的 [Lemonade 双配置对照](https://github.com/rolandpascua-cloud/strix-halo-ai-benchmarks/blob/3b2f501e082cb87fee76cb3dcad27d0c9f0806de/benchmarks/lemonade-96gb/Z13-Lemonade-Benchmark-96G.md?plain=1#L75-L118)覆盖 38 个模型。[vLLM](https://github.com/rolandpascua-cloud/strix-halo-ai-benchmarks/blob/3b2f501e082cb87fee76cb3dcad27d0c9f0806de/benchmarks/vllm-512mb/Z13-vLLM-Benchmark-512M.md?plain=1#L42-L54) 采用客户端总耗时。摘录原表并统一模型名，原报告按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 发布。 |
| [GEEKOM A9 Mega](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=GEEKOM) | [单机和多机原始表](https://github.com/GEEKOMOfficial/geekom-a9-mega-local-llm-benchmarks/blob/51edad66b7050b432d4c883fd0f96446224fb64a/docs/A9-Mega-395/test-records.csv#L1-L38)及 [Strata 内存与 SSD 对照](https://github.com/GEEKOMOfficial/geekom-a9-mega-local-llm-benchmarks/blob/51edad66b7050b432d4c883fd0f96446224fb64a/docs/A9-Mega-395/benchmarks/qwen3.8-flash-next-strata.md?plain=1#L7-L56)。只选 395，排除了同仓库的 388 机型。 |
| [libstrix](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=libstrix) | [25 种配置的深度测试](https://github.com/asf0/libstrix/blob/14ddd600cf557aafcac67d43f32321255849be1f/docs/performance.md?plain=1#L31-L63)与[单路服务测试](https://github.com/asf0/libstrix/blob/14ddd600cf557aafcac67d43f32321255849be1f/docs/performance.md?plain=1#L70-L99)分别展示。只注明 gfx1151 的机器归入 Strix Halo。 |
| [Kyojin](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=Kyojin) | [三款大模型在不同任务和上下文下的速度](https://github.com/Yamz-Labs/kyojin/blob/116a883ff213a842619bf633089b7e0083aa86ff/doc/benchmarks.md?plain=1#L3-L42)。MiMo-V2.6-Flash 测到 128K，GLM-5.3-Flash 测到 500K。 |
| [DeepRiver](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=DeepRiver) | [DeepSeek V4.1 Flash 1214](https://github.com/BlackRiver-AI/DeepRiver-Flash-Server/blob/4da64f75f38e7ce4f2b0b373255f562ac7c641ee/README.md?plain=1#L348-L372)。首次请求和预热后分开看，包含代码、写作和推理任务。 |
| [Gufo-win / Bubo](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=jaacMusic) | [Windows 同权重对照](https://github.com/jaacMusic/gufo-win/blob/095ece239510081bc6bc895a6350aa5b0432b209/README.md?plain=1#L15-L51)。提示重复导致长上下文 MTP 接受率很高，不能据此预测日常对话速度。 |
| [LM Studio](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=samuelsl27) | [Qwen4 的上下文配置测试](https://github.com/samuelsl27/minisforum-ms-s1-max-llm-benchmarks/blob/d1d0bdce8254b97be3aada4cbbb5ca92a2de1ec5/README.md?plain=1#L126-L146)将输入固定在 16K。1M 是分配的窗口大小。 |
| [ggml-org/llama.cpp](https://zihaomu.github.io/amd-local-ai-log/?lang=zh&q=ggml-org%2Fllama.cpp) | [8060S 的 MiniCPM-V KV 测试](https://github.com/ggml-org/llama.cpp/pull/30792)和 [7900 XTX 的 MTP 复测评论](https://github.com/ggml-org/llama.cpp/pull/29679#issuecomment-5903764845)分别记录了补丁前后的表现。 |

## 395 上值得先看的四组对照

| 要回答的问题 | 原始观测 | 怎么读 |
|---|---|---|
| 同一份 Flash-Next 权重换引擎会怎样？ | [Johnny-dai-git，11 月 13 日](https://github.com/Johnny-dai-git/strix-halo-llm-bench/blob/224657c03cb80d8c3c145cea0feaabf59023de8b/README.md#speed)用 UD-Q4_K_XL 测得 Gufo 49.0、Halogen 47.6、Strata 34.0 tok/s。Halogen 换原生 v2 后为 66.7。 | 同一台 EVO-X3，三条短提示均值，开启 MTP。草稿头和 KV 设置有别。报告还提供显存、困惑度和正确率。 |
| 新写代码和改文件，谁快？ | [chandotnet，12 月 6 日](https://github.com/chandotnet/strix-halo-notes/blob/8d85449c9184d9c419a02da8e4a8976924e58dfe/posts/2026-12-05-qwen4-35b-a3b.md#update-2-qwen4-on-halogen-0220)测 Qwen4，Halogen / Gufo 新写代码为 142 / 96，编辑为 228 / 305 tok/s。 | 同一台 Framework Desktop，顺序交叉、两轮均值。Halogen HT4 和 Gufo Q4_K_M 权重不同。编辑能复用已出现的文本。 |
| 同一个引擎，改解码方式能快多少？ | [Crucible，12 月 15 日](https://github.com/jaedync/crucible-strix-halo/blob/822b6fc7dd36942370cb8c25e57062795c6b6bcf/docs/BENCHMARKS.md#unified-v04428-sweep)测 Qwen4 EXL3 4.08 bpw，单路贪心为常规 80.73、MTP-7 128.04、DFlash2 137.39 tok/s。 | 项目自测，128 GB、120 W 持续功耗。这些数值仅对应其请求集。采样、并发另有表格。 |
| 生成快就能更早完成任务吗？ | [lessing-systems，10 月 6 日](https://github.com/lessing-systems/llm-bench-strixhalo/blob/b3bc3a4e4a1b7a8e0de0aaa7ab7f6bffae8a7a55/README.md)用 Halogen 0.16.2 测 Swift-1.5 和基础 Flash-Next。代码生成分别为 43.2、51.3 tok/s，任务平均用时却为 40.4、53.3 秒。 | 12 项任务各重复三次，两者都完成 36 次。派生版生成的 token 更少，完成任务更早。 |

### Halogen 的 161、159 和 99 都在测什么

- [Peonist 的 0.22.0 测试](https://github.com/peonist-ai/halogen-flash-server/blob/986567c6bf0bbb1e759d78184bcc14577f04f37d/docs/performance.md#0220-qwen4-35b-a3b-new-flash-next-qwen38-27b)在两台 128 GB、约 85 W 的 395 上分别运行。每台单流贪心两轮均值落在 161–163 tok/s。输入 3,840，输出 3,200，内容来自代码和智能体会话，计时不含 HTTP。64 路的 436–449 是合计吞吐。
- [chandotnet 的 0.22.4 复测](https://github.com/chandotnet/strix-halo-notes/blob/8d85449c9184d9c419a02da8e4a8976924e58dfe/posts/2026-12-05-qwen4-35b-a3b.md#update-3-qwen4-becomes-my-default-on-halogen)采用客户端计时。新写代码 159、写文章 99、编辑文件 236 tok/s。版本、负载和计时位置都变了，不能用它们计算版本提升。

## 395 与 Strix Halo 的引擎和优化分支

| 项目 | 追踪方向 | 可核查的材料 |
|---|---|---|
| [Radiance](https://codeberg.org/StillDeadcode/radiance) | AMD HIP 推理服务，Strix Halo 使用 libhalo，Qwen4 使用 .rad 容器 | [kyuz0 的 ROCm 10.1 配方](https://github.com/kyuz0/amd-strix-halo-toolboxes/blob/8e838c7a7065bd4f3ea2c8287393d609077dde7a/README.md#radiance-rocm-101-toolbox)在 128 GB Strix Halo 上用 2.6.0 完成 1,048,320 输入和 256 输出。另见 [2.9.0 源码](https://codeberg.org/StillDeadcode/radiance/src/tag/v2.9.0)。 |
| [TensorFold](https://github.com/ashhart/TensorFold) | 单机 395，原生 HIP、MLX 权重、MTP | [BOSGAME M5 兼容性记录](https://github.com/ashhart/TensorFold/blob/2baf7e0fab48fd1e07d7fc1468d9997ab2f9e966/docs/receipts/gfx1151-qwen-833bbfcb/README.md)与 [Flash-Next 三种权重对照](https://github.com/ashhart/TensorFold/blob/2baf7e0fab48fd1e07d7fc1468d9997ab2f9e966/docs/recipes/qwen3.8-flash-next.md#native-hip-on-a-strix-halo-igpu)。mix5 写代码 51.3、对话 41.4 tok/s，MLX 4-bit 分别为 50.0、44.0。 |
| [RAD](https://github.com/metaspartan/rad) | Windows 11 原生 ROCm，8060S 上的 LFM3-1.7B | [项目测试](https://github.com/metaspartan/rad/blob/e1ae05f22c6759a9f32363cf8162a726ebe2366a/docs/benchmarks.md#windows-11-native-amd-radeon-8060s-gfx1151-rdna-35-rocm-71)用 492 token 提示测得解码 94.0 tok/s。原文只列出核显。 |
| [Halogen Flash Server](https://github.com/peonist-ai/halogen-flash-server) | Flash-Next、27B、Qwen4。镜像和专用权重单独分发 | [版本测速](https://github.com/peonist-ai/halogen-flash-server/blob/main/docs/performance.md)、[早期 27B 仓库](https://github.com/peonist-ai/halogen-server) |
| [Gufo](https://github.com/gufo-org/gufo) | 多模型 HIP 引擎，MTP、DFlash2、DSpark | [Qwen4 草稿头对照和长短提示](https://github.com/gufo-org/gufo/blob/5b58d311ac1c3271141e2989ea91e15b53aae679/docs/internal/models/qwen4-35b-a3b/BENCHMARKS.md#updated-mtp-head-and-dflash2-gguf)、[Framework 讨论](https://community.frame.work/t/gufo-the-all-in-one-strix-halo-inference-engine/85083) |
| [Crucible](https://github.com/jaedync/crucible-strix-halo) | EXL3、批处理、推测解码。另测 GLM、Inkling、DeepSeek | [测试协议](https://github.com/jaedync/crucible-strix-halo/blob/main/docs/BENCHMARKS.md)、[结果 JSON](https://github.com/jaedync/crucible-strix-halo/blob/main/docs/results.json)。DeepSeek 1214 默认快速数学模式有输出差异 |
| [Strata](https://github.com/Niko1221/Strata) | HIP 路径和模型打包 | [Strix Halo 配置](https://github.com/Niko1221/Strata/blob/main/docs/STRIX_HALO.md)、[halo-tuning 调优记录](https://github.com/nsbradley88/halo-tuning) |
| [Talus](https://github.com/nsbradley88/talus-public) | Rust 引擎，对话、写代码和编辑负载分列 | [0.1.3 与 Strata 前端联用](https://github.com/tomasreminek/strix-halo/blob/main/docs/talus-vision-production-20261104.md)、[2.0 项目自测](https://github.com/nsbradley88/talus-public/blob/1f58b127681670a459307ef69253874de531eb7a/README.md) |
| [Taranis](https://github.com/VincentBailly/taranis) | Flash-Next，HIP / ROCr，与四个引擎同源 GGUF 对照 | [五引擎测试](https://github.com/VincentBailly/taranis/blob/main/BENCHMARKS.md#strix-halo)，395 和 495 的表格分开看 |
| [Strixite](https://github.com/shawnshekari/strixite) | Flash-Next，长上下文、多层缓存和 SSD 查找表 | [版本曲线及方法](https://github.com/shawnshekari/strixite/blob/dd3c5e009e62fd75a97ba4cc58be563989b97b78/README.md) |
| [Rulith Inference](https://github.com/rulith-dev/rulith-inference) | Windows 桌面端，原名 Strix Llama | [逐次结果和命令](https://github.com/rulith-dev/rulith-inference/blob/main/docs/results.md) |
| [S1](https://github.com/vahpetr/llama.cpp-s1-fork) | llama.cpp Vulkan，Flash-Next 百万上下文 | [作者讨论](https://github.com/ggml-org/llama.cpp/discussions/30282)、[v73 数据](https://github.com/vahpetr/llama.cpp-s1-fork/blob/3a7fbf90464b95d0554ec04fbe9904c9d978df59/README.md)。测速使用未发布的裁剪词表 |
| [halo-box](https://github.com/halo-box/strix-llama.cpp) | Vulkan 优化和社区实验构建 | [huppiflupp 原始 CSV](https://github.com/huppiflupp/strix-halo-llm-speeds/blob/main/models.csv)，留意作者自行追加的补丁 |
| [hon6](https://github.com/hon6/hon6-qwen4-inference) | Qwen4，llama.cpp 读入与手写 HIP 解码 | [中文实验记录](https://github.com/hon6/hon6-qwen4-inference/blob/main/README.md#多路2026-12-08)，多路表按合计速度展示 |
| [Super Roc](https://github.com/kingjones30/superroc) | ROCmFP4、DFlash2 与 MTP 组合 | [0.26.0 单路测试](https://github.com/kingjones30/superroc/blob/60db8b331918aee74a7327a706b6f3b00abed91f/README.md#qwen4-35b-a3b) |
| [Strix Halo Engine Lab](https://github.com/hyukudan/strix-halo-engine-lab) | HIP，单机、USB4 双机和其他 GPU 的不同路径 | [结果表](https://github.com/hyukudan/strix-halo-engine-lab#results)，本次只取 1 node、Single request |
| [Ember](https://github.com/otheru-ai/ember) | DeepSeek-V4-Flash 专用 C 引擎 | [候选版数据](https://github.com/otheru-ai/ember/blob/b9287bd31a9ed5c601b796ee8dedbb0290cf5557/README.md)，按代码和规则序列区分 |
| [hipEngine](https://github.com/shisa-ai/hipEngine) | RDNA 3、3.5 原生推理 | [社区 HTTP 测试](https://github.com/chandotnet/strix-halo-notes/blob/main/posts/2026-11-24-inference-engines-compared.md)，区分提示处理与生成 |

### 更多项目和复测入口

这些项目值得继续跟踪。以下链接本身不计作新增测速，后续可按具体版本、实机和可复核的测量口径逐项补齐。

- **专用引擎与分支**　[Chlorine](https://github.com/Heretek-AI/chlorine-server) 独立实现早期 Halogen 27B 路径，[Strycast](https://github.com/slimsami/strycast) 扩展 Gufo 的模型和内存配置，[Atlas](https://github.com/Atlas-Inf/atlas) 同时覆盖 Strix Halo 和 GB10。要分别确认实际运行硬件。
- **超出统一内存容量的模型**　[libosmos](https://github.com/mrsirg97-rgb/libosmos)、[Project Maya](https://github.com/mw00/project-maya)、[tomasreminek 的单机记录](https://github.com/tomasreminek/strix-halo)。查清 SSD、专家流式加载、量化与权重组合，再判断速度能否复现。
- **环境与基线**　[kyuz0 的 llama.cpp 容器](https://github.com/kyuz0/amd-strix-halo-toolboxes)、[vLLM 容器](https://github.com/kyuz0/amd-strix-halo-vllm-toolboxes)、[lhl 的早期 Framework 测试](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench)、[visorcraft 多后端测试](https://github.com/visorcraft/strix-halo-llm-perf)、[matnum 的功耗与吞吐数据](https://github.com/matnum/local-llm-benchmarks)。
- **对照与复测**　[sergeant82d 的结果、脚本和缓存补测](https://github.com/sergeant82d/strix-halo-llm-tests)、[Johnny-dai-git 中文报告](https://github.com/Johnny-dai-git/strix-halo-llm-bench/blob/main/README.zh-CN.md)、[chandotnet 单机笔记](https://github.com/chandotnet/strix-halo-notes)、[huppiflupp 多模型数据库](https://huppiflupp.github.io/strix-halo-llm-speeds/)、[多请求吞吐测试](https://github.com/botAGI/strix-halo-multislot)。相同作者的论坛帖与原始仓库算同一组证据。
- **社区讨论**　[Framework Desktop 395 测速串](https://community.frame.work/t/amd-strix-halo-ryzen-ai-max-395-gpu-llm-performance-tests/72521)、[r/StrixHalo 三引擎实测讨论](https://www.reddit.com/r/StrixHalo/comments/1yelm4i/halogen_vs_gufo_vs_crucible_on_a_395_128_gb/)、[llama.cpp 的百万上下文讨论](https://github.com/ggml-org/llama.cpp/discussions/30282)。

## 六个项目各自的测试记录

[Radeon Arena 的 Qwen4 报告](https://radeon-arena.com/blog/model-qwen4-35b-a3b/)分别测了 Strix Halo 和单卡 R9700。四项任务为代码、文章、解释和 SQL。Strix Halo 上，Radiance 单请求从 49.7 提高到 123.2 tok/s，32 个请求的合计吞吐从 354 降到 309 tok/s。Strata 单请求从 46.7 提高到 73.1 tok/s。文章只标注了平台，这些记录在年表里归到 Strix Halo，单独搜索 395 时会排除它们。

下列报告的任务与功耗不同。要比较同一轮的结果，请看文末横测。

| 项目和版本 | 数据出处及条件 | 生成结果 |
|---|---|---|
| [Radiance 2.8.0](https://codeberg.org/StillDeadcode/radiance/src/tag/v2.8.0) | [kr4ckhe4d 的 6 位对照](https://github.com/kr4ckhe4d/local-llm-benchmarks/blob/1240516e347c7df69dfd5624c987ab885eff1b22/radiance-qwen4.md)在 R9700 单卡上用 80K 窗口，短提示共八次回复 | IQ6R 固定 MTP 2 为 217.4，自适应最多六步为 220.9 tok/s。llama.cpp 分支用 UD-Q6_K_XL 为 133.3 tok/s。 |
| [Paiton · Eliovp-BV/paiton-vllm-plugin](https://github.com/Eliovp-BV/paiton-vllm-plugin) | [9 月 16 日](https://github.com/Eliovp-BV/paiton-vllm-plugin/blob/e403cbe99a150d8a6fdb030f2373c81fbcd708b7/models/Qwen3.8-MXFP4-DFlash2/benchmarks/2026-09-16-betterbench/README.md)的 Qwen3.8-27B MXFP4、[10 月 1 日](https://github.com/Eliovp-BV/paiton-vllm-plugin/blob/e403cbe99a150d8a6fdb030f2373c81fbcd708b7/models/Qwen3.8-MXFP4-DFlash2/benchmarks/2026-10-01-262k/README.md)的 W3A4、[Qwen4 r2.4](https://github.com/Eliovp-BV/paiton-vllm-plugin/releases/tag/qwen4-35b-a3b-rocm10-vllm029-20261214-r2.4) | R9700 单卡 8K 窗口加权 98.57，换 W3A4、262K 窗口为 174.3 tok/s。另见下方 Qwen4 报告。 |
| [Saber 26.12.4.1](https://github.com/GGZ14/saber-engine/releases/tag/26.12.4.1) | Qwen4、FITQ v1.0.3、D-Flash 2 t6，取 R9700 单卡 300 W 的 TP=1 行 | 单流中位数 316.9，8 路合计 656.3 tok/s。双卡结果另列在版本页。 |
| [RAD 0.84.0](https://github.com/metaspartan/rad/releases/tag/v0.84.0) | 另有 [0.77.2 单卡冷提示测试](https://github.com/metaspartan/rad/blob/e1ae05f22c6759a9f32363cf8162a726ebe2366a/docs/benchmarks.md#amd-radeon-ai-pro-r9700-single-card-32-gb-rocm-gfx1201)，关闭跨请求复用 | 0.77.2 使用 EXL3-INT8 和 DFlash2 新写代码，16K 时 398.9，128K 时 350.3 tok/s。 |
| [TensorFold 1.3.8](https://github.com/ashhart/TensorFold/releases/tag/v1.3.8) | 发布页核对了 Strix Halo 上 Qwen3.8-27B 的输出。395 的 Flash-Next 数据取自上文的独立测试 | 这个版本在 R9700 上的 Qwen4 读数取自下表。项目的多卡测试另有配置。 |
| [Strata 0.2.30](https://github.com/Niko1221/Strata/releases/tag/v0.2.30) | 应用附带的 Qwen4 引擎为 0.1.79。更早的 [zihaomu 单卡报告](https://github.com/Niko1221/Strata/blob/51c71e19b53e8628e2c54809a497d2d75525a7c5/docs/bench-results/2026-10-08-community-r9700-linux/README.md)使用 0.1.40.3 实验版、Flash-Next IQ3_S | 1K、4K、32K、128K 各取三次中位数，依次为 101.9、96.4、95.6、87.6 tok/s。 |

## Radeon AI PRO R9700 六引擎横测

[Max 于 2026-12-15 发布的图表](https://x.com/TheTokenVoyager/status/2132727029955023233)使用单张 32 GB R9700（gfx1201），限功耗 210 W，主机为 Ryzen 9 9900X。模型为 Qwen4-35B-A3B，窗口 256K，开启视觉。各引擎独占显卡依次运行。按公开图表转录，未取得这一轮的六份 BetterBench HTML。引擎链接供查项目，表内数字统一来自同一轮横测。

| 引擎及版本 | 权重 | 加权解码¹ | 8 客户端合计¹ | 预填¹ | 首 token p50² | 更新间隔 p99² | 文件 GiB³ | 256K 槽位 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| [Paiton r2.4](https://github.com/Eliovp-BV/paiton-vllm-plugin) | W4A8 4-bit FNQ | 320.7 | 711 | 9,377 | 53.9 | 13.6 | 41.5 | 8 |
| [Saber 26.12.4.1](https://github.com/GGZ14/saber-engine) | FITQ v1.0.3 | 301.6 | 575 | 9,694 | 62.8 | 16.6 | 30.9 | 8 |
| [RAD 0.84.0](https://github.com/metaspartan/rad) | UD-Q4_K_XL | 288.9 | 363 | 3,462 | 105.5 | 21.7 | 34.6 | 8 |
| [TensorFold 1.3.8](https://github.com/ashhart/TensorFold) | EXL3 4.36 bpw | 219.1 | 353 | 9,160 | 56.2 | 22.5 | 59.6 | 8 |
| [Radiance 2.9.0](https://codeberg.org/StillDeadcode/radiance) | IQ4R-V4 .rad | 218.5 | 596 | 8,192 | 38.8 | 12.1 | 39.8 | 8 |
| [Strata 0.1.79](https://github.com/Niko1221/Strata) | UD-Q4_K_XL trunk | 110.9 | 109 | 4,157 | 231.6 | 16.9 | 36.7 | 2 |

¹ 速度单位为 tok/s。BetterBench 26.12.1.1，语料 v1.0，29 条提示、8 类任务，种子 42。单流解码每类预热 3 次取 10 次中位数，代码权重 30%，推理 20%，文章与 JSON 各 15%，编辑与摘要各 10%。并发每档 48 个请求，Strata 只能同时跑 2 路，图中合计值取整。标称 64K 的预填实际输入约 47,073 token，预热 2 次取 8 次中位数。

² 延迟单位为 ms，越小越好。RAD 的更新间隔按作者图注取流式更新的 p99。各引擎量化、草稿模型和运行设置不同。

³ 文件大小包含权重、n-gram / PLE 表、草稿模型和视觉编码器，排除 KV 和提示缓存。部分数据可在主存或磁盘中，不能从文件大小推算显存占用。

另见 [Paiton 项目方的 300 W 报告](https://github.com/Eliovp-BV/paiton-vllm-plugin/blob/e403cbe99a150d8a6fdb030f2373c81fbcd708b7/README.md#qwen4-35b-a3b-head-to-head-on-one-r9700)。其中 4 位配置的加权解码为 355 tok/s，主机、功耗上限和运行顺序与上表有别。
