# dsh-maiyulao-cad

Maiyulao CAD（卖鱼佬看图王）DeepSeek Harness (DSH) 插件：让 DSH 里的 AI 直接读、画、量、转真实 DWG/DXF 图纸，免 AutoCAD、免天正、本地运行图纸不上传。

## 安装

```bash
dsh plugin --profile web add dsh-maiyulao-cad
```

## 工具

- `cad_eval`：用 JS 调用 cad API 看图、画图、算量、转换。
- `cad_cli`：调用 Maiyulao CAD CLI（inspect / measure / render / convert 等）。

底层是纯 Rust 引擎 maiyulao-cad，官网 https://maiyulaocad.com ，仓库 https://github.com/daugf2527/maiyulao-cad ，QQ群 450053762。协议 AGPL-3.0-only。
