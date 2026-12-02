// 影视 - 瓜子 — CatPaw 独立封装，原业务实现及源地址保持不变。
// 原作版本 1.0.4；参考 https://fwd.uou.qzz.io/widgets/Guazi_TuT.js
var WidgetMetadata = {
  "id": "com.catpaw.guazi",
  "title": "影视 - 瓜子",
  "version": "1.0.0",
  "requiredVersion": "0.0.1",
  "description": "分类/搜索 | t.me/nostremby",
  "author": "CatPaw（原作：宝宝巴士）",
  "detailCacheDuration": 300,
  "modules": [
    {
      "id": "loadHome",
      "title": "首页推荐",
      "functionName": "loadHome",
      "cacheDuration": 600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "loadMovie",
      "title": "电影",
      "functionName": "loadMovie",
      "cacheDuration": 600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        },
        {
          "name": "year",
          "title": "年份",
          "type": "enumeration",
          "value": "0",
          "enumOptions": [
            {
              "title": "全部",
              "value": "0"
            },
            {
              "title": "2026",
              "value": "2026"
            },
            {
              "title": "2025",
              "value": "2025"
            },
            {
              "title": "2024",
              "value": "2024"
            },
            {
              "title": "2023",
              "value": "2023"
            },
            {
              "title": "2022",
              "value": "2022"
            },
            {
              "title": "2021",
              "value": "2021"
            },
            {
              "title": "2020",
              "value": "2020"
            },
            {
              "title": "2019",
              "value": "2019"
            },
            {
              "title": "2018",
              "value": "2018"
            },
            {
              "title": "2017",
              "value": "2017"
            },
            {
              "title": "更早",
              "value": "2004"
            }
          ]
        },
        {
          "name": "area",
          "title": "地区",
          "type": "enumeration",
          "value": "0",
          "enumOptions": [
            {
              "title": "全部",
              "value": "0"
            },
            {
              "title": "大陆",
              "value": "大陆"
            },
            {
              "title": "香港",
              "value": "香港"
            },
            {
              "title": "台湾",
              "value": "台湾"
            },
            {
              "title": "美国",
              "value": "美国"
            },
            {
              "title": "韩国",
              "value": "韩国"
            },
            {
              "title": "日本",
              "value": "日本"
            },
            {
              "title": "英国",
              "value": "英国"
            },
            {
              "title": "法国",
              "value": "法国"
            },
            {
              "title": "泰国",
              "value": "泰国"
            },
            {
              "title": "印度",
              "value": "印度"
            },
            {
              "title": "其他",
              "value": "其他"
            }
          ]
        },
        {
          "name": "sort",
          "title": "排序",
          "type": "enumeration",
          "value": "d_id",
          "enumOptions": [
            {
              "title": "最新",
              "value": "d_id"
            },
            {
              "title": "最热",
              "value": "d_hits"
            },
            {
              "title": "推荐",
              "value": "d_score"
            }
          ]
        }
      ]
    },
    {
      "id": "loadTv",
      "title": "电视剧",
      "functionName": "loadTv",
      "cacheDuration": 600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        },
        {
          "name": "year",
          "title": "年份",
          "type": "enumeration",
          "value": "0",
          "enumOptions": [
            {
              "title": "全部",
              "value": "0"
            },
            {
              "title": "2026",
              "value": "2026"
            },
            {
              "title": "2025",
              "value": "2025"
            },
            {
              "title": "2024",
              "value": "2024"
            },
            {
              "title": "2023",
              "value": "2023"
            },
            {
              "title": "2022",
              "value": "2022"
            },
            {
              "title": "2021",
              "value": "2021"
            },
            {
              "title": "2020",
              "value": "2020"
            },
            {
              "title": "2019",
              "value": "2019"
            },
            {
              "title": "2018",
              "value": "2018"
            },
            {
              "title": "2017",
              "value": "2017"
            },
            {
              "title": "更早",
              "value": "2004"
            }
          ]
        },
        {
          "name": "area",
          "title": "地区",
          "type": "enumeration",
          "value": "0",
          "enumOptions": [
            {
              "title": "全部",
              "value": "0"
            },
            {
              "title": "大陆",
              "value": "大陆"
            },
            {
              "title": "香港",
              "value": "香港"
            },
            {
              "title": "台湾",
              "value": "台湾"
            },
            {
              "title": "美国",
              "value": "美国"
            },
            {
              "title": "韩国",
              "value": "韩国"
            },
            {
              "title": "日本",
              "value": "日本"
            },
            {
              "title": "英国",
              "value": "英国"
            },
            {
              "title": "法国",
              "value": "法国"
            },
            {
              "title": "泰国",
              "value": "泰国"
            },
            {
              "title": "印度",
              "value": "印度"
            },
            {
              "title": "其他",
              "value": "其他"
            }
          ]
        },
        {
          "name": "sort",
          "title": "排序",
          "type": "enumeration",
          "value": "d_id",
          "enumOptions": [
            {
              "title": "最新",
              "value": "d_id"
            },
            {
              "title": "最热",
              "value": "d_hits"
            },
            {
              "title": "推荐",
              "value": "d_score"
            }
          ]
        }
      ]
    },
    {
      "id": "loadVariety",
      "title": "综艺",
      "functionName": "loadVariety",
      "cacheDuration": 600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        },
        {
          "name": "year",
          "title": "年份",
          "type": "enumeration",
          "value": "0",
          "enumOptions": [
            {
              "title": "全部",
              "value": "0"
            },
            {
              "title": "2026",
              "value": "2026"
            },
            {
              "title": "2025",
              "value": "2025"
            },
            {
              "title": "2024",
              "value": "2024"
            },
            {
              "title": "2023",
              "value": "2023"
            },
            {
              "title": "2022",
              "value": "2022"
            },
            {
              "title": "2021",
              "value": "2021"
            },
            {
              "title": "2020",
              "value": "2020"
            },
            {
              "title": "2019",
              "value": "2019"
            },
            {
              "title": "2018",
              "value": "2018"
            },
            {
              "title": "2017",
              "value": "2017"
            },
            {
              "title": "更早",
              "value": "2004"
            }
          ]
        },
        {
          "name": "area",
          "title": "地区",
          "type": "enumeration",
          "value": "0",
          "enumOptions": [
            {
              "title": "全部",
              "value": "0"
            },
            {
              "title": "大陆",
              "value": "大陆"
            },
            {
              "title": "香港",
              "value": "香港"
            },
            {
              "title": "台湾",
              "value": "台湾"
            },
            {
              "title": "美国",
              "value": "美国"
            },
            {
              "title": "韩国",
              "value": "韩国"
            },
            {
              "title": "日本",
              "value": "日本"
            },
            {
              "title": "英国",
              "value": "英国"
            },
            {
              "title": "法国",
              "value": "法国"
            },
            {
              "title": "泰国",
              "value": "泰国"
            },
            {
              "title": "印度",
              "value": "印度"
            },
            {
              "title": "其他",
              "value": "其他"
            }
          ]
        },
        {
          "name": "sort",
          "title": "排序",
          "type": "enumeration",
          "value": "d_id",
          "enumOptions": [
            {
              "title": "最新",
              "value": "d_id"
            },
            {
              "title": "最热",
              "value": "d_hits"
            },
            {
              "title": "推荐",
              "value": "d_score"
            }
          ]
        }
      ]
    },
    {
      "id": "loadAnime",
      "title": "动漫",
      "functionName": "loadAnime",
      "cacheDuration": 600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        },
        {
          "name": "year",
          "title": "年份",
          "type": "enumeration",
          "value": "0",
          "enumOptions": [
            {
              "title": "全部",
              "value": "0"
            },
            {
              "title": "2026",
              "value": "2026"
            },
            {
              "title": "2025",
              "value": "2025"
            },
            {
              "title": "2024",
              "value": "2024"
            },
            {
              "title": "2023",
              "value": "2023"
            },
            {
              "title": "2022",
              "value": "2022"
            },
            {
              "title": "2021",
              "value": "2021"
            },
            {
              "title": "2020",
              "value": "2020"
            },
            {
              "title": "2019",
              "value": "2019"
            },
            {
              "title": "2018",
              "value": "2018"
            },
            {
              "title": "2017",
              "value": "2017"
            },
            {
              "title": "更早",
              "value": "2004"
            }
          ]
        },
        {
          "name": "area",
          "title": "地区",
          "type": "enumeration",
          "value": "0",
          "enumOptions": [
            {
              "title": "全部",
              "value": "0"
            },
            {
              "title": "大陆",
              "value": "大陆"
            },
            {
              "title": "香港",
              "value": "香港"
            },
            {
              "title": "台湾",
              "value": "台湾"
            },
            {
              "title": "美国",
              "value": "美国"
            },
            {
              "title": "韩国",
              "value": "韩国"
            },
            {
              "title": "日本",
              "value": "日本"
            },
            {
              "title": "英国",
              "value": "英国"
            },
            {
              "title": "法国",
              "value": "法国"
            },
            {
              "title": "泰国",
              "value": "泰国"
            },
            {
              "title": "印度",
              "value": "印度"
            },
            {
              "title": "其他",
              "value": "其他"
            }
          ]
        },
        {
          "name": "sort",
          "title": "排序",
          "type": "enumeration",
          "value": "d_id",
          "enumOptions": [
            {
              "title": "最新",
              "value": "d_id"
            },
            {
              "title": "最热",
              "value": "d_hits"
            },
            {
              "title": "推荐",
              "value": "d_score"
            }
          ]
        }
      ]
    },
    {
      "id": "loadShort",
      "title": "短剧",
      "functionName": "loadShort",
      "cacheDuration": 600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        },
        {
          "name": "year",
          "title": "年份",
          "type": "enumeration",
          "value": "0",
          "enumOptions": [
            {
              "title": "全部",
              "value": "0"
            },
            {
              "title": "2026",
              "value": "2026"
            },
            {
              "title": "2025",
              "value": "2025"
            },
            {
              "title": "2024",
              "value": "2024"
            },
            {
              "title": "2023",
              "value": "2023"
            },
            {
              "title": "2022",
              "value": "2022"
            },
            {
              "title": "2021",
              "value": "2021"
            },
            {
              "title": "2020",
              "value": "2020"
            },
            {
              "title": "2019",
              "value": "2019"
            },
            {
              "title": "2018",
              "value": "2018"
            },
            {
              "title": "2017",
              "value": "2017"
            },
            {
              "title": "更早",
              "value": "2004"
            }
          ]
        },
        {
          "name": "area",
          "title": "地区",
          "type": "enumeration",
          "value": "0",
          "enumOptions": [
            {
              "title": "全部",
              "value": "0"
            },
            {
              "title": "大陆",
              "value": "大陆"
            },
            {
              "title": "香港",
              "value": "香港"
            },
            {
              "title": "台湾",
              "value": "台湾"
            },
            {
              "title": "美国",
              "value": "美国"
            },
            {
              "title": "韩国",
              "value": "韩国"
            },
            {
              "title": "日本",
              "value": "日本"
            },
            {
              "title": "英国",
              "value": "英国"
            },
            {
              "title": "法国",
              "value": "法国"
            },
            {
              "title": "泰国",
              "value": "泰国"
            },
            {
              "title": "印度",
              "value": "印度"
            },
            {
              "title": "其他",
              "value": "其他"
            }
          ]
        },
        {
          "name": "sort",
          "title": "排序",
          "type": "enumeration",
          "value": "d_id",
          "enumOptions": [
            {
              "title": "最新",
              "value": "d_id"
            },
            {
              "title": "最热",
              "value": "d_hits"
            },
            {
              "title": "推荐",
              "value": "d_score"
            }
          ]
        }
      ]
    },
    {
      "id": "loadResource",
      "title": "加载播放资源",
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
  "id": "guazi",
  "title": "影视 - 瓜子",
  "url": "https://fwd.uou.qzz.io/widgets/Guazi_TuT.js",
  "upstreamVersion": "1.0.4",
  "callbacks": [
    "loadHome",
    "loadMovie",
    "loadTv",
    "loadVariety",
    "loadAnime",
    "loadShort",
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


async function loadHome(params) { return __cpInvoke("loadHome", params); }
async function loadMovie(params) { return __cpInvoke("loadMovie", params); }
async function loadTv(params) { return __cpInvoke("loadTv", params); }
async function loadVariety(params) { return __cpInvoke("loadVariety", params); }
async function loadAnime(params) { return __cpInvoke("loadAnime", params); }
async function loadShort(params) { return __cpInvoke("loadShort", params); }
async function loadResource(params) { return __cpInvoke("loadResource", params); }
async function search(params) { return __cpInvoke("search", params); }
async function loadDetail(link) { return __cpInvoke("loadDetail", link); }
