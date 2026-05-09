# 我们整理版 `s01-s19`

这个目录是我们本地整理出来的独立版本，和官方最新版源码目录分开保存。

## 这个目录里有什么

- `site/site-mirror/`: 原始本地镜像站
- `site/site-mirror-readable/`: 第一层格式化可读版
- `site/site-mirror-readable-named/`: 英文注释 + 语义命名版
- `site/site-mirror-readable-named-zh/`: 中文注释 + 语义命名版
- `tools/`: 抓站、整理 chunks、重命名和注释脚本

## 本地启动

先进入这个目录：

```bash
cd /Users/wuche/Desktop/learncc2/organized-learn-claude-code-s01-s19
```

启动本地静态站：

```bash
./start_site.sh
```

默认地址：

- `http://127.0.0.1:8019/zh/s01/`
- `http://127.0.0.1:8019/en/s01/`

## 你该看哪一份

- 想看最接近站点原貌的内容：看 `site/site-mirror/`
- 想看格式化后的 chunks：看 `site/site-mirror-readable/`
- 想靠文件名理解用途：看 `site/site-mirror-readable-named/`
- 想直接看中文注释：看 `site/site-mirror-readable-named-zh/`

## 这个目录的定位

- 这是我们自己的整理成果，覆盖 `s01-s19`
- 适合做阅读、对照、注释整理和结构分析
- 不追求和官方仓库目录结构一致，而是追求“更好读、更好查”
