// 影视 - 剧屋 — CatPaw 独立封装，原业务实现及源地址保持不变。
// 原作版本 1.2.2；参考 https://fwd.uou.qzz.io/widgets/juwu_TuT.js
var WidgetMetadata = {
  "id": "com.catpaw.juwu",
  "title": "影视 - 剧屋",
  "version": "1.0.0",
  "requiredVersion": "0.0.1",
  "description": "影视聚合 | t.me/nostremby",
  "author": "CatPaw（原作：宝宝巴士）",
  "detailCacheDuration": 300,
  "modules": [
    {
      "id": "latest",
      "title": "最新",
      "functionName": "loadLatest",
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
      "id": "hot",
      "title": "热门",
      "functionName": "loadHot",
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
      "id": "duanju",
      "title": "短剧",
      "functionName": "loadDuanju",
      "cacheDuration": 600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        },
        {
          "name": "by",
          "title": "排序",
          "type": "enumeration",
          "value": "time",
          "enumOptions": [
            {
              "title": "最新",
              "value": "time"
            },
            {
              "title": "最热",
              "value": "hits"
            },
            {
              "title": "评分",
              "value": "score"
            }
          ]
        }
      ]
    },
    {
      "id": "movie",
      "title": "情色电影",
      "functionName": "loadMovie",
      "cacheDuration": 600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        },
        {
          "name": "by",
          "title": "排序",
          "type": "enumeration",
          "value": "time",
          "enumOptions": [
            {
              "title": "最新",
              "value": "time"
            },
            {
              "title": "最热",
              "value": "hits"
            },
            {
              "title": "评分",
              "value": "score"
            }
          ]
        }
      ]
    },
    {
      "id": "loadResource",
      "title": "播放资源",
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
  "id": "juwu",
  "title": "影视 - 剧屋",
  "url": "https://fwd.uou.qzz.io/widgets/juwu_TuT.js",
  "upstreamVersion": "1.2.2",
  "callbacks": [
    "loadLatest",
    "loadHot",
    "loadDuanju",
    "loadMovie",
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


async function loadLatest(params) { return __cpInvoke("loadLatest", params); }
async function loadHot(params) { return __cpInvoke("loadHot", params); }
async function loadDuanju(params) { return __cpInvoke("loadDuanju", params); }
async function loadMovie(params) { return __cpInvoke("loadMovie", params); }
async function loadResource(params) { return __cpInvoke("loadResource", params); }
async function search(params) { return __cpInvoke("search", params); }
async function loadDetail(link) { return __cpInvoke("loadDetail", link); }
