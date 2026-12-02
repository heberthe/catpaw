// 网盘 - 花卷 — CatPaw 独立封装，原业务实现及源地址保持不变。
// 原作版本 2.2.11；参考 https://fwd.uou.qzz.io/widgets/Huajuan_TuT.js
var WidgetMetadata = {
  "id": "com.catpaw.huajuan",
  "title": "网盘 - 花卷",
  "version": "1.0.0",
  "requiredVersion": "0.0.1",
  "description": "影视搜索与网盘播放，支持多版本、媒体标签和外挂字幕。",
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
      "name": "guangyaRefreshToken",
      "title": "光鸭刷新令牌",
      "type": "input",
      "value": "",
      "placeholders": [
        {
          "title": "填写光鸭 refreshToken，模块自动获取访问令牌并续期；留空使用通用光鸭配置；共用账号模式下光鸭三项全部留空使用通用配置；仅本模块模式不回退通用配置。",
          "value": ""
        }
      ],
      "description": "共用账号模式下光鸭三项全部留空使用通用配置；仅本模块模式不回退通用配置。"
    },
    {
      "name": "tianyiCookie",
      "title": "天翼 Cookie",
      "type": "input",
      "value": "",
      "placeholders": [
        {
          "title": "含 JSESSIONID、COOKIE_LOGIN_USER 的 Cookie；共用账号模式下留空使用通用配置；仅本模块模式不回退通用配置。",
          "value": ""
        }
      ],
      "description": "共用账号模式下留空使用通用配置；仅本模块模式不回退通用配置。"
    },
    {
      "name": "site",
      "title": "花卷站点",
      "type": "input",
      "value": "https://www.hjzhencai.top"
    },
    {
      "name": "multiSource",
      "title": "是否启用聚合搜索",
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
    }
  ],
  "modules": [
    {
      "id": "category22",
      "title": "高帧",
      "functionName": "loadCategory",
      "cacheDuration": 120,
      "params": [
        {
          "name": "categoryId",
          "title": "分类",
          "type": "constant",
          "value": "22"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "category1",
      "title": "电影",
      "functionName": "loadCategory",
      "cacheDuration": 120,
      "params": [
        {
          "name": "categoryId",
          "title": "分类",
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
      "id": "category2",
      "title": "剧集",
      "functionName": "loadCategory",
      "cacheDuration": 120,
      "params": [
        {
          "name": "categoryId",
          "title": "分类",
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
      "id": "category3",
      "title": "动漫",
      "functionName": "loadCategory",
      "cacheDuration": 120,
      "params": [
        {
          "name": "categoryId",
          "title": "分类",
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
      "id": "category23",
      "title": "AI短剧",
      "functionName": "loadCategory",
      "cacheDuration": 120,
      "params": [
        {
          "name": "categoryId",
          "title": "分类",
          "type": "constant",
          "value": "23"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "category21",
      "title": "综艺",
      "functionName": "loadCategory",
      "cacheDuration": 120,
      "params": [
        {
          "name": "categoryId",
          "title": "分类",
          "type": "constant",
          "value": "21"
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
      "functionName": "clearHuajuanCache",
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
    "title": "搜索",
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
  "id": "huajuan",
  "title": "网盘 - 花卷",
  "url": "https://fwd.uou.qzz.io/widgets/Huajuan_TuT.js",
  "upstreamVersion": "2.2.11",
  "callbacks": [
    "loadCategory",
    "clearHuajuanCache",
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


async function loadCategory(params) { return __cpInvoke("loadCategory", params); }
async function clearHuajuanCache(params) { return __cpInvoke("clearHuajuanCache", params); }
async function loadResource(params) { return __cpInvoke("loadResource", params); }
async function search(params) { return __cpInvoke("search", params); }
async function loadDetail(link) { return __cpInvoke("loadDetail", link); }
