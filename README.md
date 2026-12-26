# OpenRe Lab · 再保险实验室

Compare three reinsurance scenarios on simulated losses.

**[Try online · 在线体验](https://huggingface.co/spaces/shengtenghou4/openre-lab)** · [Download · 离线包](https://github.com/shengtenghou4-star/openre-lab/releases/download/v1.0.0-rc.2/openre-lab-v1.0.0-rc.2.zip) · [Feedback](https://github.com/shengtenghou4-star/openre-lab/issues)

用同一组模拟损失比较成数分保、单次超赔和累计止损。

![OpenRe Lab](preview.jpg)

## 快速开始

解压后用近期桌面版 Edge 或 Chrome 打开 `index.html`，可离线使用。

每个数代表一次损失。输入 1–1000 项，每项介于 0 与 10⁹，限额至少 0.01。蓝条代表分出占比。成数按比例分出，超赔按单次扣减起赔点后封顶，累计止损按累计损失扣减后封顶。表内累计止损按相邻累计分出额的差值列示。

## 适用范围

三种互斥方案分别比较，不叠加。界面四舍五入至两位，CSV 保留浮点结果。独立实现，仅用于教学，未计保费、费用、复效和其他条款。使用合成示例，运行 `python compare.py examples.json` 可复算。

## 数据与统计

主界面可选简体中文、繁體中文、English、日本語、한국어、Español、Français、Deutsch、Português、Русский 和 العربية。浏览器会记住语言选择。

使用统计默认关闭。开启后仅在当前浏览器按 UTC 日汇总近 30 天的打开、主要操作和业务导出次数。开启当次计为一次打开。统计导出的 JSON 只有产品标识、格式版本和三个合计数。停用会清除统计。页面不上传输入或计数。清理浏览器数据、限制本地存储或更改文件路径可能使统计不可用。

## Quick start

Compare three independent alternatives using synthetic data. The aggregate column shows incremental recoveries. Download event-level CSV or run `python compare.py examples.json`. The model excludes premiums, fees and reinstatements. Educational use only.

Open `index.html` offline in a recent desktop browser. Optional usage counts stay in local storage. Disable to erase them. Usage export contains aggregate counts only.

## Rebuild

Run `python build.py` with Python 3.10+ in this directory. The standard library is sufficient. Edit `ui.js`, `style.css` and `locale.txt` in the source folder before rebuilding. The HTML includes all runtime resources.


## License · 许可

[MIT](LICENSE) · v1.0.0-rc.2
