// 网盘 - 通用配置 — CatPaw 独立封装，原业务实现及源地址保持不变。
// 原作版本 2.2.11；参考 https://fwd.uou.qzz.io/widgets/DriveAccounts_TuT.js
var WidgetMetadata = {
  "id": "com.catpaw.accounts",
  "title": "网盘 - 通用配置",
  "version": "1.0.0",
  "requiredVersion": "0.0.1",
  "description": "共享网盘配置。光鸭、移动、天翼、迅雷用于全盘搜索和 TG，默认关闭。搜索“保存账号”生效。",
  "author": "CatPaw（原作：balge）",
  "detailCacheDuration": 1800,
  "globalParams": [
    {
      "name": "driveQuarkEnabled",
      "title": "夸克网盘",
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
      "name": "quarkCookie",
      "title": "夸克 Cookie",
      "type": "input",
      "value": "",
      "placeholders": [
        {
          "title": "填写夸克网页登录 Cookie",
          "value": ""
        }
      ]
    },
    {
      "name": "quarkQuality",
      "title": "夸克画质",
      "type": "enumeration",
      "value": "auto",
      "enumOptions": [
        {
          "title": "自动（优先原画）",
          "value": "auto"
        },
        {
          "title": "原画",
          "value": "origin"
        },
        {
          "title": "转码（夸克）",
          "value": "transcode"
        }
      ]
    },
    {
      "name": "driveBaiduEnabled",
      "title": "百度网盘",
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
      "name": "baiduCookie",
      "title": "百度 Cookie",
      "type": "input",
      "value": "",
      "placeholders": [
        {
          "title": "填写百度网页登录 Cookie",
          "value": ""
        }
      ]
    },
    {
      "name": "drive115Enabled",
      "title": "115网盘",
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
      "name": "cookie115",
      "title": "115 Cookie",
      "type": "input",
      "value": "",
      "placeholders": [
        {
          "title": "填写 115 网页登录 Cookie",
          "value": ""
        }
      ]
    },
    {
      "name": "driveGuangyaEnabled",
      "title": "光鸭",
      "type": "enumeration",
      "value": "disabled",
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
      "name": "guangyaRefreshToken",
      "title": "光鸭刷新令牌",
      "type": "input",
      "value": "",
      "placeholders": [
        {
          "title": "填写光鸭 refreshToken，模块自动获取访问令牌并续期",
          "value": ""
        }
      ]
    },
    {
      "name": "driveTianyiEnabled",
      "title": "天翼云盘",
      "type": "enumeration",
      "value": "disabled",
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
      "name": "tianyiCookie",
      "title": "天翼 Cookie",
      "type": "input",
      "value": "",
      "placeholders": [
        {
          "title": "含 JSESSIONID、COOKIE_LOGIN_USER 的 Cookie",
          "value": ""
        }
      ]
    },
    {
      "name": "driveXunleiEnabled",
      "title": "迅雷",
      "type": "enumeration",
      "value": "disabled",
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
      "name": "xunleiAuth",
      "title": "迅雷访问令牌",
      "type": "input",
      "value": "",
      "placeholders": [
        {
          "title": "填写 access_token 或 Authorization；自动识别 Web/App",
          "value": ""
        }
      ]
    },
    {
      "name": "xunleiRefreshToken",
      "title": "迅雷刷新令牌",
      "type": "input",
      "value": "",
      "placeholders": [
        {
          "title": "填写 refresh_token，用于自动续期；可留空",
          "value": ""
        }
      ]
    },
    {
      "name": "xunleiDeviceId",
      "title": "迅雷设备号",
      "type": "input",
      "value": "",
      "placeholders": [
        {
          "title": "填写 device_id；留空优先从令牌读取，否则使用默认设备号",
          "value": ""
        }
      ]
    },
    {
      "name": "driveUcEnabled",
      "title": "UC网盘（免登录）",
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
      "name": "drive123Enabled",
      "title": "123网盘（需登录）",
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
      "name": "pan123Account",
      "title": "123 账号",
      "type": "input",
      "value": "",
      "placeholders": [
        {
          "title": "填写 123 登录手机号或账号",
          "value": ""
        }
      ]
    },
    {
      "name": "pan123Password",
      "title": "123 密码",
      "type": "input",
      "value": "",
      "placeholders": [
        {
          "title": "填写 123 登录密码",
          "value": ""
        }
      ]
    },
    {
      "name": "pan123Auth",
      "title": "123 访问令牌",
      "type": "input",
      "value": "",
      "placeholders": [
        {
          "title": "可选，填写 Bearer token 或登录凭据 JSON",
          "value": ""
        }
      ]
    },
    {
      "name": "driveYidongEnabled",
      "title": "移动网盘（免登录）",
      "type": "enumeration",
      "value": "disabled",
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
      "name": "maxShareCandidates",
      "title": "搜索档位",
      "type": "enumeration",
      "value": "2",
      "enumOptions": [
        {
          "title": "均衡（默认）",
          "value": "2"
        },
        {
          "title": "极速",
          "value": "1"
        },
        {
          "title": "优选",
          "value": "3"
        },
        {
          "title": "全面",
          "value": "5"
        }
      ],
      "description": "每模块最多返回极速 1 份、均衡 2 份、优选 3 份、全面 5 份；候选基础预算为 3、4、6、8，按实际网盘动态分配，每盘至少一个候选并发竞速。"
    },
    {
      "name": "candidateFailureFallback",
      "title": "提取失败候补",
      "type": "enumeration",
      "value": "enabled",
      "enumOptions": [
        {
          "title": "开启（默认）",
          "value": "enabled"
        },
        {
          "title": "关闭",
          "value": "disabled"
        }
      ],
      "description": "某个网盘提取无结果时立即候补 1 次，不等待其他网盘；候补成功计入模块总名额。"
    },
    {
      "name": "indexTimeoutSeconds",
      "title": "资源匹配超时（秒）",
      "type": "input",
      "value": "10",
      "placeholders": [
        {
          "title": "5～30 秒，默认 10",
          "value": ""
        }
      ]
    },
    {
      "name": "resourceCategory",
      "title": "画质分类（仅展示）",
      "type": "enumeration",
      "value": "",
      "enumOptions": [
        {
          "title": "8K",
          "value": "8k"
        },
        {
          "title": "4K",
          "value": "4k"
        },
        {
          "title": "1080P",
          "value": "1080p"
        },
        {
          "title": "其他",
          "value": "other"
        },
        {
          "title": "空（按真实分辨率）",
          "value": ""
        }
      ]
    }
  ],
  "modules": [
    {
      "id": "saveAccounts",
      "title": "保存／更新共享配置",
      "functionName": "saveAccounts",
      "type": "list",
      "cacheDuration": 0,
      "params": []
    },
    {
      "id": "clearTransferData",
      "title": "清除转存数据（含对应回收站）",
      "functionName": "clearTransferData",
      "type": "list",
      "cacheDuration": 0,
      "params": []
    },
    {
      "id": "accountStatus",
      "title": "账号配置状态",
      "functionName": "accountStatus",
      "type": "list",
      "cacheDuration": 0,
      "params": []
    },
    {
      "id": "testDriveConnectionQuark",
      "title": "夸克网盘账号连接测试",
      "functionName": "testDriveConnectionQuark",
      "type": "list",
      "cacheDuration": 0,
      "params": []
    },
    {
      "id": "testDriveConnectionBaidu",
      "title": "百度网盘账号连接测试",
      "functionName": "testDriveConnectionBaidu",
      "type": "list",
      "cacheDuration": 0,
      "params": []
    },
    {
      "id": "testDriveConnection115",
      "title": "115网盘账号连接测试",
      "functionName": "testDriveConnection115",
      "type": "list",
      "cacheDuration": 0,
      "params": []
    },
    {
      "id": "testDriveConnectionGuangya",
      "title": "光鸭网盘账号连接测试",
      "functionName": "testDriveConnectionGuangya",
      "type": "list",
      "cacheDuration": 0,
      "params": []
    },
    {
      "id": "testDriveConnectionTianyi",
      "title": "天翼网盘账号连接测试",
      "functionName": "testDriveConnectionTianyi",
      "type": "list",
      "cacheDuration": 0,
      "params": []
    },
    {
      "id": "testDriveConnectionXunlei",
      "title": "迅雷网盘账号连接测试",
      "functionName": "testDriveConnectionXunlei",
      "type": "list",
      "cacheDuration": 0,
      "params": []
    },
    {
      "id": "testDriveConnectionUc",
      "title": "UC网盘免登录连接检测",
      "functionName": "testDriveConnectionUc",
      "type": "list",
      "cacheDuration": 0,
      "params": []
    },
    {
      "id": "testDriveConnection123",
      "title": "123网盘账号连接测试",
      "functionName": "testDriveConnection123",
      "type": "list",
      "cacheDuration": 0,
      "params": []
    },
    {
      "id": "testDriveConnectionYidong",
      "title": "移动网盘免登录连接检测",
      "functionName": "testDriveConnectionYidong",
      "type": "list",
      "cacheDuration": 0,
      "params": []
    }
  ],
  "search": {
    "id": "search",
    "title": "通用配置",
    "functionName": "accountStatus",
    "params": [
      {
        "name": "keyword",
        "title": "输入“保存账号”保存；其他输入查看状态",
        "type": "input",
        "value": ""
      }
    ]
  }
};

