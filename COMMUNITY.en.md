# AMD local inference projects and benchmark sources

[中文版](COMMUNITY.md) · [English timeline](https://zihaomu.github.io/amd-local-ai-log/?lang=en)

Updated December 17, 2026. This collection focuses on single systems with a Ryzen AI Max+ 395 (Strix Halo, Radeon 8060S, gfx1151). The last section covers a single Radeon AI PRO R9700. Figures are from the linked reports. We have not reproduced them locally.

Each engine appears with its first recorded event. Select **Latest** for all versions. In the R9700 comparison, select an engine to find its repository, releases and tests. In **Benchmarks**, try `Halogen 395`, `Radiance Strix Halo`, `R9700 Saber` or `paiton-vllm-plugin`. Entries use the test date when available, otherwise the report, release or update date. Select a reading for its setup and source.

## DeepSeek V4 and upstream benchmarks

The left column opens the archive. The right column links to tables, pull requests and individual comments. Try `FreeToken #980` or `vLLM comment` in Benchmarks. Select **395 / Strix Halo** for integrated graphics alone. Setups with extra cards and clusters appear under **Multi-device**.

| Benchmarks | Reports and test conditions |
|---|---|
| [DeepSeek V4 Flash](https://zihaomu.github.io/amd-local-ai-log/?lang=en&model=v4) | Compare the [ds4fa project test on the 395](https://github.com/julianmb/ds4fa/blob/797a35fe7556891435eb0a6a93cd8796554e5cc3/README.md#L218-L227) with [MikeVeerman’s coding tests](https://github.com/MikeVeerman/Strix-Halo-bench/blob/7d398130ba7155aff5e5fd78438d9366a6b13855/Deepseek-v4-flash-bench/README.md#results). The prompts differ, so the reported peak does not predict coding speed. |
| [Project Maya](https://zihaomu.github.io/amd-local-ai-log/?lang=en&q=Maya) | [pepuscz’s V4.1 Flash comparison](https://github.com/pepuscz/strix-halo-llm/blob/cc95d124547aba947a4ffe8e10f8c19b4d590567/docs/BENCHMARKS.md#L7-L64) uses the same 395 alone, with one RX 7900 XTX and with two. |
| [Almond](https://zihaomu.github.io/amd-local-ai-log/?lang=en&q=Almond) | See individual runs for [MTP and DFlash2 on Qwen3.8-27B](https://github.com/vincalkr/Almond/blob/dbf3c992ea9652b9601e093b47ae4279ba272f19/docs/MODELS.md#L440-L456) and [different V4.1 Flash configurations](https://github.com/vincalkr/Almond/blob/dbf3c992ea9652b9601e093b47ae4279ba272f19/docs/ds4/V41_EXACT_FAST.md#L101-L121). |
| [vLLM](https://zihaomu.github.io/amd-local-ai-log/?lang=en&q=vLLM) | [PR #62202](https://github.com/vllm-project/vllm/pull/62202) covers single-device gpt-oss and multi-device DeepSeek. [A reply in issue #28649](https://github.com/vllm-project/vllm/issues/28649#issuecomment-4488080754) measures two R9700s at several context lengths. |
| [SGLang](https://zihaomu.github.io/amd-local-ai-log/?lang=en&q=SGLang) | [PR #31137](https://github.com/sgl-project/sglang/pull/31137) tests 12 models on the 395. See also the [R9700 test in a comment on PR #43529](https://github.com/sgl-project/sglang/pull/43529#issuecomment-6500350618). |
| [FreeToken](https://zihaomu.github.io/amd-local-ai-log/?lang=en&q=FreeToken) | [PR #980](https://github.com/FlashML-org/FreeToken/pull/980) compares Qwen4 configurations on the R9700. [A comment on PR #136](https://github.com/FlashML-org/FreeToken/pull/136#issuecomment-5739842722) reports gpt-oss-20b with offload. |
| [libosmos](https://zihaomu.github.io/amd-local-ai-log/?lang=en&q=libosmos) | The [gfx1151 decode table](https://github.com/mrsirg97-rgb/libosmos/blob/3c5a1afea9196ceba5eca33379c82bd7d73db6ec/README.md#L155-L177) covers V4.1 Flash 1017 and 1214 and excludes prefill. |
| [Unholy](https://zihaomu.github.io/amd-local-ai-log/?lang=en&q=Unholy) | [The 8060S working with two R9700s](https://github.com/ewtodd/unholy/blob/1a3af3037b1696909d20441a414c516b0216f99a/README.md#L63-L78) appears under Multi-device. |

## Four comparisons on the 395

| Question | Observations | What to check |
|---|---|---|
| How do engines compare on identical Flash-Next weights? | [Johnny-dai-git, Nov 13](https://github.com/Johnny-dai-git/strix-halo-llm-bench/blob/224657c03cb80d8c3c145cea0feaabf59023de8b/README.md#speed) measured Gufo at 49.0, Halogen at 47.6 and Strata at 34.0 tok/s on UD-Q4_K_XL. Halogen reached 66.7 with native v2 weights. | Mean of three short prompts on one EVO-X3 with MTP. Draft heads and KV settings varied. The report also covers VRAM, perplexity and accuracy. |
| Which engine leads on new code or edits? | [chandotnet, Dec 6](https://github.com/chandotnet/strix-halo-notes/blob/8d85449c9184d9c419a02da8e4a8976924e58dfe/posts/2026-12-05-qwen4-35b-a3b.md#update-2-qwen4-on-halogen-0220) tested Qwen4. Halogen and Gufo generated new code at 142 and 96 tok/s and edited files at 228 and 305 tok/s, respectively. | Mean of two rounds in alternating order on one Framework Desktop. Halogen used HT4 and Gufo used Q4_K_M. Edits can reuse existing text. |
| How much can the decode method change speed? | [Crucible, Dec 15](https://github.com/jaedync/crucible-strix-halo/blob/822b6fc7dd36942370cb8c25e57062795c6b6bcf/docs/BENCHMARKS.md#unified-v04428-sweep) tested Qwen4 EXL3 4.08 bpw. Single-stream greedy speeds were 80.73 tok/s for standard decode, 128.04 for MTP-7 and 137.39 for DFlash2. | Project test on a 128 GB system at 120 W sustained. Results apply to its request set. The report lists sampling and concurrency separately. |
| Does faster generation finish the task sooner? | [lessing-systems, Oct 6](https://github.com/lessing-systems/llm-bench-strixhalo/blob/b3bc3a4e4a1b7a8e0de0aaa7ab7f6bffae8a7a55/README.md) ran Swift-1.5 and base Flash-Next on Halogen 0.16.2. Code generation reached 43.2 and 51.3 tok/s respectively. Mean task times were 40.4 and 53.3 seconds. | Both completed all 12 tasks in each of three trials. Swift generated fewer tokens and finished sooner. |

### Why Halogen has results of 161, 159 and 99 tok/s

- [Peonist’s 0.22.0 tests](https://github.com/peonist-ai/halogen-flash-server/blob/986567c6bf0bbb1e759d78184bcc14577f04f37d/docs/performance.md#0220-qwen4-35b-a3b-new-flash-next-qwen38-27b) ran separately on two 128 GB 395 systems at about 85 W. Single-stream greedy averages over two runs per system were 161–163 tok/s. The coding and agent conversations used 3,840 input tokens and 3,200 output tokens. Timing excluded HTTP. The 436–449 tok/s result was the total for 64 streams.
- [chandotnet’s 0.22.4 retest](https://github.com/chandotnet/strix-halo-notes/blob/8d85449c9184d9c419a02da8e4a8976924e58dfe/posts/2026-12-05-qwen4-35b-a3b.md#update-3-qwen4-becomes-my-default-on-halogen) measured at the client. New code reached 159 tok/s, prose 99 and file edits 236. The version, workloads and timing method all changed, so these figures cannot isolate the effect of the upgrade.

## Engines and forks for the 395 and Strix Halo

| Project | Focus | Evidence |
|---|---|---|
| [Radiance](https://codeberg.org/StillDeadcode/radiance) | AMD HIP server with libhalo on Strix Halo and .rad containers for Qwen4 | [kyuz0’s ROCm 10.1 setup](https://github.com/kyuz0/amd-strix-halo-toolboxes/blob/8e838c7a7065bd4f3ea2c8287393d609077dde7a/README.md#radiance-rocm-101-toolbox) ran 2.6.0 with 1,048,320 tokens in and 256 out on a 128 GB Strix Halo system. See also the [2.9.0 source](https://codeberg.org/StillDeadcode/radiance/src/tag/v2.9.0). |
| [TensorFold](https://github.com/ashhart/TensorFold) | Single 395, native HIP, MLX weights and MTP | [BOSGAME M5 compatibility](https://github.com/ashhart/TensorFold/blob/2baf7e0fab48fd1e07d7fc1468d9997ab2f9e966/docs/receipts/gfx1151-qwen-833bbfcb/README.md) and [three Flash-Next weight sets](https://github.com/ashhart/TensorFold/blob/2baf7e0fab48fd1e07d7fc1468d9997ab2f9e966/docs/recipes/qwen3.8-flash-next.md#native-hip-on-a-strix-halo-igpu). On code and chat, mix5 reached 51.3 and 41.4 tok/s, respectively. MLX 4-bit reached 50.0 and 44.0. |
| [RAD](https://github.com/metaspartan/rad) | Native Windows 11 ROCm, LFM3-1.7B on the 8060S | The [project benchmark](https://github.com/metaspartan/rad/blob/e1ae05f22c6759a9f32363cf8162a726ebe2366a/docs/benchmarks.md#windows-11-native-amd-radeon-8060s-gfx1151-rdna-35-rocm-71) reported 94.0 tok/s decode on a 492-token prompt. Only the iGPU was identified. |
| [Halogen Flash Server](https://github.com/peonist-ai/halogen-flash-server) | Flash-Next, 27B and Qwen4. Images and custom weights ship separately. | [Performance by release](https://github.com/peonist-ai/halogen-flash-server/blob/main/docs/performance.md) and [earlier 27B repository](https://github.com/peonist-ai/halogen-server) |
| [Gufo](https://github.com/gufo-org/gufo) | Multi-model HIP engine with MTP, DFlash2 and DSpark | [Qwen4 draft heads and prompt lengths](https://github.com/gufo-org/gufo/blob/5b58d311ac1c3271141e2989ea91e15b53aae679/docs/internal/models/qwen4-35b-a3b/BENCHMARKS.md#updated-mtp-head-and-dflash2-gguf) and [Framework discussion](https://community.frame.work/t/gufo-the-all-in-one-strix-halo-inference-engine/85083) |
| [Crucible](https://github.com/jaedync/crucible-strix-halo) | EXL3, batching and speculative decoding, including GLM, Inkling and DeepSeek | [Test protocol](https://github.com/jaedync/crucible-strix-halo/blob/main/docs/BENCHMARKS.md) and [JSON results](https://github.com/jaedync/crucible-strix-halo/blob/main/docs/results.json). Default fast math produced output differences on DeepSeek 1214. |
| [Strata](https://github.com/Niko1221/Strata) | HIP inference and model packaging | [Strix Halo setup](https://github.com/Niko1221/Strata/blob/main/docs/STRIX_HALO.md) and [halo-tuning notes](https://github.com/nsbradley88/halo-tuning) |
| [Talus](https://github.com/nsbradley88/talus-public) | Rust engine with separate chat, coding and editing workloads | [0.1.3 with the Strata frontend](https://github.com/tomasreminek/strix-halo/blob/main/docs/talus-vision-production-20261104.md) and [2.0 project tests](https://github.com/nsbradley88/talus-public/blob/1f58b127681670a459307ef69253874de531eb7a/README.md) |
| [Taranis](https://github.com/VincentBailly/taranis) | Flash-Next via HIP / ROCr, compared with four other engines using GGUF from the same source | [Five engines](https://github.com/VincentBailly/taranis/blob/main/BENCHMARKS.md#strix-halo). Use separate tables for 395 and 495. |
| [Strixite](https://github.com/shawnshekari/strixite) | Flash-Next, long context, tiered caches and SSD lookup tables | [Version curves and methodology](https://github.com/shawnshekari/strixite/blob/dd3c5e009e62fd75a97ba4cc58be563989b97b78/README.md) |
| [Rulith Inference](https://github.com/rulith-dev/rulith-inference) | Windows desktop server formerly called Strix Llama | [Individual results and commands](https://github.com/rulith-dev/rulith-inference/blob/main/docs/results.md) |
| [S1](https://github.com/vahpetr/llama.cpp-s1-fork) | llama.cpp Vulkan, million-token Flash-Next context | [Developer discussion](https://github.com/ggml-org/llama.cpp/discussions/30282) and [v73 results](https://github.com/vahpetr/llama.cpp-s1-fork/blob/3a7fbf90464b95d0554ec04fbe9904c9d978df59/README.md). Tests used an unpublished pruned vocabulary. |
| [halo-box](https://github.com/halo-box/strix-llama.cpp) | Vulkan optimizations and experimental community builds | [huppiflupp’s raw CSV](https://github.com/huppiflupp/strix-halo-llm-speeds/blob/main/models.csv). Check for extra patches applied by the tester. |
| [hon6](https://github.com/hon6/hon6-qwen4-inference) | Qwen4 with llama.cpp prefill and hand-written HIP decode | [Experiment log in Chinese](https://github.com/hon6/hon6-qwen4-inference/blob/main/README.md#多路2026-12-08). Concurrency figures are aggregate speeds. |
| [Super Roc](https://github.com/kingjones30/superroc) | ROCmFP4 with DFlash2 and MTP | [0.26.0 single-stream test](https://github.com/kingjones30/superroc/blob/60db8b331918aee74a7327a706b6f3b00abed91f/README.md#qwen4-35b-a3b) |
| [Strix Halo Engine Lab](https://github.com/hyukudan/strix-halo-engine-lab) | HIP paths for one node, two nodes over USB4 and other GPUs | [Results](https://github.com/hyukudan/strix-halo-engine-lab#results). The timeline uses only single requests on one node. |
| [Ember](https://github.com/otheru-ai/ember) | C engine for DeepSeek-V4-Flash | [Release candidate figures](https://github.com/otheru-ai/ember/blob/b9287bd31a9ed5c601b796ee8dedbb0290cf5557/README.md) separate code and predictable sequences. |
| [hipEngine](https://github.com/shisa-ai/hipEngine) | Native inference on RDNA 3 and 3.5 | [Community HTTP tests](https://github.com/chandotnet/strix-halo-notes/blob/main/posts/2026-11-24-inference-engines-compared.md). Check whether each figure measures prompt processing or generation. |

### More projects and replication resources

These links are leads for future tests. They do not add readings to the timeline without identifiable versions, hardware and measurement methods.

- **Specialized engines and forks**. [Chlorine](https://github.com/Heretek-AI/chlorine-server) independently implements the early Halogen 27B approach. [Strycast](https://github.com/slimsami/strycast) extends Gufo’s model and memory options. [Atlas](https://github.com/Atlas-Inf/atlas) covers both Strix Halo and GB10. Verify the actual test hardware.
- **Models larger than unified memory**. [libosmos](https://github.com/mrsirg97-rgb/libosmos), [Project Maya](https://github.com/mw00/project-maya) and [tomasreminek’s single-system notes](https://github.com/tomasreminek/strix-halo) cover options to investigate. Check SSD performance, expert streaming, quantization and weights before attempting replication.
- **Environments and baselines**. See kyuz0’s [llama.cpp containers](https://github.com/kyuz0/amd-strix-halo-toolboxes) and [vLLM containers](https://github.com/kyuz0/amd-strix-halo-vllm-toolboxes), [lhl’s early Framework tests](https://github.com/lhl/strix-halo-testing/tree/main/llm-bench), [visorcraft’s backend tests](https://github.com/visorcraft/strix-halo-llm-perf) and [matnum’s power and throughput data](https://github.com/matnum/local-llm-benchmarks).
- **Comparisons and retests**. See [sergeant82d’s scripts and cache retests](https://github.com/sergeant82d/strix-halo-llm-tests), [Johnny-dai-git’s report in Chinese](https://github.com/Johnny-dai-git/strix-halo-llm-bench/blob/main/README.zh-CN.md), [chandotnet’s notes](https://github.com/chandotnet/strix-halo-notes), [huppiflupp’s multi-model database](https://huppiflupp.github.io/strix-halo-llm-speeds/) and [multi-request throughput tests](https://github.com/botAGI/strix-halo-multislot). A forum post and repository by the same author count as one source for the same run.
- **Community discussions**. See the [Framework Desktop 395 benchmark thread](https://community.frame.work/t/amd-strix-halo-ryzen-ai-max-395-gpu-llm-performance-tests/72521), [three engines on r/StrixHalo](https://www.reddit.com/r/StrixHalo/comments/1yelm4i/halogen_vs_gufo_vs_crucible_on_a_395_128_gb/) and [million-token context in llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/30282).

## Separate reports for the six engines

[Radeon Arena’s Qwen4 report](https://radeon-arena.com/blog/model-qwen4-35b-a3b/) covers Strix Halo and one R9700 separately. The four tasks were code, prose, explanation and SQL. On Strix Halo, Radiance improved from 49.7 to 123.2 tok/s on one request while total throughput across 32 requests fell from 354 to 309 tok/s. Strata improved from 46.7 to 73.1 tok/s on one request. The article names only the platform, so the timeline files these tests under Strix Halo and excludes them from searches for 395.

The following reports used different tasks and power limits. See the last table for a comparison from a single test campaign.

| Project and version | Source and setup | Decode results |
|---|---|---|
| [Radiance 2.8.0](https://codeberg.org/StillDeadcode/radiance/src/tag/v2.8.0) | [kr4ckhe4d’s 6-bit comparison](https://github.com/kr4ckhe4d/local-llm-benchmarks/blob/1240516e347c7df69dfd5624c987ab885eff1b22/radiance-qwen4.md) on one R9700 with an 80K window and eight short-prompt responses | IQ6R reached 217.4 tok/s with fixed MTP 2 and 220.9 with up to six adaptive steps. The llama.cpp fork reached 133.3 with UD-Q6_K_XL. |
| [Paiton · Eliovp-BV/paiton-vllm-plugin](https://github.com/Eliovp-BV/paiton-vllm-plugin) | [Sep 16](https://github.com/Eliovp-BV/paiton-vllm-plugin/blob/e403cbe99a150d8a6fdb030f2373c81fbcd708b7/models/Qwen3.8-MXFP4-DFlash2/benchmarks/2026-09-16-betterbench/README.md) Qwen3.8-27B MXFP4, [Oct 1](https://github.com/Eliovp-BV/paiton-vllm-plugin/blob/e403cbe99a150d8a6fdb030f2373c81fbcd708b7/models/Qwen3.8-MXFP4-DFlash2/benchmarks/2026-10-01-262k/README.md) W3A4 and [Qwen4 r2.4](https://github.com/Eliovp-BV/paiton-vllm-plugin/releases/tag/qwen4-35b-a3b-rocm10-vllm029-20261214-r2.4) | Weighted decode on a single R9700 reached 98.57 tok/s at 8K and 174.3 with W3A4 at 262K. See also the Qwen4 report below. |
| [Saber 26.12.4.1](https://github.com/GGZ14/saber-engine/releases/tag/26.12.4.1) | Qwen4, FITQ v1.0.3 and D-Flash 2 t6. TP=1 on one R9700 at 300 W. | Median 316.9 tok/s on one stream and 656.3 across eight. The release lists dual-card figures separately. |
| [RAD 0.84.0](https://github.com/metaspartan/rad/releases/tag/v0.84.0) | Earlier [0.77.2 single-card cold-prompt tests](https://github.com/metaspartan/rad/blob/e1ae05f22c6759a9f32363cf8162a726ebe2366a/docs/benchmarks.md#amd-radeon-ai-pro-r9700-single-card-32-gb-rocm-gfx1201) disabled cross-request reuse. | For new code with EXL3-INT8 and DFlash2, 0.77.2 reached 398.9 tok/s at 16K and 350.3 at 128K. |
| [TensorFold 1.3.8](https://github.com/ashhart/TensorFold/releases/tag/v1.3.8) | Release notes check Qwen3.8-27B output on Strix Halo. The Flash-Next results above come from a separate 395 test. | See the table below for Qwen4 on an R9700. The project’s multi-GPU runs used a different setup. |
| [Strata 0.2.30](https://github.com/Niko1221/Strata/releases/tag/v0.2.30) | The app ships Qwen4 engine 0.1.79. [zihaomu’s earlier single-card report](https://github.com/Niko1221/Strata/blob/51c71e19b53e8628e2c54809a497d2d75525a7c5/docs/bench-results/2026-10-08-community-r9700-linux/README.md) used experimental 0.1.40.3 with Flash-Next IQ3_S. | Three-run medians at 1K, 4K, 32K and 128K were 101.9, 96.4, 95.6 and 87.6 tok/s respectively. |

## Six engines on one Radeon AI PRO R9700

[Max’s chart from Dec 15, 2026](https://x.com/TheTokenVoyager/status/2132727029955023233) uses one 32 GB R9700 (gfx1201) capped at 210 W on a Ryzen 9 9900X host. Each engine ran alone with Qwen4-35B-A3B, a 256K window and vision enabled. All figures are transcribed from the same published chart. The six underlying BetterBench HTML reports were unavailable. Engine links lead to the projects.

| Engine and version | Weights | Weighted decode¹ | 8 clients total¹ | Prefill¹ | First token p50² | Update gap p99² | Files GiB³ | 256K slots |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| [Paiton r2.4](https://github.com/Eliovp-BV/paiton-vllm-plugin) | W4A8 4-bit FNQ | 320.7 | 711 | 9,377 | 53.9 | 13.6 | 41.5 | 8 |
| [Saber 26.12.4.1](https://github.com/GGZ14/saber-engine) | FITQ v1.0.3 | 301.6 | 575 | 9,694 | 62.8 | 16.6 | 30.9 | 8 |
| [RAD 0.84.0](https://github.com/metaspartan/rad) | UD-Q4_K_XL | 288.9 | 363 | 3,462 | 105.5 | 21.7 | 34.6 | 8 |
| [TensorFold 1.3.8](https://github.com/ashhart/TensorFold) | EXL3 4.36 bpw | 219.1 | 353 | 9,160 | 56.2 | 22.5 | 59.6 | 8 |
| [Radiance 2.9.0](https://codeberg.org/StillDeadcode/radiance) | IQ4R-V4 .rad | 218.5 | 596 | 8,192 | 38.8 | 12.1 | 39.8 | 8 |
| [Strata 0.1.79](https://github.com/Niko1221/Strata) | UD-Q4_K_XL trunk | 110.9 | 109 | 4,157 | 231.6 | 16.9 | 36.7 | 2 |

¹ Speeds are in tok/s. BetterBench 26.12.1.1 used corpus v1.0, 29 prompts across eight categories and seed 42. Single-stream decode used three warm-ups and the median of ten runs per category. Weights were 30% code, 20% reasoning, 15% each for prose and JSON, and 10% each for editing and summarization. Each concurrency level used 48 requests. Strata ran only two at a time. The chart rounds totals to integers. The nominal 64K prefill test used about 47,073 input tokens, two warm-ups and the median of eight runs.

² Latency is in milliseconds. Lower is better. The RAD figure is the p99 interval between streaming updates, as specified in the chart. Quantization, draft models and runtime settings varied.

³ File totals include weights, n-gram / PLE tables, draft models and vision encoders. They exclude KV and prompt caches. Some data can reside in host memory or on disk, so the total cannot predict VRAM usage.

[Paiton’s own 300 W report](https://github.com/Eliovp-BV/paiton-vllm-plugin/blob/e403cbe99a150d8a6fdb030f2373c81fbcd708b7/README.md#qwen4-35b-a3b-head-to-head-on-one-r9700) measured 355 tok/s weighted decode for its 4-bit configuration. The host, power cap and test order differed from the comparison above.
