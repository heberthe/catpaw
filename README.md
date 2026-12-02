# CatPaw · 影视与网盘订阅

按 Rex 订阅集合结构管理：**每个来源一个独立 JavaScript 文件**，`rex/catpaw.rex` 只列出模块，不把所有来源塞进一个 JS。

本次仅选择参考订阅中的 **5 个「影视 -」和 8 个「网盘 -」**，不收录 AV、国产、独立短剧等其他分类。

## 导入订阅

```text
https://raw.githubusercontent.com/heberthe/catpaw/refs/heads/main/rex/catpaw.rex
```

| 类型 | 来源 | 独立文件 |
| --- | --- | --- |
| 影视 | 剧屋 | `rex/modules/catpaw.juwu.js` |
| 影视 | 爱看机器人 | `rex/modules/catpaw.ikanbot.js` |
| 影视 | 瓜子 | `rex/modules/catpaw.guazi.js` |
| 影视 | 荐片 | `rex/modules/catpaw.jianpian.js` |
| 影视 | 韩剧巴士 | `rex/modules/catpaw.hanju.js` |
| 网盘 | 全盘搜索 | `rex/modules/catpaw.quanpan.js` |
| 网盘 | 盘搜 | `rex/modules/catpaw.pansou.js` |
| 网盘 | 木偶 | `rex/modules/catpaw.muou.js` |
| 网盘 | 玩偶 | `rex/modules/catpaw.wogg.js` |
| 网盘 | 通用配置 | `rex/modules/catpaw.accounts.js` |
| 网盘 | 花卷 | `rex/modules/catpaw.huajuan.js` |
| 网盘 | TG 频道 | `rex/modules/catpaw.tg.js` |
| 网盘 | 蜗牛 | `rex/modules/catpaw.woniu.js` |

每个 JS 的 raw 地址是下面的前缀加上表中的独立文件路径：

```text
https://raw.githubusercontent.com/heberthe/catpaw/refs/heads/main/
```

## 封装方式与边界

- **只做封装与订阅管理，不重写网站或网盘适配器。** 原模块已有的源地址、分类、列表、搜索、详情、播放资源和账号配置保持原样。
- 每个文件的顶层 `WidgetMetadata` 使用独立自有 ID：`com.catpaw.<来源>`；不会覆盖仓库里已有的加密模块。
- 需要调用入口时，使用 `Widget.http.request` 下载该来源的原 JavaScript，在私有作用域中加载，再转发给原回调；不覆盖封装模块的 ID。原始详情链接原样传递，无跨模块裸 ID 抢占。
- 下载的原源码在该模块的 `Widget.storage` 缓存 30 分钟。缓存会随模块隔离，抓取源码不附带网盘 Cookie。
- 封装代码是明文，**业务代码仍来自参考源**。这不是把原业务源码完整复制到仓库，也不是从加密模块还原源码；如果参考源不可访问、改成加密文件或更改接口，模块仍可能受影响。
- 部分原文件虽未使用 REXENC，仍有混淆；本封装不修改原模块的混淆、到期检查、远程库加载或网盘操作行为。
- **网盘转存、账号测试、缓存清理等动作仍按原实现执行。** 配置账号、选择播放或点击相关入口前，请理解对应原模块行为。不要把 Cookie、密码或 Token 写进仓库。
- 建议先在「网盘 - 通用配置」保存共用账号，再按需在其他模块切换账号来源与站点配置。

## 管理与更新

- `config/upstream-manifests.json`：13 个来源的原地址、最终元数据与下载指纹。
- `src/wrapper-runtime.js`：所有独立封装共用的生成模板；只做加载、缓存与回调转发。
- `scripts/build.mjs`：生成 13 个独立 JS 和订阅文件，无需安装 npm 依赖。
- `scripts/fetch-uou.py`：仅下载选定分类的参考样本到不提交 Git 的 `analysis/upstream/`。
- `scripts/extract-metadata.mjs`：在 Rex skill 的离线隔离运行器中提取原模块最终元数据，处理同一文件多次修改 `WidgetMetadata` 的情况。

```sh
npm run build
npm test
```

测试需要已经安装 `rex-modules` skill，默认查找 `$HOME/.codex/skills/rex-modules`，也可设置 `REX_SKILL_HOME`。未下载参考样本时，会跳过原源码初始化的兼容性测试；其余封装测试不需要联网。

更新参考元数据时，先把订阅清单保存为 `analysis/upstream/uou.widgets.rex`，再执行：

```sh
python3 scripts/fetch-uou.py
node scripts/extract-metadata.mjs
npm run check
```

换 GitHub 仓库或发布目录时设置 `REX_PUBLIC_BASE`：

```sh
REX_PUBLIC_BASE=https://你的发布目录/rex npm run build
```

## 验证

本次 33 项测试通过：13 个独立模块元数据、13 个真实原源码的离线初始化、私有作用域、原参数/链接转发、跨进程源码缓存、缺失回调、加密/无效响应及网络失败。

测试没有用真实账号进行转存或播放。当前本机 DNS 环境被 Rex skill 的公网网络检查阻挡，因此**未声称完成 App 内在线播放验收**。发布后可在模块测试站粘贴单个封装 JS 做检查，再在 Rex App 中导入订阅试用。

```text
https://modules.rexnow.app/
```

## 参考与署名

参考集合：

```text
https://fwd.uou.qzz.io/widgets.rex
```

集合结构参考：

```text
https://raw.githubusercontent.com/Darklessing/catvod/refs/heads/main/rex/Module-collection/luyett.juhe.rex
```

每个 JS 的注释和 `CatPawUpstream` 保留原模块地址及版本，元数据作者栏保留原作者署名。原业务代码的权利与许可归原作者所有；此仓库没有为原代码重新授权。
