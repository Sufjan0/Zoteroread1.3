# Zoteroread1.3 · Zotero 右侧侧栏

一个融入 Zotero 阅读器工具栏的右侧 DeepSeek 侧栏：

- 用鼠标选中文字，右侧立即显示 DeepSeek 译文。
- 用 Zotero 自带的图片框选工具框选 PDF 中的图表或示意图，右侧自动给出解读。
- 侧栏采用 Zotero 原生风格的页签和工具栏，拖动中间分隔条即可调整宽度。

> 面向普通用户的使用指南见 [README-使用说明.md](README-使用说明.md)；本文件保留技术特性、开发与打包等说明。
>
> 项目仓库：<https://github.com/Sufjan0/Zoteroread1.3> · 版本发布：<https://github.com/Sufjan0/Zoteroread1.3/releases>

![翻译侧栏预览（浅色）](docs/preview-translate-light.png)

> 本 README 中的预览图使用插件的真实 HTML/CSS 渲染；PDF 和图表内容为界面演示用的示意材料。

## 主要特性

- **像 Zotero 插件一样融入阅读器**
  - 阅读器顶部工具栏新增两个按钮：**Zoteroread1.3 翻译**（`文A` 图标）和**图片解读**（图片图标）。
- 点击翻译按钮会在右侧打开内嵌侧栏；点击图片按钮会直接进入图片框选模式。
  - 侧栏顶部提供 Zotero 风格的“翻译 / 图片解读”页签，右上角有设置和收起按钮。
  - 侧栏收起后，可以通过阅读器工具栏按钮重新打开；下次划词翻译时也会自动打开。
- **划词翻译**
- 在 PDF、EPUB 或网页快照中用鼠标选中文字，译文会自动显示在右侧。
  - 支持流式显示、复制原文/译文、错误重试。
- **图片解读**
  - 点击侧栏的“框选图片”或在阅读器工具栏点击图片按钮，然后用鼠标在 PDF 上框选图表、示意图或照片，松开后自动解读。
  - 也可以直接使用 Zotero 自带的图片标注工具框选；侧栏打开时，插件会在 Zotero 生成图片缓存后自动解读。
  - 支持已存在的图片标注：在图片标注上右键选择 **用 Zoteroread1.3 解读图片**。
  - 可单独选择解读语言和解读重点：通用解读、图表与数据、表格数据、结构 / 流程、文字识别。
  - 会自动读取当前页文字和图注作为上下文，帮助识别图表、表格与专有名词；可在设置页关闭。
- **期刊影响因子**
  - 在侧栏顶部显示当前论文所在期刊的名称和 **JCR 2025 影响因子**，悬停可查看学科、分区、排名及 Web of Science 收录。
  - 在文献列表中，如果已安装并显示 Ethereal Style 的“影响因子”列，本插件会把内置 JCR 2025 数据填入该列；列标题保持不变。
  - 指标数据内置在插件中，查询不会额外请求网络；未匹配到数据的期刊在侧栏显示“影响因子 暂无”，在列表中留空。
  - 预印本、图书等非期刊文献没有期刊影响因子。
- **阅读进度**
  - 在侧栏顶部显示阅读进度条和百分比，随 PDF/EPUB 翻页或滚动实时更新。
  - 文献列表新增“阅读进度”列，按最后一次阅读页 / PDF 总页数显示进度条和百分比；未读 PDF 显示 0%。进度条颜色可在设置页修改。
- **可拉伸布局**
  - 拖动侧栏与 PDF 之间的分隔条调整宽度，双击恢复默认宽度；支持方向键（`←` / `→`，按住 `Shift` 步长更大）和 `Home` / `End`。
  - 侧栏宽度、翻译语言、图片解读语言和解读重点都会被记住。
- **DeepSeek 最新模型**
  - 默认使用当前最新版 **DeepSeek-V4.1-Flash-1214**，API 模型名为 `deepseek-flash`（2026-12-14 更新）。
  - 文字翻译可在设置中切换为旗舰版 `deepseek-v4-pro`。
  - 图片解读固定使用支持图像输入的 `deepseek-flash`。
- **原生视觉风格**：自动适配 Zotero 深浅色主题，沿用 Zotero 的侧栏背景、工具栏、按钮、边框和控件样式。

![图片解读侧栏预览（浅色）](docs/preview-image-light.png)

![图片解读侧栏预览（深色）](docs/preview-image-dark.png)

## 安装

环境要求：

- **Zotero 10.0.x**（本插件针对当前安装的 10.0.10 开发和打包，兼容范围 `10.0` – `10.0.*`）
- 一个可用的 DeepSeek API Key（如果已安装并配置了 Zotero AI Assistant，可以复用它保存的 DeepSeek Key）
- 可访问 DeepSeek API 的网络

