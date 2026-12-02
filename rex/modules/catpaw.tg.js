// 网盘 - TG频道 — CatPaw 独立封装，原业务实现及源地址保持不变。
// 原作版本 2.2.12；参考 https://fwd.uou.qzz.io/widgets/TGChannels_TuT.js
var WidgetMetadata = {
  "id": "com.catpaw.tg",
  "title": "网盘 - TG频道",
  "version": "1.0.0",
  "requiredVersion": "0.0.1",
  "description": "提取 Telegram 频道影视资源，支持网盘播放。",
  "author": "CatPaw（原作：VLE）",
  "detailCacheDuration": 1800,
  "globalParams": [
    {
      "name": "credentialSource",
      "title": "网盘账号来源",
      "type": "enumeration",
      "value": "shared",
      "enumOptions": [
        {
          "title": "共用账号",
          "value": "shared"
        },
        {
          "title": "仅本模块",
          "value": "local"
        }
      ]
    },
    {
      "name": "quarkCookie",
      "title": "夸克 Cookie",
      "type": "input",
      "placeholders": [
        {
          "title": "填写夸克网页登录 Cookie；共用账号模式下留空使用通用配置；仅本模块模式不回退通用配置。",
          "value": ""
        }
      ],
      "description": "共用账号模式下留空使用通用配置；仅本模块模式不回退通用配置。"
    },
    {
      "name": "baiduCookie",
      "title": "百度 Cookie",
      "type": "input",
      "placeholders": [
        {
          "title": "填写百度网页登录 Cookie；共用账号模式下留空使用通用配置；仅本模块模式不回退通用配置。",
          "value": ""
        }
      ],
      "description": "共用账号模式下留空使用通用配置；仅本模块模式不回退通用配置。"
    },
    {
      "name": "cookie115",
      "title": "115 Cookie",
      "type": "input",
      "placeholders": [
        {
          "title": "填写 115 网页登录 Cookie；共用账号模式下留空使用通用配置；仅本模块模式不回退通用配置。",
          "value": ""
        }
      ],
      "description": "共用账号模式下留空使用通用配置；仅本模块模式不回退通用配置。"
    },
    {
      "name": "channels",
      "title": "TG 频道用户名（逗号分隔）",
      "type": "input",
      "value": "",
      "placeholders": [
        {
          "title": "多个频道用逗号分隔，支持 @频道名、链接、频道名|显示名",
          "value": ""
        }
      ]
    },
    {
      "name": "resultCount",
      "title": "每个频道搜索结果数",
      "type": "enumeration",
      "value": "global",
      "enumOptions": [
        {
          "title": "复用全局档位",
          "value": "global"
        },
        {
          "title": "1 条",
          "value": "1"
        },
        {
          "title": "2 条",
          "value": "2"
        },
        {
          "title": "3 条",
          "value": "3"
        },
        {
          "title": "4 条",
          "value": "4"
        },
        {
          "title": "5 条",
          "value": "5"
        }
      ]
    },
    {
      "name": "multiSource",
      "title": "聚合搜索",
      "type": "enumeration",
      "value": "enabled",
      "enumOptions": [
        {
          "title": "启用",
          "value": "enabled"
        },
        {
          "title": "禁用",
          "value": "disabled"
        }
      ]
    },
    {
      "name": "site",
      "title": "TG 网页域名",
      "type": "input",
      "value": "https://t.me"
    },
    {
      "name": "subtitles",
      "title": "同版本外挂字幕",
      "type": "enumeration",
      "value": "auto",
      "enumOptions": [
        {
          "title": "自动（最多 3 条）",
          "value": "auto"
        },
        {
          "title": "关闭",
          "value": "off"
        }
      ]
    },
    {
      "name": "pan123Account",
      "title": "123 账号（需会员）",
      "type": "input",
      "value": "",
      "placeholders": [
        {
          "title": "填写 123 登录手机号或账号；共用账号模式下123 账号和密码均留空使用通用配置；仅本模块模式不回退通用配置。",
          "value": ""
        }
      ],
      "description": "共用账号模式下123 账号和密码均留空使用通用配置；仅本模块模式不回退通用配置。"
    },
    {
      "name": "pan123Password",
      "title": "123 密码",
      "type": "input",
      "value": "",
      "placeholders": [
        {
          "title": "填写 123 登录密码；共用账号模式下123 账号和密码均留空使用通用配置；仅本模块模式不回退通用配置。",
          "value": ""
        }
      ],
      "description": "共用账号模式下123 账号和密码均留空使用通用配置；仅本模块模式不回退通用配置。"
    },
    {
      "name": "guangyaRefreshToken",
      "title": "光鸭刷新令牌（需会员）",
      "type": "input",
      "value": "",
      "placeholders": [
        {
          "title": "填写光鸭 refreshToken，模块自动获取访问令牌并续期；共用账号模式下光鸭刷新令牌留空使用通用配置；仅本模块模式不回退通用配置。",
          "value": ""
        }
      ],
      "description": "共用账号模式下光鸭刷新令牌留空使用通用配置；仅本模块模式不回退通用配置。"
    }
  ],
  "modules": [
    {
      "id": "channel1",
      "title": "频道 1",
      "functionName": "loadChannel",
      "cacheDuration": 60,
      "params": [
        {
          "name": "channelIndex",
          "title": "频道",
          "type": "constant",
          "value": "1"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "channel2",
      "title": "频道 2",
      "functionName": "loadChannel",
      "cacheDuration": 60,
      "params": [
        {
          "name": "channelIndex",
          "title": "频道",
          "type": "constant",
          "value": "2"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "channel3",
      "title": "频道 3",
      "functionName": "loadChannel",
      "cacheDuration": 60,
      "params": [
        {
          "name": "channelIndex",
          "title": "频道",
          "type": "constant",
          "value": "3"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "channel4",
      "title": "频道 4",
      "functionName": "loadChannel",
      "cacheDuration": 60,
      "params": [
        {
          "name": "channelIndex",
          "title": "频道",
          "type": "constant",
          "value": "4"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "channel5",
      "title": "频道 5",
      "functionName": "loadChannel",
      "cacheDuration": 60,
      "params": [
        {
          "name": "channelIndex",
          "title": "频道",
          "type": "constant",
          "value": "5"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "channel6",
      "title": "频道 6",
      "functionName": "loadChannel",
      "cacheDuration": 60,
      "params": [
        {
          "name": "channelIndex",
          "title": "频道",
          "type": "constant",
          "value": "6"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "channel7",
      "title": "频道 7",
      "functionName": "loadChannel",
      "cacheDuration": 60,
      "params": [
        {
          "name": "channelIndex",
          "title": "频道",
          "type": "constant",
          "value": "7"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "channel8",
      "title": "频道 8",
      "functionName": "loadChannel",
      "cacheDuration": 60,
      "params": [
        {
          "name": "channelIndex",
          "title": "频道",
          "type": "constant",
          "value": "8"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "channel9",
      "title": "频道 9",
      "functionName": "loadChannel",
      "cacheDuration": 60,
      "params": [
        {
          "name": "channelIndex",
          "title": "频道",
          "type": "constant",
          "value": "9"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "channel10",
      "title": "频道 10",
      "functionName": "loadChannel",
      "cacheDuration": 60,
      "params": [
        {
          "name": "channelIndex",
          "title": "频道",
          "type": "constant",
          "value": "10"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "refreshCatalog",
      "title": "刷新网盘目录缓存",
      "functionName": "clearRexCatalogCache",
      "cacheDuration": 0,
      "params": []
    },
    {
      "id": "loadResource",
      "title": "加载资源",
      "functionName": "loadResource",
      "type": "stream",
      "cacheDuration": 0,
      "params": []
    }
  ],
  "search": {
    "id": "search",
    "title": "频道搜索",
    "functionName": "search",
    "params": [
      {
        "name": "keyword",
        "title": "关键词",
        "type": "input"
      },
      {
        "name": "page",
        "title": "页码",
        "type": "page"
      }
    ]
  }
};

var CatPawUpstream = {
  "id": "tg",
  "title": "网盘 - TG频道",
  "url": "https://fwd.uou.qzz.io/widgets/TGChannels_TuT.js",
  "upstreamVersion": "2.2.12",
  "callbacks": [
    "loadChannel",
    "clearRexCatalogCache",
    "loadResource",
    "search",
    "loadDetail"
  ]
};

/* A thin per-source facade. Original URLs, parameters and business logic stay upstream. */
var __cpInstance = null;
var __cpPending = null;
var __cpCacheKey = 'catpaw.wrapper.source.' + CatPawUpstream.id;

async function __cpLoadOriginal() {
  if (__cpInstance) return __cpInstance;
  if (__cpPending) return __cpPending;
  __cpPending = (async function () {
    var cached = Widget.storage.get(__cpCacheKey);
    var code = cached && cached.expires > Date.now() && cached.url === CatPawUpstream.url ? cached.code : '';
    var fresh = !code;
    if (!code) {
      var response = await Widget.http.request({
        url: CatPawUpstream.url, method: 'GET', timeout: 20,
        headers: { Accept: 'text/javascript, application/javascript, text/plain, */*' }
      });
      code = response.data;
    }
    if (typeof code !== 'string' || !code.trim() || code.length > 2 * 1024 * 1024 || /^\s*(?:REXENC|FWENC)/.test(code)) {
      throw new Error(CatPawUpstream.title + ' 原模块不是可运行的明文 JavaScript');
    }
    var exports = CatPawUpstream.callbacks.map(function (name) {
      if (!/^[A-Za-z_$][\w$]*$/.test(name)) throw new Error('原模块回调名无效');
      return JSON.stringify(name) + ': typeof ' + name + ' === "function" ? ' + name + ' : null';
    }).join(',\n');
    // Keep the original WidgetMetadata and all globals in a private lexical scope.
    // The outer, self-owned module ID and its top-level entry points are not overwritten.
    var factory;
    try {
      factory = eval('(function (Widget, console) {\nvar WidgetMetadata;\nvar ' + CatPawUpstream.callbacks.join(', ') + ';\n' + code +
        '\nreturn { metadata: WidgetMetadata, callbacks: {\n' + exports + '\n} };\n})');
    } catch (error) {
      Widget.storage.remove(__cpCacheKey);
      throw new Error(CatPawUpstream.title + ' 原模块加载失败：' + error.message);
    }
    var instance = factory(Widget, console);
    if (!instance || !instance.metadata || !instance.callbacks) throw new Error('原模块未提供有效元数据');
    if (fresh) Widget.storage.set(__cpCacheKey, { url: CatPawUpstream.url, expires: Date.now() + 1800000, code: code });
    __cpInstance = instance;
    return instance;
  })();
  try { return await __cpPending; }
  finally { __cpPending = null; }
}

function __cpRememberParams(params) {
  if (!params || typeof params !== 'object' || Array.isArray(params)) return;
  var names = (WidgetMetadata.globalParams || []).map(function (p) { return p.name; });
  var saved = Widget.storage.get('catpaw.wrapper.params') || {};
  names.forEach(function (name) {
    if (Object.prototype.hasOwnProperty.call(params, name)) saved[name] = String(params[name]);
  });
  Widget.storage.set('catpaw.wrapper.params', saved);
}

function __cpDefaults(declaration, caller) {
  var params = Object.assign({}, caller || {}), saved = Widget.storage.get('catpaw.wrapper.params') || {};
  Object.keys(saved).forEach(function (name) { if (!Object.prototype.hasOwnProperty.call(params, name)) params[name] = saved[name]; });
  (WidgetMetadata.globalParams || []).concat(declaration && declaration.params || []).forEach(function (p) {
    if (Object.prototype.hasOwnProperty.call(params, p.name)) return;
    var conditions = Array.isArray(p.belongTo) ? p.belongTo : p.belongTo ? [p.belongTo] : [];
    if (conditions.some(function (b) { return Array.isArray(b.value) && !b.value.includes(params[b.paramName]); })) return;
    if (p.value != null) params[p.name] = String(p.value);
    else if (p.type === 'enumeration' && p.enumOptions && p.enumOptions.length) params[p.name] = String(p.enumOptions[0].value);
    else if (p.type === 'input') params[p.name] = '';
  });
  return params;
}

async function __cpInvoke(name, argument) {
  var instance = await __cpLoadOriginal(), callback = instance.callbacks[name];
  if (typeof callback !== 'function') {
    if (name === 'loadDetail') return [];
    throw new Error(CatPawUpstream.title + ' 原模块未提供 ' + name + '；请刷新模块版本');
  }
  if (name !== 'loadDetail') {
    __cpRememberParams(argument);
    var declaration = (instance.metadata.modules || []).find(function (m) { return m.functionName === name; });
    if (instance.metadata.search && instance.metadata.search.functionName === name) declaration = instance.metadata.search;
    argument = __cpDefaults(declaration, argument);
  }
  // null/undefined are not valid Rex results. The underlying business logic is otherwise untouched.
  var result = await callback(argument);
  return result == null ? [] : result;
}


async function loadChannel(params) { return __cpInvoke("loadChannel", params); }
async function clearRexCatalogCache(params) { return __cpInvoke("clearRexCatalogCache", params); }
async function loadResource(params) { return __cpInvoke("loadResource", params); }
async function search(params) { return __cpInvoke("search", params); }
async function loadDetail(link) { return __cpInvoke("loadDetail", link); }