var CatPawUpstream = {
  "id": "accounts",
  "title": "网盘 - 通用配置",
  "url": "https://fwd.uou.qzz.io/widgets/DriveAccounts_TuT.js",
  "upstreamVersion": "2.2.11",
  "callbacks": [
    "saveAccounts",
    "clearTransferData",
    "accountStatus",
    "testDriveConnectionQuark",
    "testDriveConnectionBaidu",
    "testDriveConnection115",
    "testDriveConnectionGuangya",
    "testDriveConnectionTianyi",
    "testDriveConnectionXunlei",
    "testDriveConnectionUc",
    "testDriveConnection123",
    "testDriveConnectionYidong"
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


async function saveAccounts(params) { return __cpInvoke("saveAccounts", params); }
async function clearTransferData(params) { return __cpInvoke("clearTransferData", params); }
async function accountStatus(params) { return __cpInvoke("accountStatus", params); }
async function testDriveConnectionQuark(params) { return __cpInvoke("testDriveConnectionQuark", params); }
async function testDriveConnectionBaidu(params) { return __cpInvoke("testDriveConnectionBaidu", params); }
async function testDriveConnection115(params) { return __cpInvoke("testDriveConnection115", params); }
async function testDriveConnectionGuangya(params) { return __cpInvoke("testDriveConnectionGuangya", params); }
async function testDriveConnectionTianyi(params) { return __cpInvoke("testDriveConnectionTianyi", params); }
async function testDriveConnectionXunlei(params) { return __cpInvoke("testDriveConnectionXunlei", params); }
async function testDriveConnectionUc(params) { return __cpInvoke("testDriveConnectionUc", params); }
async function testDriveConnection123(params) { return __cpInvoke("testDriveConnection123", params); }
async function testDriveConnectionYidong(params) { return __cpInvoke("testDriveConnectionYidong", params); }