安装步骤：

1. 下载安装包 [zotero-deepseek-translate-1.3.3.xpi](https://github.com/Sufjan0/Zoteroread1.3/releases/download/v1.3.3/zotero-deepseek-translate-1.3.3.xpi)。
2. 在 Zotero 中打开 **工具 → 插件**（Tools → Plugins）。
3. 点击插件窗口右上角的齿轮 → **从文件安装插件…**（Install Plugin From File…）。
4. 选择 `zotero-deepseek-translate-1.3.3.xpi`，确认安装并**重启 Zotero**。

也可以在 Zotero 完全退出后，把 XPI 复制到 Zotero 配置目录的 `extensions` 文件夹，再启动 Zotero。如果重启后插件列表中没有出现，请使用上面的“从文件安装插件…”方式。

> 安装失败提示“可能无法与该版本的 Zotero 兼容”通常是因为插件清单缺少 `update_url`。Zotero 9/10 要求 `applications.zotero.update_url` 存在。本插件从 1.0.1 起已经补上该字段，1.3.3 继续保留。

## 配置

1. 打开 Zotero 设置（编辑 → 设置），在左侧选择 **Zoteroread1.3**。也可以点击侧栏右上角的齿轮直接打开。
2. 在 DeepSeek 开放平台创建 API Key：<https://platform.deepseek.com/api_keys>。
3. 填写设置：

| 设置项 | 说明 |
| --- | --- |
| **DeepSeek API Key** | 可选，例如 `sk-...`；留空时会尝试复用 Zotero AI Assistant 中保存的 DeepSeek API Key |
| **API 地址** | 默认 `https://api.deepseek.com`，通常不需要修改 |
| **模型** | 默认 `deepseek-flash`（最新版，支持文本和图片）；可切换 `deepseek-v4-pro`（文字翻译） |
| **默认原文/译文语言** | 新建翻译侧栏时使用；侧栏顶部也可以随时切换 |
| **图片解读上下文** | 默认开启；框选图片时附带当前页文字与图注作为辅助上下文，可在设置页关闭 |

4. 点击 **保存设置**。点 **测试连接** 可以验证 API Key 和 API 地址（使用当前输入，不会自动保存）。

![设置页面预览](docs/preferences-light.png)

如果你使用 Zotero AI Assistant（Deepseek Copilot）并已经填写了 DeepSeek API Key，本插件在自身 Key 留空时会自动复用它，无需重复输入。在设置页填写本插件自己的 Key 后，将优先使用本插件的 Key。如果两处都没有可用 Key，选中文字或触发图片解读时侧栏会显示配置提示；保存 Key 后，等待中的翻译或图片解读会自动重试。

## 使用说明

### 文字翻译

1. 在 Zotero 中打开 PDF / EPUB / 网页快照。
2. 点击阅读器工具栏的 **Zoteroread1.3 翻译** 按钮（或直接选中文字，侧栏会自动打开）。
3. 用鼠标选中文字，译文会出现在右侧“翻译”页签。
4. 顶部可选择原文语言（默认“自动检测”）和译文语言；切换译文语言会立即重新翻译当前文字。
5. 点击“复制”可复制原文或译文。

### 图片解读

1. 在 PDF 阅读器中，点击阅读器工具栏上的**图片按钮**（`图片`图标），或者在右侧侧栏切换到“图片解读”页签并点击 **框选图片**；也可以直接使用 Zotero 自带的图片标注工具。
2. 在 PDF 页面上拖拽框选一张图表、示意图或照片。
3. 松开鼠标后，Zotero 会先保存图片区域标注，再生成图片缓存；插件会在缓存生成后自动把图片发送给 DeepSeek，并在右侧显示解读结果（通常约一两秒）。使用插件按钮或 Zotero 自带图片工具都可以触发，前提是侧栏处于打开状态。
4. 在“图片解读”页签可以单独选择：
   - **解读语言**：中文、英文、日文等 18 种语言。
   - **解读重点**：通用解读、图表与数据、表格数据、结构 / 流程、文字识别。
5. 对已有的图片标注，可以在 PDF 中右键点击该图片标注，选择 **用 Zoteroread1.3 解读图片**。

**注意**：图片解读会发送你在 PDF 中框选出的图片（Zotero 会把它保存为图片标注的缓存图）；若开启了“图片解读上下文”，还会附带当前页的文字和图注。不会发送整篇 PDF。

### 期刊影响因子与阅读进度

- 侧栏顶部显示当前论文所属期刊的名称和 **JCR 2025 影响因子**；将鼠标停在影响因子上，可以查看学科、分区、排名及 Web of Science 收录。
- 同一行右侧显示阅读进度百分比，下方进度条随翻页/滚动更新；悬停可查看当前页和总页数。
- 文献列表新增“阅读进度”列。进度按该文献最后一次阅读页 / PDF 总页数计算；未读 PDF 显示 0%，读取总页数时短暂显示省略号。可直接在列标题上排序。
- 如果已安装 Ethereal Style，并启用了它的“影响因子”列，本插件会把内置的 JCR 2025 影响因子填入该列。即使不启用 Ethereal Style 的影响因子列，本插件仍会在阅读器侧栏显示影响因子。
- 期刊影响因子和进度都来自本地数据或 Zotero 阅读状态，不会为这两个功能额外发起网络请求。

### 调整宽度与收起

- 左右拖动侧栏与阅读器之间的分隔条调整宽度；双击恢复默认宽度。
- 点击侧栏右上角的收起按钮可以隐藏侧栏，让 PDF 占满宽度。
- 再次点击阅读器工具栏中的 Zoteroread1.3 翻译按钮或图片按钮，或者选中新的文字，侧栏会重新打开。

## 数据、隐私与限制

- 文字翻译每次最多发送 8000 个字符；更长的选区会截取前 8000 个字符并给出提示。
- 图片解读会把框选图片的 PNG 数据以 Base64 方式发送到 DeepSeek API；开启“图片解读上下文”时还会附带当前页文字/图注。图片解读固定使用 `deepseek-flash`（当前支持图片输入的模型）。
- 翻译/解读会有 16384 token 的输出上限；如果模型因长度上限停止，界面会提示可能被截断。
- 请求会发送到你在设置中配置的 API 地址；本插件不会上传文献库、PDF 文件、阅读记录或其他本地数据。当前页文字仅在“图片解读上下文”开启时随框选图片发送。
- 期刊影响因子数据（JCR 2025）内置在插件包中，查询完全在本地完成；阅读进度由 Zotero 阅读器状态计算。
- 文献列表的“影响因子”列来自 Ethereal Style；本插件只是在它存在时填充数据，不会新增重复的列。如果 Ethereal Style 被禁用或隐藏了该列，列表不会显示该列数据。
- 列表中的阅读进度按“最后阅读页 / PDF 总页数”估算，不是逐页完成度；首次显示未索引的 PDF 时需要读取页数，可能短暂显示省略号。预印本、图书、非 JCR 收录期刊不会显示期刊影响因子。
- API Key 以明文形式保存在本机 Zotero 首选项中，只用于向你配置的 API 地址发起请求。请不要在共享电脑上保留你的 API Key。
- 翻译会产生 DeepSeek API 费用，具体以 DeepSeek 官方计费为准。
- 如果 PDF 处于只读状态，Zotero 不允许创建图片标注，也就无法框选图片；界面会提示该情况。

![图片解读空状态](docs/preview-image-empty.png)

## 工作原理

插件通过 Zotero 的 bootstrap 机制加载，主要使用以下 Zotero 10 接口：

1. `Zotero.Reader.registerEventListener("renderToolbar", …)`：在阅读器原生工具栏中注入“翻译”和“图片解读”两个按钮。
2. `Zotero.Reader.registerEventListener("renderTextSelectionPopup", …)`：获取鼠标选中的文字并触发翻译。
3. `Zotero.Notifier.registerObserver(…, ["item"], …)`：监听新保存的图片标注（`annotationType = "image"`）。Zotero 保存标注后要过一段时间才写入图片缓存，插件通过 `Zotero.Annotations.hasCacheImage` 等待缓存就绪，再自动发起图片解读。
4. `Zotero.Reader.registerEventListener("createAnnotationContextMenu", …)`：为已有图片标注增加右键菜单项。
5. 在阅读标签的 `tab-content` 中、PDF 浏览器右侧插入侧栏和分隔条，通过限定在 `.ds-translate-*` 下的 CSS 把标签改为横向 flex 布局；不会移动或重新加载 PDF iframe。
6. 使用流式 `fetch` 请求 `{API 地址}/chat/completions`，通过 SSE 增量显示结果。
7. 从 `reader._internalReader._state.primaryViewStats` 读取 `pageIndex` / `pagesCount` 计算阅读进度；从内置的 JCR 2025 数据按 ISSN（优先）或刊名匹配影响因子。
8. 通过 `Zotero.ItemTreeManager.registerColumn` 新增“阅读进度”列；阅读进度取自附件的最后阅读页，PDF 总页数优先从全文索引读取，索引缺失时用 PDFWorker 获取。同时，在 Ethereal Style 注册“影响因子”列后接管它的 `dataProvider`，填入本地 JCR 2025 数据。

文字和图片共用同一个 API 地址和 API Key，但语言设置分别保存：

- 文字翻译：`sourceLang` / `targetLang`
- 图片解读：`imageLang` / `imageFocus`

图片请求的 `messages[1].content` 是标准 OpenAI 兼容内容块数组：

```json
[
  { "type": "text", "text": "…解读要求和目标语言…" },
  {
    "type": "image_url",
    "image_url": {
      "url": "data:image/png;base64,…",
      "detail": "high"
    }
  }
]
```

## 文件结构

```text
zotero-deepseek-translate/
├── manifest.json              插件清单（ID、版本、图标、Zotero 版本范围、update_url）
├── bootstrap.js               Zotero 启动/关闭钩子
├── prefs.js                   默认首选项
├── content/
│   ├── translate.js           主逻辑：侧栏、工具栏按钮、选区监听、图片解读、流式请求
│   ├── panel.css              侧栏样式（页签、工具栏按钮触发区、图片解读、主题）
│   ├── journal-metrics.json   内置 JCR 2025 期刊影响因子数据
│   ├── preferences.xhtml      设置页
│   ├── preferences.js         设置页读写和连接测试
│   ├── preferences.css        设置页样式
│   └── icons/                 插件图标
├── tools/
│   ├── build_xpi.py           打包 XPI
│   ├── build_journal_metrics.py  从 ShowJCR CSV 生成内置影响因子数据
│   └── make_icons.py          生成图标
├── docs/                      界面预览图
└── README.md
```

## 开发与打包

修改源码后重新打包：

```powershell
python tools/build_xpi.py
```

生成文件在上一级 `dist/` 目录：`zotero-deepseek-translate-1.3.3.xpi` 和对应的 SHA-256 文件。

如需更新内置的期刊指标，先把 ShowJCR 的 `JCR2025-UTF8.csv`（或更新年份的同类 CSV）放到本地，然后运行：

```powershell
python tools/build_journal_metrics.py ..\JCR2025-UTF8.csv
python tools/build_xpi.py
```

`build_journal_metrics.py` 会把 CSV 整理为插件使用的 `content/journal-metrics.json`。

## 版本与模型说明

- 插件显示名称：`Zoteroread1.3`（内部扩展 ID 仍为 `zotero-deepseek-translate@dsh.local`，便于保留已有设置和 API Key）
- 插件版本：`1.3.3`
- 1.3.3 新增：文献列表新增“阅读进度”列（按最后一次阅读页 / PDF 总页数计算，可在设置页修改颜色）；把内置 JCR 2025 影响因子填入 Ethereal Style 的“影响因子”列；预印本在阅读器侧栏显示“预印本 · 无影响因子”；期刊匹配支持出版地后缀别名（如 “Plants” 对应 “Plants-Basel”）。
- 1.3.2 修复：图片解读的当前页图注/文字上下文改为优先从 Zotero 的全文缓存按页读取，修复此前上下文始终为空的问题。
- 1.3.1 修复与新增：修复新建图片标注时 Zotero 的图片缓存晚于标注保存、导致插件跳过解读的问题；使用 Zotero 自带的图片标注工具时也会自动切换并解读。新增内置 JCR 2025 期刊影响因子展示（悬停查看学科、分区、排名与 WoS 收录）以及阅读进度条和百分比。
- 1.3.0：插件更名为 Zoteroread1.3；图片解读会读取当前页文字/图注作为上下文（可在设置中关闭），新增“表格数据”解读重点，优化图表、表格、结构流程和 OCR 的提示词，并在首个字符到达时隐藏图片加载提示。图片解读使用更低的随机性，减少凭空补全数据的可能。
- 1.2.10 修复：Zotero 插件沙箱未提供全局 `AbortController`，翻译在发出请求前就抛出异常并让界面一直停在“翻译中”。现在改用 Zotero 主窗口提供的 `AbortController`。
- 1.2.9 改进：翻译诊断改为同步写日志，并补上选区到翻译调用的早期日志和异常捕获，便于定位翻译耗时或卡在何处。
- 1.2.8 改进：翻译侧栏移到阅读器右侧，分隔条拖动方向同步反向；为翻译增加缓存、首个流式字符到达时隐藏加载动画，并记录请求各阶段耗时，用于诊断翻译慢的问题。
- 1.2.7 修复：侧栏模板改用 `DOMParser` 解析，避免在 Zotero 特权文档中用 `innerHTML` 解析时 `<button>`、`<select>` 等控件被过滤、导致语言控件缺失。
- 1.2.6 修复：模板控件映射改用逐层遍历元素树，进一步避免不同 Zotero XML/XUL 文档环境下控件定位失败。
- 1.2.5 修复：侧栏模板控件改为按导入前后的 DOM 树位置映射，避免 Zotero XML/XUL 文档中导入后按 `data-*` 属性查询不到控件，导致 `sourceLang` 等元素缺失、侧栏构造失败。
- 1.2.4 改进：插件启动不再阻塞 Zotero 加载；修复诊断日志写入（配置文件目录下的 `deepseek-translate-debug.log`），便于继续排查侧栏创建问题。
- 1.2.3 修复：侧栏模板改为先在临时 HTML 文档中解析，再导入 Zotero 的 XML/XUL 主窗口，修复模板控件未正确创建导致侧栏仍然无法出现的问题，并移除重复的面板根元素。
- 1.2.2 修复：Zotero 主窗口是 XML/XUL 文档，侧栏模板中的无值 `hidden` 属性会导致 `innerHTML` 解析失败，进而侧栏和阅读器工具栏按钮都无法创建。
- 目标 Zotero：`10.0` – `10.0.*`
- 默认文字模型：`deepseek-flash`（DeepSeek-V4.1-Flash-1214，2026-12-14 更新）
- 可选文字模型：`deepseek-v4-pro`
- 图片解读模型：`deepseek-flash`（当前官方支持图像输入的模型）
- 模型信息来源：DeepSeek 官方文档 <https://api-docs.deepseek.com/updates/>
- 期刊指标：内置 Clarivate JCR 2025 数据，经 [ShowJCR](https://github.com/hitfyd/ShowJCR) 的 JCR CSV 整理；仅作学术参考，请以 Clarivate 官方数据为准。

DeepSeek 可能继续更新模型名称。如果官方以后调整了模型，可在设置页切换已有选项，或修改 `content/translate.js` 中的 `MODELS`、`IMAGE_MODEL` 与 `prefs.js` 默认值后重新打包。

> 关于自动更新：Zotero 要求清单中存在 `applications.zotero.update_url`，否则安装会报“不兼容”。本插件当前通过 GitHub Releases 发布，但尚未配置自动更新清单，因此 `update_url` 仍使用占位地址。它不影响安装、翻译和图片解读，只是不会自动检查新版本。

## 故障排查

- **插件安装失败**：确认选择的是 1.3.3 的 XPI；如果仍提示不兼容，请检查 XPI 是否完整（可对比 [Release v1.3.3](https://github.com/Sufjan0/Zoteroread1.3/releases/tag/v1.3.3) 附件中的 `zotero-deepseek-translate-1.3.3.sha256`），并查看插件清单中的 `update_url` 是否存在。
- **鼠标选中文字没有翻译**：先确认插件已更新到 1.3.3 并完全重启 Zotero；再确认设置页或 Zotero AI Assistant 中有可用的 DeepSeek API Key。若仍无反应，可打开配置文件目录下的 `deepseek-translate-debug.log`，或打开 **工具 → 开发者 → Error Console**，查找包含 `zotero-deepseek-translate` 或 `DeepSeekTranslate` 的红色错误。
- **阅读器工具栏没有出现按钮**：确认插件已启用并重启过 Zotero；打开一篇 PDF 后，工具栏尾部应出现 `文A` 和图片两个图标。
- **右侧侧栏没有出现**：点击阅读器工具栏的 Zoteroread1.3 翻译按钮；若仍没有，请在“帮助 → 调试输出”中查看 `[DeepSeekTranslate]` 相关错误。
- **图片解读没有自动开始**：确认当前是 PDF（不是 EPUB）、PDF 不是只读状态，并且右侧侧栏处于打开状态；Zotero 保存图片标注后约一秒才会写入图片缓存，插件会等待缓存生成后再解读。也可以使用侧栏的“框选图片”或 Zotero 自带的图片标注工具重新框选一次。
- **提示 API Key 无效（HTTP 401）**：检查 API Key 是否完整，在设置页点“测试连接”。
- **提示余额不足（HTTP 402）**：在 DeepSeek 平台充值后重试。
- **图片解读失败而文字翻译正常**：确认当前模型选择为 `deepseek-flash`；如果以后官方将图片能力扩展到其他模型，可调整 `IMAGE_MODEL`。

## 许可

MIT License

内置期刊影响因子数据来自 Clarivate Journal Citation Reports 2025，经 ShowJCR 汇总；相关数据的权利归其原始权利人所有，仅用于学术参考。
