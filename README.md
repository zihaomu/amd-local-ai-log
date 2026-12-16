# AMD Local AI Log

[**打开交互年表 · Explore the timeline**](https://zihaomu.github.io/amd-local-ai-log/)　·　[补充记录或纠错](https://github.com/zihaomu/amd-local-ai-log/issues/new)

同一张显卡，去年能跑哪些模型？换个推理后端，速度会差多少？这份中文交互年表把模型发布、软件适配和公开实测放在同一条时间轴上，覆盖 Radeon RX 7900 XTX、RX 9070 XT 和 Ryzen AI Max+ 395。

An independent, Chinese-language timeline of local AI on AMD hardware. Follow model releases, engine updates and benchmark reports, then open each record to inspect the test setup and original source.

[![AMD 本地推理编年史界面预览](年表预览.png)](https://zihaomu.github.io/amd-local-ai-log/)

## 从哪里开始

- **看一遍演变过程**　选择「全部硬件」，点击「导览」，用 40 秒回顾八个节点。可随时暂停，用左右方向键逐项浏览。
- **查一张卡**　选择硬件并拖动月份。点模型或软件名称，查看发布记录和相关实测。
- **核对一组数据**　在「实测档案」搜索 `Qwen4 395`，点击结果查看解码方式、测试条件及原文。

## 怎样读数据

首卷从 2025 年 1 月到 2026 年 12 月 16 日，收录 10 个模型发布节点、23 条软件记录和 12 组实测。数据来自项目发布记录、厂商技术报告和社区测试。本站独立整理，未逐项复测。空白表示缺少收录记录。

年表中的速度以 tok/s 表示。各项测试使用的模型、量化、上下文和解码方式可能不同，请先核对条件。每个详情面板的横条只在该组内比较。

## 本地查看与更新

下载 [index.html](index.html) 后可直接用浏览器打开。网页内嵌了数据、样式和脚本，打开外部来源时需要联网。GitHub Pages 从 `main` 分支根目录发布。

补充记录时，请提供原始链接、日期、硬件型号、模型和软件版本。测速记录请尽量附上量化方式、输入输出长度、解码设置和统计方法，便于其他人复核。
