# CatPaw · 影视与网盘 1.1.0

每个来源一个独立明文 JS，订阅只负责集合管理。模块业务源码已内嵌，不再运行时下载参考模块、远程域名监测或 CDN 加密库。

## 导入订阅

```text
https://raw.githubusercontent.com/heberthe/catpaw/refs/heads/main/rex/catpaw.rex
```

「网盘 - 通用配置」已排在第一位；需要网盘账号时先在该模块中保存共用配置。仅订阅主入口设置 CatPaw 图标，由仓库自行托管；单个模块与分区不额外设置图标。

| 顺序 | 模块 | 发布文件 |
| --- | --- | --- |
| 1 | 网盘 - 通用配置 | `modules/catpaw.accounts.js` |
| 2 | 影视 - 爱看机器人 | `modules/catpaw.ikanbot.js` |
| 3 | 影视 - 瓜子 | `modules/catpaw.guazi.js` |
| 4 | 影视 - 荐片 | `modules/catpaw.jianpian.js` |
| 5 | 影视 - 韩剧巴士 | `modules/catpaw.hanju.js` |
| 6 | 网盘 - 盘搜 | `modules/catpaw.pansou.js` |
| 7 | 网盘 - 玩偶 | `modules/catpaw.wogg.js` |
| 8 | 网盘 - 花卷 | `modules/catpaw.huajuan.js` |
| 9 | 网盘 - TG 频道 | `modules/catpaw.tg.js` |
| 10 | 网盘 - 蜗牛 | `modules/catpaw.woniu.js` |

单个 JS 地址：下面的前缀加上表中的发布文件路径。

```text
https://raw.githubusercontent.com/heberthe/catpaw/refs/heads/main/rex/
```

## 源地址修复

- 花卷：切换到可访问的备用域名，适配分类 `/page/1`、搜索路径和 `ydyp_` 移动云盘链接编码。
- 盘搜：使用本地 dist 对应的 PanSou `/api/search` 协议，不再请求旧地址及全盘匿名令牌。
- 玩偶、木偶：保留本地域名候选。只对匿名公开 GET 请求重试，不向备用站点转发 Cookie 或授权头。
- 「影视 - 剧屋」已移除。
- 全盘搜索当前匿名接口返回 HTTP 403；木偶的 dist 候选地址在本次网络环境中未通过 TLS/协议验证。两者暂不进入默认订阅，但保留独立 `catpaw.quanpan.js` / `catpaw.muou.js` 供手动配置、验证，不冒充已恢复可用。

## 压缩与发布边界

- 发布 JS **不加密，不混淆变量名**。只压缩实现代码的空白、注释，保留 `WidgetMetadata`、顶层回调名称及可读的源地址配置。
- 与本地可读构建相比，JS 总体积约减少 18%。原源码与构建工具仅保留在维护者本地，不随分发仓库发布。
- `icons/collection.png` 是唯一的主入口图标；瓜子使用的本地 CryptoJS/JSEncrypt 许可证见 `licenses/`。原模块作者署名保留在元数据中，原业务代码权利归原作者所有。
- 网盘播放可能按业务实现执行转存；账号测试和清理入口应由使用者明确选择。不要把 Cookie、密码或 Token 填进源码或提交 GitHub。
- 底层资源站、网盘 API 和账号状态仍影响可用性；源码本地化不等于所有上游数据服务永远可用。

## 验证

已对压缩发布产物执行元数据、入口、路由与行为测试，并使用抓取的真实公开响应回放验证花卷、盘搜、荐片、韩剧巴士、爱看机器人、玩偶、蜗牛与 TG 解析。没有使用真实账号进行转存或下载视频。

最终播放、账号和原生页面效果仍需在 Rex App 验收。可先在下面的模块测试站粘贴单个 JS 检查，再刷新 App 中的订阅和已安装模块。

```text
https://modules.rexnow.app/
```
