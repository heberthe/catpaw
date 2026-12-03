/*! 影视 - 韩剧巴士 — CatPaw 1.3.2，本地业务实现。原作：宝宝巴士 | t.me/nostremby。 */
var WidgetMetadata = {
  "id": "com.catpaw.hanju",
  "title": "影视 - 韩剧巴士",
  "version": "1.3.2",
  "requiredVersion": "0.0.1",
  "description": "韩剧 | t.me/nostremby",
  "author": "CatPaw（原作：宝宝巴士 | t.me/nostremby）",
  "detailCacheDuration": 180,
  "modules": [
    {
      "id": "home",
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
      "id": "hj",
      "title": "韩剧",
      "functionName": "loadHj",
      "cacheDuration": 600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        },
        {
          "name": "sub",
          "title": "子类",
          "type": "enumeration",
          "value": "",
          "enumOptions": [
            {
              "title": "全部",
              "value": ""
            },
            {
              "title": "韩国剧",
              "value": "16"
            },
            {
              "title": "国产剧",
              "value": "12"
            },
            {
              "title": "香港剧",
              "value": "13"
            },
            {
              "title": "日本剧",
              "value": "15"
            },
            {
              "title": "欧美剧",
              "value": "17"
            },
            {
              "title": "泰国剧",
              "value": "19"
            }
          ]
        },
        {
          "name": "by",
          "title": "排序",
          "type": "enumeration",
          "value": "",
          "enumOptions": [
            {
              "title": "默认",
              "value": ""
            },
            {
              "title": "最近更新",
              "value": "time"
            },
            {
              "title": "最多播放",
              "value": "hits"
            },
            {
              "title": "最好评",
              "value": "score"
            }
          ]
        }
      ]
    },
    {
      "id": "movie",
      "title": "韩国电影",
      "functionName": "loadMovie",
      "cacheDuration": 600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        },
        {
          "name": "sub",
          "title": "类型",
          "type": "enumeration",
          "value": "",
          "enumOptions": [
            {
              "title": "全部",
              "value": ""
            },
            {
              "title": "剧情片",
              "value": "10"
            },
            {
              "title": "喜剧片",
              "value": "6"
            },
            {
              "title": "动作片",
              "value": "5"
            },
            {
              "title": "爱情片",
              "value": "7"
            },
            {
              "title": "恐怖片",
              "value": "9"
            },
            {
              "title": "科幻片",
              "value": "8"
            },
            {
              "title": "纪录片",
              "value": "22"
            },
            {
              "title": "动画片",
              "value": "33"
            }
          ]
        },
        {
          "name": "by",
          "title": "排序",
          "type": "enumeration",
          "value": "",
          "enumOptions": [
            {
              "title": "默认",
              "value": ""
            },
            {
              "title": "最近更新",
              "value": "time"
            },
            {
              "title": "最多播放",
              "value": "hits"
            },
            {
              "title": "最好评",
              "value": "score"
            }
          ]
        }
      ]
    },
    {
      "id": "zy",
      "title": "综艺",
      "functionName": "loadZy",
      "cacheDuration": 600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        },
        {
          "name": "sub",
          "title": "子类",
          "type": "enumeration",
          "value": "",
          "enumOptions": [
            {
              "title": "全部",
              "value": ""
            },
            {
              "title": "日韩综艺",
              "value": "25"
            },
            {
              "title": "内地综艺",
              "value": "23"
            },
            {
              "title": "港台综艺",
              "value": "24"
            },
            {
              "title": "欧美综艺",
              "value": "26"
            }
          ]
        }
      ]
    },
    {
      "id": "dm",
      "title": "动漫",
      "functionName": "loadDm",
      "cacheDuration": 600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page"
        },
        {
          "name": "sub",
          "title": "子类",
          "type": "enumeration",
          "value": "",
          "enumOptions": [
            {
              "title": "全部",
              "value": ""
            },
            {
              "title": "日韩动漫",
              "value": "30"
            },
            {
              "title": "国产动漫",
              "value": "28"
            },
            {
              "title": "欧美动漫",
              "value": "31"
            }
          ]
        }
      ]
    },
    {
      "id": "ll",
      "title": "理论片",
      "functionName": "loadLl",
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
      "id": "dj",
      "title": "短剧",
      "functionName": "loadDj",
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
  },
  "globalParams": [
    {
      "name": "commonConfigSource",
      "title": "元数据配置来源",
      "type": "enumeration",
      "value": "shared",
      "enumOptions": [
        {
          "title": "使用通用配置的元数据设置（推荐）",
          "value": "shared"
        },
        {
          "title": "仅本模块元数据设置",
          "value": "local"
        }
      ]
    },
    {
      "name": "tmdbMatchMode",
      "title": "搜索 TMDB 匹配",
      "type": "enumeration",
      "value": "fast",
      "enumOptions": [
        {
          "title": "快速（复用关键词缓存）",
          "value": "fast"
        },
        {
          "title": "补充（最多四个额外标题请求）",
          "value": "complete"
        },
        {
          "title": "关闭",
          "value": "off"
        }
      ]
    },
    {
      "name": "language",
      "title": "元数据语言",
      "type": "language"
    },
    {
      "name": "tmdbTransport",
      "title": "元数据请求通道",
      "type": "enumeration",
      "value": "auto",
      "enumOptions": [
        {
          "title": "内置优先（配置 Token 后可自动直连）",
          "value": "auto"
        },
        {
          "title": "仅内置接口",
          "value": "host"
        },
        {
          "title": "官方直连（需要自有只读 Token）",
          "value": "direct"
        }
      ]
    },
    {
      "name": "tmdbReadToken",
      "title": "TMDB 自有只读 Token（可选）",
      "type": "input",
      "value": "",
      "description": "仅在本地设置，只发送至官方 API；不要写入源码或分享配置。"
    },
    {
      "name": "searchTimeout",
      "title": "单次站点搜索超时",
      "type": "enumeration",
      "value": "12",
      "enumOptions": [
        {
          "title": "8 秒",
          "value": "8"
        },
        {
          "title": "12 秒（默认）",
          "value": "12"
        },
        {
          "title": "20 秒",
          "value": "20"
        },
        {
          "title": "30 秒",
          "value": "30"
        }
      ]
    }
  ]
};

var CatPawLocal = {
  "id": "hanju",
  "title": "影视 - 韩剧巴士"
};
var CatPawSite = {
  "primary": "https://www.hanju84.cc",
  "urls": [
    "https://www.hanju84.cc",
    "https://hanju84.cc",
    "https://m.hanju84.cc"
  ],
  "enabled": true
};

var __cpSearchDepth=0,__cpSearchHttpTimeout=12;function __cpOrigin(value){var match=/^(https:\/\/[^\s/?#@]+)\/?$/i.exec(String(value||"").trim());return match?match[1]:""}function __cpSiteCandidates(){return(CatPawSite.urls||[]).map(__cpOrigin).filter(Boolean)}function __cpCurrentSite(params){var candidates=__cpSiteCandidates(),incoming=__cpOrigin(params&&params.site),saved=Widget.storage.get("catpaw.local.site");if(incoming&&!candidates.includes(incoming)){Widget.storage.set("catpaw.local.site",incoming);return incoming}if(params&&Object.prototype.hasOwnProperty.call(params,"site")&&!String(params.site||"").trim()&&saved&&!candidates.includes(saved)){Widget.storage.remove("catpaw.local.site");saved=null}if(saved&&(!incoming||candidates.includes(saved)))return saved;return __cpOrigin(CatPawSite.primary)||incoming||candidates[0]||""}function __cpTextBody(data){var text=typeof data==="string"?data:data&&typeof data.data==="string"?data.data:JSON.stringify(data||"");if(text.charAt(0)==='"'){try{
var parsed=JSON.parse(text);if(typeof parsed==="string")text=parsed}catch(_){}}return text}function __cpTimeout(value){var n=Number(value);if(n>40)n=Math.ceil(n/1e3);if(!Number.isFinite(n)||n<=0)n=20;return Math.max(3,Math.min(n,__cpSearchDepth?__cpSearchHttpTimeout:40))}function __cpMakeWidget(native){var proxy=Object.assign({},native),http=Object.assign({},native.http),known=__cpSiteCandidates();async function request(options){options=Object.assign({},options,{timeout:__cpTimeout(options.timeout)});var url=String(options.url||""),match=/^(https:\/\/[^/?#]+)([\s\S]*)$/.exec(url),headers=options.headers||{},secret=Object.keys(headers).some(function(key){return/^(?:cookie|authorization|proxy-authorization|token|x-token|x-api-key|api-key)$/i.test(key)})||/[?&](?:access_token|token|auth|password|pwd|username|key)=/i.test(url);if(CatPawLocal.id==="guazi"||!match||String(options.method||"GET").toUpperCase()!=="GET"||secret||!known.includes(match[1])||known.length<2)return native.http.request(options)
;var active=__cpCurrentSite(),candidates=Array.from(new Set([active,match[1]].concat(known))).filter(function(x){return known.includes(x)}),last;var dead=Widget.storage.get("catpaw.search.unhealthy")||{},healthy=candidates.filter(function(host){return!dead[host]||dead[host]<Date.now()});if(__cpSearchDepth&&healthy.length)candidates=healthy;async function read(host){var next=Object.assign({},options,{url:host+match[2],headers:Object.assign({},headers)});Object.keys(next.headers).forEach(function(key){if(key.toLowerCase()==="referer"&&known.some(function(h){return String(next.headers[key]).indexOf(h+"/")===0}))next.headers[key]=host+"/"});try{var response=await native.http.request(next),text=__cpTextBody(response.data);if(!text.trim()||/<title>\s*(?:just a moment|403 forbidden)|<(?:script|div)[^>]*(?:id|src)=["'][^"']*cf-chl-/i.test(text))throw new Error("站点无响应或触发访问验证");if(/^\s*<(?:!doctype|html)/i.test(text))response=Object.assign({},response,{data:text});return response}catch(error){last=error
;dead[host]=Date.now()+12e4;Widget.storage.set("catpaw.search.unhealthy",dead);throw error}}if(__cpSearchDepth){var proven=Widget.storage.get("catpaw.local.site");if(proven&&candidates.includes(proven)){try{return await read(proven)}catch(_){candidates=candidates.filter(function(x){return x!==proven})}}if(!candidates.length)throw new Error(CatPawLocal.title+" 搜索站点暂不可用");return new Promise(function(resolve,reject){var remaining=candidates.length,settled=false;candidates.forEach(function(host){read(host).then(function(response){if(settled)return;settled=true;Widget.storage.set("catpaw.local.site",host);delete dead[host];Widget.storage.set("catpaw.search.unhealthy",dead);resolve(response)},function(){if(--remaining===0&&!settled)reject(new Error(CatPawLocal.title+" 搜索域名均失败："+(last&&last.message||"网络错误")))})})})}for(var i=0;i<candidates.length;i++){try{var response=await read(candidates[i]);Widget.storage.set("catpaw.local.site",candidates[i]);return response}catch(error){
console.warn(CatPawLocal.title+" 候选域名不可用："+candidates[i])}}throw new Error(CatPawLocal.title+" 所有本地域名请求失败："+(last&&last.message||"网络错误"))}http.request=request;http.get=function(url,options){return request(Object.assign({},options||{},{url:url,method:"GET"}))};http.post=function(url,data,options){return request(Object.assign({},options||{},{url:url,method:"POST",data:data}))};proxy.http=http;proxy.tmdb={get:function(api,options){return __cpTmdbGet(api,options)}};return proxy}var __cpCommonNamespace="catpaw.drive-accounts.v1",__cpCommonKey="credentials",__cpCommonBackupKey="catpaw.common.config.backup.v1";var __cpCommonCredentialKeys=["quarkCookie","baiduCookie","cookie115","pan123Auth","pan123Account","pan123Password","xunleiAuth","xunleiRefreshToken","xunleiDeviceId","guangyaAuth","guangyaRefreshToken","guangyaDeviceId","tianyiCookie","tmdbReadToken"];var __cpCommonMetaKeys=["tmdbTransport","tmdbReadToken","tmdbMatchMode","language","searchTimeout"]
;var __cpCommonDriveKeys=["driveQuarkEnabled","driveBaiduEnabled","driveUcEnabled","drive115Enabled","drive123Enabled","driveXunleiEnabled","driveGuangyaEnabled","driveYidongEnabled","driveTianyiEnabled","candidateFailureFallback"];var __cpCommonKeys=Array.from(new Set(__cpCommonCredentialKeys.concat(__cpCommonDriveKeys,__cpCommonMetaKeys,["quarkQuality","resourceCategory","maxShareCandidates","indexTimeoutSeconds","subtitles"])));var __cpCommonSaveInput=null;function __cpParseCommon(value){try{if(typeof value==="string")value=JSON.parse(value)}catch(_){return null}if(!value||value.schemaVersion!==1||!Number.isSafeInteger(value.revision)||value.revision<1)return null;var out={schemaVersion:1,revision:value.revision,quarkCookie:"",baiduCookie:"",cookie115:"",xunleiAuth:"",guangyaAuth:"",tianyiCookie:"",pan123Auth:""};for(var i=0;i<__cpCommonKeys.length;i++){var key=__cpCommonKeys[i];if(value[key]!==undefined){if(typeof value[key]!=="string"||/[\x00-\x1f\x7f]/.test(value[key]))return null;out[key]=value[key]}}
["quarkCookie","baiduCookie","cookie115","xunleiAuth","guangyaAuth","tianyiCookie","pan123Auth"].forEach(function(key){if(out[key]===undefined)out[key]=""});return out}function __cpStoredCommon(){return __cpParseCommon(Widget.storage.get(__cpCommonBackupKey))}function __cpLegacyOwnerCommon(){if(CatPawLocal.id!=="accounts")return null;var found=false,value={schemaVersion:1,revision:1};__cpCommonKeys.forEach(function(key){var saved=Widget.storage.get("accounts:"+key);if(typeof saved==="string"){value[key]=saved;found=true}});return found?__cpParseCommon(value):null}function __cpPublishCommon(value){if(!Widget.sharedCache||typeof Widget.sharedCache.set!=="function"||typeof Widget.sharedCache.get!=="function")throw new Error("当前客户端不支持共享配置；持久化副本仍保留，请更新客户端后重试");var raw=JSON.stringify(value);Widget.sharedCache.set(__cpCommonNamespace,__cpCommonKey,raw);var actual=__cpParseCommon(Widget.sharedCache.get(__cpCommonNamespace,__cpCommonKey))
;if(!actual||JSON.stringify(actual)!==raw)throw new Error("通用配置共享写入校验失败；持久化副本仍保留")}function __cpReadCommon(){if(CatPawLocal.id==="accounts"&&typeof __cpRestoreTmdbCompatibility==="function")__cpRestoreTmdbCompatibility();var shared=null;try{shared=__cpParseCommon(Widget.sharedCache&&Widget.sharedCache.get(__cpCommonNamespace,__cpCommonKey))}catch(_){}if(CatPawLocal.id!=="accounts")return shared;var backup=__cpStoredCommon()||__cpLegacyOwnerCommon();var chosen=!shared||backup&&backup.revision>shared.revision?backup:shared;if(!chosen)return null;Widget.storage.set(__cpCommonBackupKey,JSON.stringify(chosen));if(!shared||chosen.revision!==shared.revision)__cpPublishCommon(chosen);return chosen}function __cpWriteCommon(next){var value=__cpParseCommon(next);if(!value)throw new Error("通用配置格式无效");var enums={tmdbTransport:["auto","host","direct"],tmdbMatchMode:["fast","complete","off"],searchTimeout:["8","12","20","30"],subtitles:["auto","off"]};Object.keys(enums).forEach(function(key){
if(value[key]!==undefined&&!enums[key].includes(value[key]))throw new Error("通用配置选项无效："+key)});if(CatPawLocal.id!=="accounts")throw new Error("只有通用配置模块可以保存共用配置");Widget.storage.set(__cpCommonBackupKey,JSON.stringify(value));__cpPublishCommon(value);return value}function __cpCloudModule(){return["quanpan","pansou","muou","wogg","huajuan","tg","woniu"].includes(CatPawLocal.id)}function __cpCommonMode(params){return String(params&&params.commonConfigSource||"shared")}function __cpApplyCommonParams(params){if(CatPawLocal.id==="accounts")return params;var shared=__cpReadCommon();if(!shared)return params;var out=Object.assign({},params),keys=__cpCommonMode(params)==="local"?[]:__cpCommonMetaKeys.slice();if(__cpCloudModule()&&String(params.credentialSource||"shared")!=="local")keys=keys.concat(__cpCommonKeys.filter(function(key){return!__cpCommonMetaKeys.includes(key)}));keys.forEach(function(key){if(shared[key]!==undefined)out[key]=shared[key]})
;if(__cpCloudModule()&&String(params.credentialSource||"shared")!=="local"&&shared.quarkQuality!==undefined)out.quality=shared.quarkQuality;return out}function __cpAccountSaveParams(params){var old=__cpReadCommon()||{},out=Object.assign({},params);__cpCommonCredentialKeys.forEach(function(key){if(typeof out[key]==="string"&&!out[key].trim()&&typeof old[key]==="string")out[key]=old[key]});var primaryGroups={pan123Auth:["pan123Account","pan123Password"],xunleiAuth:["xunleiRefreshToken","xunleiDeviceId"],guangyaAuth:["guangyaRefreshToken","guangyaDeviceId"]};Object.keys(primaryGroups).forEach(function(key){if(typeof params[key]==="string"&&params[key].trim()&&params[key].trim()!==String(old[key]||"").trim())primaryGroups[key].forEach(function(aux){if(typeof params[aux]!=="string"||!params[aux].trim())out[aux]=""})});var clear=String(params.clearCredential||"none"),groups={quark:["quarkCookie"],baidu:["baiduCookie"],115:["cookie115"],123:["pan123Auth","pan123Account","pan123Password"],
xunlei:["xunleiAuth","xunleiRefreshToken","xunleiDeviceId"],guangya:["guangyaAuth","guangyaRefreshToken","guangyaDeviceId"],tianyi:["tianyiCookie"],tmdb:["tmdbReadToken"]};if(clear!=="none"&&!groups[clear])throw new Error("清空账号选项无效");(groups[clear]||[]).forEach(function(key){out[key]=""});return out}function __cpCommonReport(){var value=__cpReadCommon();return[{id:"common-config-state",type:"url",title:value?"通用配置已加载":"尚未保存通用配置",subtitle:value?"配置修订 "+value.revision+" · 持久化副本与共享读取已校验":"请填写后点击保存／更新共享配置",description:"共享模式下各源使用这里的配置；版本号和发布 URL 不作为配置键。",link:"catpawdiag:"+encodeURIComponent(JSON.stringify({id:"common-config-state",title:value?"通用配置已加载":"尚未保存通用配置",description:value?"配置修订 "+value.revision:"未配置"}))}]}function __cpRememberOwnerParams(value){var saved={};(WidgetMetadata.globalParams||[]).forEach(function(param){if(Object.prototype.hasOwnProperty.call(value,param.name))saved[param.name]=String(value[param.name])});saved.clearCredential="none";Widget.storage.set("catpaw.wrapper.params",saved)}
var __cpTmdbTransportNamespace="catpaw.tmdb.transport.v1";function __cpTmdbSettings(){var saved=__cpApplyCommonParams(Widget.storage.get("catpaw.wrapper.params")||{});var mode=String(saved.tmdbTransport||"auto");return{mode:["auto","host","direct"].includes(mode)?mode:"auto",token:String(saved.tmdbReadToken||"").trim().replace(/^Bearer\s+/i,"")}}function __cpTmdbStateGet(key){var cache=Widget.sharedCache;return cache?cache.get(__cpTmdbTransportNamespace,key):Widget.storage.get(__cpTmdbTransportNamespace+":"+key)}function __cpTmdbStateSet(key,value){var cache=Widget.sharedCache;if(cache)cache.set(__cpTmdbTransportNamespace,key,value);else Widget.storage.set(__cpTmdbTransportNamespace+":"+key,value)}function __cpTmdbEndpointKey(api){return"host.endpoint:"+String(api).replace(/\/\d+(?=\/|$)/g,"/:id")}function __cpTmdbFailure(channel,api,error,quiet){var text=String(error&&error.message||error||""),status=/\b(401|403|404|429|5\d\d)\b/.exec(text),code=status?Number(status[1]):0
;var key=channel==="host"&&code===403?__cpTmdbEndpointKey(api):channel,previous=__cpTmdbStateGet(key),ttl=code===401||code===403?120:code===429?30:10;if(code!==404)__cpTmdbStateSet(key,{expires:Date.now()+ttl*1e3,status:code,api:api});var label=channel==="host"?"内置 TMDB 通道":"TMDB 官方直连",message=label+(code?" HTTP "+code:" 请求失败");if(!quiet&&(!previous||previous.expires<=Date.now()))console.warn(message+"（"+api+"）；不阻断站点结果与原生片名资源搜索。");var failure=new Error(message);failure.code="CP_TMDB_TRANSPORT";failure.status=code;failure.channel=channel;failure.api=api;return failure}function __cpNativeTmdbParams(params){var out={};Object.keys(params||{}).forEach(function(key){var value=params[key];if(value==null)return;out[key]=typeof value==="number"||typeof value==="boolean"?String(value):value});return out}function __cpRawTmdbGet(api,options){if(!Widget.tmdb||typeof Widget.tmdb.get!=="function")throw new Error("宿主未提供 TMDB 接口");return Widget.tmdb.get(api,{params:options&&options.params||{}})}
async function __cpTmdbGet(api,options){api=String(api||"").replace(/^\//,"");if(!/^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/.test(api))throw new Error("TMDB 路径必须是相对 API 路径");options=options||{};var settings=__cpTmdbSettings(),mode=["auto","host","direct"].includes(settings.mode)?settings.mode:"auto",hostError;if(options._cpNativeOnly&&mode==="auto")mode="host";if(options._cpForceDirect&&mode==="auto"&&settings.token)mode="direct";if(mode!=="direct"){var state=__cpTmdbStateGet("host");if(state&&state.status===403){__cpTmdbStateSet("host",null);state=null}if(!state||state.expires<=Date.now()){var searchState=api.indexOf("search/")===0?__cpTmdbStateGet("host.search"):null;var endpointState=__cpTmdbStateGet(__cpTmdbEndpointKey(api));state=searchState&&searchState.expires>Date.now()?searchState:endpointState}if(state&&state.expires>Date.now()){hostError=new Error("内置 TMDB 通道冷却中"+(state.status?"（HTTP "+state.status+"）":""));hostError.code="CP_TMDB_TRANSPORT";hostError.status=state.status;hostError.channel="host"
;hostError.api=api}else{try{if(!Widget.tmdb||typeof Widget.tmdb.get!=="function")throw new Error("宿主未提供 TMDB 接口");var body=await __cpRawTmdbGet(api,{params:options._cpKeepNativeTypes?options.params:__cpNativeTmdbParams(options.params)});__cpTmdbStateSet("host",null);if(api.indexOf("search/")===0)__cpTmdbStateSet("search.failure.notice",null);return body}catch(error){hostError=__cpTmdbFailure("host",api,error,options._cpQuiet)}}if(mode==="host"||!settings.token)throw hostError}if(!settings.token)throw new Error("官方直连需要在本地配置 TMDB API Read Access Token");if(!/^[A-Za-z0-9._~=-]{20,4096}$/.test(settings.token))throw new Error("TMDB 只读 Token 格式无效；不要填写 API Key 或包含空格的内容");var channel="direct:"+__cpHash(settings.token),directState=__cpTmdbStateGet(channel);if(directState&&directState.expires>Date.now()){var cooling=new Error("TMDB 官方直连冷却中"+(directState.status?"（HTTP "+directState.status+"）":""));cooling.code="CP_TMDB_TRANSPORT";cooling.status=directState.status;cooling.channel=channel;cooling.api=api;throw cooling}
try{var params={};Object.keys(options.params||{}).forEach(function(key){if(!/^(?:api_key|access_token|token|authorization)$/i.test(key))params[key]=options.params[key]});var response=await Widget.http.request({url:"https://api.themoviedb.org/3/"+api,method:"GET",params:params,timeout:8,allow_redirects:false,headers:{Accept:"application/json",Authorization:"Bearer "+settings.token}});if(!response||response.statusCode<200||response.statusCode>=300)throw new Error("HTTP "+(response&&response.statusCode||0));var data=response.data;if(typeof data==="string")data=JSON.parse(data);if(!data||typeof data!=="object"||data.success===false)throw new Error("TMDB 响应无效");__cpTmdbStateSet(channel,null);if(api.indexOf("search/")===0)__cpTmdbStateSet("search.failure.notice",null);return data}catch(error){throw __cpTmdbFailure(channel,api,error,options._cpQuiet)}}function __cpProviderParams(params){if(!params||typeof params!=="object"||Array.isArray(params)||CatPawLocal.id==="accounts")return params
;var clean=Object.assign({},params);delete clean.tmdbReadToken;delete clean.tmdbTransport;delete clean.commonConfigSource;delete clean.clearCredential;return clean}function __cpReadSearchProfile(value){if(typeof value==="string"){try{value=JSON.parse(value)}catch(_){value=null}}return value&&["multi","strings","typed"].includes(value.style)&&value.expires>Date.now()?value:null}function __cpTmdbCompatibility(){var shared=__cpReadSearchProfile(__cpTmdbStateGet("search.compat")),local=__cpReadSearchProfile(Widget.storage.get("catpaw.tmdb.search.compat.v1"));var value=!shared||local&&local.checkedAt>shared.checkedAt?local:shared;if(value){Widget.storage.set("catpaw.tmdb.search.compat.v1",JSON.stringify(value));if(!shared||value.checkedAt>shared.checkedAt)__cpTmdbStateSet("search.compat",value)}return value}function __cpRestoreTmdbCompatibility(){__cpTmdbCompatibility()}function __cpStoreSearchProfile(style){var value={schemaVersion:2,style:style,checkedAt:Date.now(),expires:Date.now()+7*864e5}
;Widget.storage.set("catpaw.tmdb.search.compat.v1",JSON.stringify(value));__cpTmdbStateSet("search.compat",value);return value}function __cpRecordTmdbCompatibility(successes){var style=successes[6]?"strings":successes[5]?"multi":successes[3]&&successes[4]?"typed":null;if(style){__cpStoreSearchProfile(style);__cpTmdbStateSet("host",null);__cpTmdbStateSet("host.search",null)}else{Widget.storage.set("catpaw.tmdb.search.compat.v1",null);__cpTmdbStateSet("search.compat",null)}var apis=["movie/popular","movie/popular","movie/popular","search/movie","search/tv","search/multi","search/multi"];successes.forEach(function(ok,i){if(ok)__cpTmdbStateSet(__cpTmdbEndpointKey(apis[i]),null)});return style}function __cpSearchFailure(error,exhausted){if(exhausted&&error.status===403)__cpTmdbStateSet("host.search",{expires:Date.now()+12e4,status:403,searchExhausted:true});var key="search.failure.notice",previous=__cpTmdbStateGet(key),ttl=error.status===401||error.status===403?120:10;if(!previous||previous.expires<=Date.now()){
console.warn(error.message+(exhausted?"（综合、电影和剧集搜索均失败）":"")+"；保留站点结果。");__cpTmdbStateSet(key,{expires:Date.now()+ttl*1e3})}throw error}async function __cpTypedSearchBody(query,language,rawTypes){var results=await Promise.all(["movie","tv"].map(async function(type){try{var data=await __cpTmdbGet("search/"+type,{params:{query:query,language:language,page:rawTypes?1:"1"},_cpKeepNativeTypes:rawTypes,_cpQuiet:true,_cpNativeOnly:true});if(!data||!Array.isArray(data.results))throw new Error("TMDB "+type+" results 缺失");return{rows:data.results.map(function(row){return Object.assign({},row,{media_type:type})})}}catch(error){return{error:error}}}));var available=results.filter(function(x){return x.rows});if(!available.length){var error=results[0].error;if(results.every(function(x){return x.error&&x.error.status===403}))error.searchExhausted=true;throw error}return{results:available.reduce(function(rows,x){return rows.concat(x.rows)},[])}}async function __cpFinishSearchFailure(error,exhausted,query,language,settings){
if(exhausted&&error.status===403)__cpTmdbStateSet("host.search",{expires:Date.now()+12e4,status:403,searchExhausted:true});if(settings.mode==="auto"&&settings.token){try{return await __cpTmdbGet("search/multi",{params:{query:query,language:language,page:1,include_adult:false},_cpForceDirect:true,_cpQuiet:true})}catch(direct){return __cpSearchFailure(direct,false)}}return __cpSearchFailure(error,exhausted)}async function __cpTmdbSearchBody(query,language){var settings=__cpTmdbSettings(),profile=__cpTmdbCompatibility(),style=settings.mode==="direct"?"multi":profile&&profile.style||"strings";var legacy=profile&&profile.schemaVersion!==2;if(style==="typed"){try{return await __cpTypedSearchBody(query,language,!!legacy)}catch(error){return __cpFinishSearchFailure(error,!!error.searchExhausted,query,language,settings)}}var rawTypes=style==="multi",params={query:query,language:language,page:rawTypes?1:"1"};if(rawTypes)params.include_adult=false;else if(legacy)params.include_adult="false";try{
return await __cpTmdbGet("search/multi",{params:params,_cpKeepNativeTypes:rawTypes,_cpQuiet:true,_cpNativeOnly:settings.mode!=="direct"})}catch(error){if(error.channel==="host"&&error.status===403){try{var typed=await __cpTypedSearchBody(query,language,false);__cpStoreSearchProfile("typed");console.log("内置综合搜索被拒绝，已采用电影／剧集字符串参数搜索；未冒用官方模块身份。");return typed}catch(fallback){return __cpFinishSearchFailure(fallback,!!fallback.searchExhausted,query,language,settings)}}return __cpFinishSearchFailure(error,false,query,language,settings)}}var __cpMetaNamespace="catpaw.tmdb.search.v2",__cpMetaPending={};var __cpMetaPrefix="catpawtmdb:"+CatPawLocal.id+":";function __cpHash(text){var value=2166136261;for(var i=0;i<String(text).length;i++){value^=String(text).charCodeAt(i);value=Math.imul(value,16777619)}return(value>>>0).toString(16)}function __cpCacheGet(key){var value=Widget.storage.get("catpaw.cache:"+key);return value&&value.expires>Date.now()?value.value:undefined}function __cpCachePut(key,value,ttl){
Widget.storage.set("catpaw.cache:"+key,{expires:Date.now()+ttl*1e3,value:value});var keys=Widget.storage.keys().filter(function(k){return k.indexOf("catpaw.cache:")===0});if(keys.length>64){keys.sort(function(a,b){return(Widget.storage.get(a).expires||0)-(Widget.storage.get(b).expires||0)});keys.slice(0,keys.length-64).forEach(function(k){Widget.storage.remove(k)})}}function __cpChineseNumber(text){if(/^\d+$/.test(text))return Number(text);var digits={"一":1,"二":2,"两":2,"三":3,"四":4,"五":5,"六":6,"七":7,"八":8,"九":9};if(text==="十")return 10;if(text.indexOf("十")>=0){var p=text.split("十");return(digits[p[0]]||1)*10+(digits[p[1]]||0)}return digits[text]||null}function __cpEpisodeIdentity(text){text=String(text||"");var pair=/\bS(\d{1,2})[ ._-]*E(?:P)?[ ._-]*(\d{1,3})(?:\D|$)/i.exec(text),season=/第\s*([一二两三四五六七八九十\d]+)\s*季|\b(?:Season|S)\s*(\d{1,2})(?:\b|E\d)/i.exec(text);var ep=/第\s*(\d{1,3})\s*[集话]|\bE(?:P)?[ ._-]*(\d{1,3})(?:\D|$)/i.exec(text);return{
season:pair?Number(pair[1]):season?__cpChineseNumber(season[1]||season[2]):null,episode:pair?Number(pair[2]):ep?Number(ep[1]||ep[2]):/^\s*\d{1,3}\s*$/.test(text)?Number(text):null}}function __cpTitleInfo(item){var raw=String(item.title||item.name||"").trim(),identity=__cpEpisodeIdentity(raw),date=String(item.releaseDate||""),year=/^((?:19|20)\d{2})/.exec(date)||/(?:^|[\s([（【._-])((?:19|20)\d{2})(?=$|[\s)\]）】._-])/.exec(raw);var text=raw.replace(/^(?:名称|片名)\s*[:：]\s*/,"");if(text.normalize)text=text.normalize("NFKC");text=text.split(/\n/)[0].replace(/https?:\/\/\S+/g,"");text=text.replace(/[\[【(（]([^\]】)）]*)[\]】)）]/g,function(all,inside){return/^(?:(?:19|20)\d{2}|(?:4k|8k|1080p|2160p|720p|hdr|dv|h\.?26[45]|hevc|aac|ddp|bluray|web[ ._-]?dl|国语|中字|双语|国粤|更新|完结|全集|全\d+集|第[一二三四五六七八九十\d]+季)[\s\S]*)$/i.test(inside.trim())?" ":all});text=text.replace(/(?:第\s*[一二两三四五六七八九十\d]+\s*季|\bSeason\s*\d+\b|\bS\d{1,2}(?:[ ._-]*E\d{1,3})?\b)/gi," ")
;text=text.replace(/(?:[ ._-]+(?:19|20)\d{2}|[ ._-]+(?:2160p|1080p|720p|4k|8k|bluray|web[ ._-]?dl|hdr10?|hevc|h\.?26[45])\b|\s+(?:更新至|全\d+集|完结|全集|国语中字|国粤双语|中文字幕))[\s\S]*$/i,"");text=text.replace(/第\s*\d+\s*[集话].*$/,"").replace(/[._]+/g," ").replace(/[\s-]+$/,"").replace(/\s+/g," ").trim();var unsafe=raw==="未命名资源（来源未提供标题）"||/合集|合辑|电影[\s\S]*打包|多部|1\s*[-~至]\s*\d+\s*(?:部|季)/.test(raw);return{raw:raw,title:text,key:__cpNormalizeTitle(text),year:year?Number(year[1]):null,season:identity.season,unsafe:unsafe}}function __cpNormalizeTitle(text){text=String(text||"");if(text.normalize)text=text.normalize("NFKC");return text.toLowerCase().replace(/[\s\p{P}\p{S}]+/gu,"")}function __cpPickTmdb(item,rows){var title=__cpTitleInfo(item);if(title.unsafe||!title.key)return null;var unique={};(rows||[]).forEach(function(row){var type=row.media_type||(row.title?"movie":row.name?"tv":""),id=Number(row.id);if(!["movie","tv"].includes(type)||!Number.isSafeInteger(id)||id<=0)return;if(title.season&&type!=="tv")return
;var names=[row.title,row.name,row.original_title,row.original_name].concat(row._cpAliases||[]).filter(Boolean).map(__cpNormalizeTitle);if(!names.includes(title.key))return;var year=Number(String(row.release_date||row.first_air_date||"").slice(0,4));if(title.year&&!(type==="tv"&&title.season>1)&&!(row._cpFromContext&&!year)&&year!==title.year)return;if(title.year&&type==="tv"&&title.season>1&&Array.isArray(row.seasons)){var season=row.seasons.find(function(s){return Number(s.season_number)===title.season}),seasonYear=season&&Number(String(season.air_date||"").slice(0,4));if(seasonYear&&seasonYear!==title.year)return}unique[type+":"+id]={row:row,type:type}});var values=Object.keys(unique).map(function(k){return unique[k]});return values.length===1?values[0]:null}async function __cpTmdbSearch(query,language){var key=JSON.stringify([__cpNormalizeTitle(query),language]),shared=Widget.sharedCache&&Widget.sharedCache.get(__cpMetaNamespace,key);if(shared&&shared.expires>Date.now())return shared.rows
;if(__cpMetaPending[key])return __cpMetaPending[key];__cpMetaPending[key]=async function(){try{var data=await __cpTmdbSearchBody(query,language);if(!data||!Array.isArray(data.results))throw new Error("TMDB 搜索 results 缺失");var rows=data.results.filter(function(r){return["movie","tv"].includes(r.media_type)});if(Widget.sharedCache){Widget.sharedCache.set(__cpMetaNamespace,key,{expires:Date.now()+(rows.length?864e5:6e4),rows:rows});var keys=Widget.sharedCache.keys(__cpMetaNamespace);if(keys.length>128){keys.sort(function(a,b){return(Widget.sharedCache.get(__cpMetaNamespace,a).expires||0)-(Widget.sharedCache.get(__cpMetaNamespace,b).expires||0)});keys.slice(0,keys.length-128).forEach(function(k){Widget.sharedCache.remove(__cpMetaNamespace,k)})}}return rows}catch(error){if(error.code!=="CP_TMDB_TRANSPORT")console.warn("元数据匹配跳过："+error.message);return[]}}();try{return await __cpMetaPending[key]}finally{delete __cpMetaPending[key]}}function __cpMetaLink(info){
return __cpMetaPrefix+encodeURIComponent(JSON.stringify(info))}function __cpReadMetaLink(link){if(typeof link!=="string"||link.indexOf(__cpMetaPrefix)!==0)return null;if(link.length>262144)throw new Error("资源元数据链接过长");var info;try{info=JSON.parse(decodeURIComponent(link.slice(__cpMetaPrefix.length)))}catch(_){throw new Error("资源元数据链接损坏")}if(!info||info.v!==1||!Number.isSafeInteger(info.tmdbId)||info.tmdbId<=0||!["movie","tv"].includes(info.mediaType)||typeof info.sourceLink!=="string"||!info.sourceLink||info.sourceLink.indexOf("catpawtmdb:")===0)throw new Error("资源元数据身份无效");if(info.episode!=null&&(!Number.isInteger(info.episode)||info.episode<1))throw new Error("分集元数据无效");if(info.season!=null&&(!Number.isInteger(info.season)||info.season<1))throw new Error("季度元数据无效");return info}function __cpApplyTmdb(item,match,language,remember){var row=match.row,type=match.type,title=__cpTitleInfo(item),info={v:1,tmdbId:Number(row.id),mediaType:type,title:row.title||row.name,
originalTitle:row.original_title||row.original_name||"",sourceTitle:title.raw,sourceLink:item.link,season:title.season||null,imdbId:row.external_ids&&row.external_ids.imdb_id||"",language:language,posterPath:row.poster_path||"",backdropPath:row.backdrop_path||"",overview:row.overview||"",releaseDate:row.release_date||row.first_air_date||"",rating:row.vote_average};if(remember!==false){var key="tmdb.sources:"+type+":"+row.id,links=__cpCacheGet(key)||[];links=links.filter(function(x){return x.sourceLink!==item.link});links.unshift(info);__cpCachePut(key,links.slice(0,12),86400)}var out=Object.assign({},item,{id:Number(row.id),type:"tmdb",mediaType:type,title:info.title,description:__cpSynopsis(info.overview)||__cpSynopsis(item.description),posterPath:info.posterPath,backdropPath:info.backdropPath,releaseDate:info.releaseDate,rating:info.rating,link:__cpMetaLink(info),subtitle:__cpSynopsis(info.overview)||__cpSynopsis(item.description)})
;["coverUrl","posterUrl","posterURL","posterurl","poster_url","detailPoster","detailPosterPath","detailPosterUrl","detailPosterURL","detail_poster","detail_poster_path","backdropImageUrls","backdropPaths","customHeaders","headers","videoUrl","episodeItems","childItems"].forEach(function(k){delete out[k]});return out}async function __cpEnrichSearch(items,params,primedRows){var mode=String(params.tmdbMatchMode||"fast");if(mode==="off"||!Array.isArray(items)||!items.length)return items;var language=String(params.language||"zh-CN"),query=__cpTitleInfo({title:params.keyword||""}).title;if(!query)return items;var pool=primedRows===undefined?await __cpTmdbSearch(query,language):await primedRows,output=items.slice(),unmatched={};output.forEach(function(item,i){if(!item||item.type==="tmdb"||typeof item.link!=="string")return;var match=__cpPickTmdb(item,pool);if(match)output[i]=__cpApplyTmdb(item,match,language);else{var t=__cpTitleInfo(item);if(t.title&&!t.unsafe)unmatched[t.title]=true}})
;var names=Object.keys(unmatched),limit=mode==="complete"?4:0;var next=0;await Promise.all(new Array(Math.min(2,names.length)).fill(null).map(async function(){while(next<names.length){var title=names[next++],cache=Widget.sharedCache&&Widget.sharedCache.get(__cpMetaNamespace,JSON.stringify([__cpNormalizeTitle(title),language])),rows;if(cache&&cache.expires>Date.now())rows=cache.rows;else{if(limit<=0)continue;limit--;rows=await __cpTmdbSearch(title,language)}output.forEach(function(item,i){if(output[i].type==="tmdb")return;var match=__cpPickTmdb(item,rows);if(match)output[i]=__cpApplyTmdb(item,match,language)})}}));console.log("TMDB 搜索身份："+output.filter(function(x){return x.type==="tmdb"}).length+"/"+items.length+"；"+mode+" 模式（不读取网盘目录）");var grouped=[],seen={};output.forEach(function(item){if(item.type!=="tmdb"){grouped.push(item);return}var key=item.mediaType+":"+item.id;if(!seen[key]){seen[key]=item;grouped.push(item);return}var base=__cpReadMetaLink(seen[key].link),extra=__cpReadMetaLink(item.link)
;base.alternates=base.alternates||[];if(extra.sourceLink!==base.sourceLink&&!base.alternates.some(function(x){return x.sourceLink===extra.sourceLink})&&base.alternates.length<11)base.alternates.push(extra);seen[key].link=__cpMetaLink(base)});return grouped}async function __cpSeasonMetadata(info,season){if(info.mediaType!=="tv")return null;var key="tmdb.season:"+info.tmdbId+":"+season+":"+(info.language||"zh-CN"),cached=__cpCacheGet(key);if(cached!==undefined)return cached;try{var data=await __cpTmdbGet("tv/"+info.tmdbId+"/season/"+season,{params:{language:info.language||"zh-CN"}});if(!data||!Array.isArray(data.episodes))throw new Error("TMDB 分集数据缺失");__cpCachePut(key,data,3600);return data}catch(error){if(error.code!=="CP_TMDB_TRANSPORT")console.warn("分集元数据暂不可用，保留原分集："+error.message);__cpCachePut(key,null,30);return null}}function __cpImage(path){return/^\//.test(path||"")?"https://image.tmdb.org/t/p/w500"+path:path||""}function __cpEpisodeSource(ep,root){
var parsed=__cpEpisodeIdentity(ep.title||ep.name),number=parsed.episode||Number(ep.episode)||null,season=parsed.season||root.season||1;if(!Number.isInteger(number)||number<1)return null;return{v:1,tmdbId:root.tmdbId,mediaType:root.mediaType,title:root.title,originalTitle:root.originalTitle,sourceTitle:ep.title||ep.name,sourceLink:ep.link,season:season,episode:number,imdbId:root.imdbId||"",language:root.language}}async function __cpEnrichDetail(raw,info){if(raw==null||Array.isArray(raw)&&!raw.length)return[];if(Array.isArray(raw)){var output=[];for(var i=0;i<raw.length;i++)output.push(await __cpEnrichDetail(raw[i],info));return output}var out=__cpMedia(raw);if(info.episode)return out;__cpCachePut("detail:"+__cpHash(info.sourceLink),raw,120);out.title=info.title;out.subtitle=__cpSynopsis(info.overview)||__cpSynopsis(raw.description);out.mediaType=info.mediaType;out.link=__cpMetaLink(info);if(info.posterPath)out.posterPath=__cpImage(info.posterPath)
;if(info.backdropPath)out.backdropPath=__cpImage(info.backdropPath);if(info.overview)out.description=info.overview;if(info.releaseDate)out.releaseDate=info.releaseDate;if(info.rating!=null)out.rating=info.rating;if(info.alternates&&Array.isArray(info.alternates)){var versions=[Object.assign({},info,{alternates:undefined})].concat(info.alternates);out.childItems=(out.childItems||[]).concat(versions.map(function(version,i){return{id:"version:"+__cpHash(version.sourceLink),type:"url",title:"资源版本 "+(i+1),subtitle:version.sourceTitle||version.title,link:__cpMetaLink(version)}}))}if(info.mediaType!=="tv"||!Array.isArray(out.episodeItems))return out;var seasons={},count=0;out.episodeItems.forEach(function(ep){if(typeof ep.link!=="string")return;var entry=__cpEpisodeSource(ep,info);if(entry&&count<3&&!seasons[entry.season]){seasons[entry.season]=true;count++}});var tables={};await Promise.all(Object.keys(seasons).map(async function(s){tables[s]=await __cpSeasonMetadata(info,Number(s))}))
;out.episodeItems=out.episodeItems.map(function(ep){if(typeof ep.link!=="string")return ep;var entry=__cpEpisodeSource(ep,info);if(!entry)return ep;var season=tables[entry.season],metadata=season&&season.episodes.find(function(e){return Number(e.episode_number)===entry.episode});if(metadata){entry.episodeTitle=metadata.name||"";entry.airDate=metadata.air_date||"";entry.overview=metadata.overview||"";entry.stillPath=metadata.still_path||""}var item=Object.assign({},ep,{season:entry.season,episode:entry.episode,link:__cpMetaLink(entry)});if(metadata){item.title="第"+entry.episode+"集"+(metadata.name?" · "+metadata.name:"");item.subtitle=__cpSynopsis(metadata.overview)||__cpSynopsis(info.overview)||__cpSynopsis(ep.description);item.description=__cpSynopsis(metadata.overview)||__cpSynopsis(ep.description);if(metadata.still_path)item.posterPath=__cpImage(metadata.still_path);item.releaseDate=metadata.air_date||"";if(metadata.runtime)item.duration=Number(metadata.runtime)*60
;if(metadata.vote_average!=null)item.rating=metadata.vote_average}return item});return out}function __cpMetaContext(info,params){var output=Object.assign({},params,{link:info.sourceLink,tmdbId:String(info.tmdbId),type:info.mediaType,seriesName:info.title,originalTitle:info.originalTitle||""});if(info.episode)output.episode=String(info.episode);if(info.season)output.season=String(info.season);if(info.releaseDate&&!output.airDate)output.airDate=info.releaseDate;if(info.imdbId&&!output.imdbId)output.imdbId=info.imdbId;if(info.airDate&&!params.airDate)output.airDate=info.airDate;delete output.id;return __cpProviderParams(output)}async function __cpMetadataStreams(info,params,instance){if(params.tmdbId&&String(params.tmdbId)!==String(info.tmdbId))return[];if(info.mediaType==="tv"&&info.season&&params.season&&Number(params.season)!==info.season)return[];if(info.episode&&params.episode&&Number(params.episode)!==info.episode)return[];var context=__cpMetaContext(info,params)
;if(info.episode)return instance.callbacks.loadResource(context);if(info.mediaType==="movie"){if(CatPawLocal.id!=="guazi")return instance.callbacks.loadResource(context);var movie=__cpCacheGet("detail:"+__cpHash(info.sourceLink));if(movie===undefined){movie=await instance.callbacks.loadDetail(info.sourceLink);__cpCachePut("detail:"+__cpHash(info.sourceLink),movie,120)}var details=Array.isArray(movie)?movie:[movie],lines=[];for(var d=0;d<details.length;d++){var episodes=details[d]&&details[d].episodeItems||[];for(var e=0;e<Math.min(episodes.length,3);e++){if(!episodes[e].link)continue;var child=Object.assign({},info,{sourceLink:episodes[e].link});var result=await instance.callbacks.loadResource(__cpMetaContext(child,params));if(Array.isArray(result))lines=lines.concat(result)}}return lines}var preview=params.episode==null||params.episode==="",requested=preview?null:Number(params.episode);if(!preview&&(!Number.isInteger(requested)||requested<1))return[];var raw=__cpCacheGet("detail:"+__cpHash(info.sourceLink))
;if(raw===undefined&&typeof instance.callbacks.loadDetail==="function"){raw=await instance.callbacks.loadDetail(info.sourceLink);__cpCachePut("detail:"+__cpHash(info.sourceLink),raw,120)}var details=Array.isArray(raw)?raw:[raw],chosen=[];details.forEach(function(detail){(detail&&detail.episodeItems||[]).forEach(function(ep){var entry=typeof ep.link==="string"?__cpEpisodeSource(__cpMedia(ep),info):null;if(entry&&(requested===null||entry.episode===requested)&&entry.season===Number(params.season||info.season||1))chosen.push(entry)})});var unique={};chosen=chosen.filter(function(x){if(unique[x.sourceLink])return false;unique[x.sourceLink]=true;return true});if(preview&&chosen.length){requested=Math.min.apply(null,chosen.map(function(x){return x.episode}));chosen=chosen.filter(function(x){return x.episode===requested})}if(!chosen.length){if(["hanju","jianpian","ikanbot","guazi"].includes(CatPawLocal.id)){if(preview)return[];throw new Error("未找到所选季集的原始资源，不能回退播放第一集")}
var lazyContext=preview?Object.assign({},context,{season:String(params.season||info.season||1),episode:"1"}):context;var lazyLines=await instance.callbacks.loadResource(lazyContext);if(preview&&Array.isArray(lazyLines))lazyLines=lazyLines.map(function(line){return Object.assign({},line,{name:"S"+lazyContext.season+"E1 预览 · "+(line.name||CatPawLocal.title)})});return lazyLines}var lines=[],errors=[];for(var i=0;i<Math.min(chosen.length,3);i++){try{var result=await instance.callbacks.loadResource(__cpMetaContext(chosen[i],params));if(Array.isArray(result))lines=lines.concat(result)}catch(e){errors.push(e.message)}}if(!lines.length&&errors.length)throw new Error(errors.join("；"));if(preview)lines=lines.map(function(line){return Object.assign({},line,{name:"S"+Number(params.season||info.season||1)+"E"+requested+" 预览 · "+(line.name||CatPawLocal.title)})});return lines}async function __cpNativeIdentity(params){var type=String(params.type||""),text=String(params.tmdbId||params.id||""),id=Number(text)
;if(!["movie","tv"].includes(type)||!/^\d+$/.test(text)||!Number.isSafeInteger(id)||id<1)return null;var contextTitle=typeof params.seriesName==="string"?__cpTitleInfo({title:params.seriesName}):null;if(contextTitle&&contextTitle.title&&contextTitle.title.length<=200&&!contextTitle.unsafe&&!/https?:\/\//i.test(params.seriesName)){var contextRow={id:id,media_type:type,_cpFromContext:true};contextRow[type==="movie"?"title":"name"]=contextTitle.title;if(type==="movie"){var date=String(params.airDate||""),year=/^(?:19|20)\d{2}(?:-|$)/.test(date)?date.slice(0,4):contextTitle.year;if(year)contextRow.release_date=String(year)+"-01-01"}return contextRow}var language=String(params.language||"zh-CN"),key=type+":"+id+":"+language,namespace="catpaw.tmdb.native.v1",saved=Widget.sharedCache&&Widget.sharedCache.get(namespace,key);if(saved&&saved.expires>Date.now())return saved.row;var body=await __cpTmdbGet(type+"/"+id,{params:{language:language,append_to_response:"alternative_titles,external_ids"}})
;if(!body||Number(body.id)!==id||!(body.title||body.name))throw new Error("TMDB 原生详情身份校验失败");var row=Object.assign({},body,{media_type:type});row._cpAliases=(body.alternative_titles&&(body.alternative_titles.titles||body.alternative_titles.results)||[]).map(function(x){return x.title}).filter(function(x){return typeof x==="string"&&x.length<=200});if(Widget.sharedCache){Widget.sharedCache.set(namespace,key,{expires:Date.now()+864e5,row:row});var keys=Widget.sharedCache.keys(namespace);if(keys.length>64)keys.slice(0,keys.length-64).forEach(function(k){Widget.sharedCache.remove(namespace,k)})}return row}async function __cpNativeSources(params,instance){if(params.type==="tv"&&(params.season!=null&&params.season!==""&&(!Number.isInteger(Number(params.season))||Number(params.season)<1)||params.episode!=null&&params.episode!==""&&(!Number.isInteger(Number(params.episode))||Number(params.episode)<1)))return[]
;var id=String(params.tmdbId||params.id||""),type=String(params.type||""),previous=__cpCacheGet("tmdb.sources:"+type+":"+id)||[];previous=previous.filter(function(info){return(!info.season||Number(params.season||1)===info.season)&&(!params.seriesName||__cpNormalizeTitle(__cpTitleInfo({title:params.seriesName}).title)===__cpNormalizeTitle(info.title))}).slice(0,3);if(previous.length)return previous;var row=await __cpNativeIdentity(params);if(!row)return[];var type=row.media_type,season=type==="tv"?Number(params.season||1):null,key="native.sources.v2:"+type+":"+row.id+":"+(season||0)+":"+__cpHash(JSON.stringify([params.site||"",params.channels||"",params.plugins||"",params.cloudTypes||"",params.seriesName||"",params.airDate||""])),cached=__cpCacheGet(key);if(cached!==undefined)return cached;var searchName=WidgetMetadata.search&&WidgetMetadata.search.functionName,callback=searchName&&instance.callbacks[searchName];if(typeof callback!=="function")return[]
;var main=row.title||row.name,queries=Array.from(new Set([main,row.original_title||row.original_name].filter(Boolean))).slice(0,2),found=[],seen={};for(var i=0;i<queries.length;i++){var query=queries[i],request=Object.assign({},params,{keyword:query,page:"1",tmdbId:String(row.id),seriesName:main,type:type,tmdbMatchMode:"off"});delete request.id;delete request.link;delete request.episode;if(type==="tv")request.season=String(season);__cpSearchHttpTimeout=[8,12,20,30].includes(Number(params.searchTimeout))?Number(params.searchTimeout):12;__cpSearchDepth++;var rows;try{rows=await callback(__cpProviderParams(request))}finally{__cpSearchDepth--}if(!Array.isArray(rows))throw new Error("本站搜索未返回资源数组");for(var j=0;j<rows.length;j++){var item=__cpMedia(rows[j]);if(!item||typeof item.link!=="string"||seen[item.link])continue;var title=__cpTitleInfo(item);if(title.season&&type==="tv"&&title.season!==season)continue;var match=__cpPickTmdb(item,[row]);if(!match)continue
;var identity=__cpReadMetaLink(__cpApplyTmdb(item,match,String(params.language||"zh-CN"),false).link);seen[item.link]=true;identity.sourceYear=title.year;found.push(identity)}if(found.length)break}if(row._cpFromContext&&!row.release_date){var years=Array.from(new Set(found.map(function(x){return x.sourceYear}).filter(Boolean)));if(years.length>1){console.warn("本站同名资源存在多个年份，原生上下文不足以区分，未猜测播放资源");found=[]}}found=found.slice(0,3);__cpCachePut(key,found,found.length?45:15);console.log(CatPawLocal.title+" 原生 TMDB "+type+"/"+row.id+" → "+found.length+" 个本站匹配资源（未打开网盘目录）");return found}async function __cpNativeStreams(params,instance){var sources=await __cpNativeSources(params,instance),lines=[],failures=[];for(var i=0;i<sources.length;i++){try{var result=await __cpMetadataStreams(sources[i],params,instance);if(Array.isArray(result))lines=lines.concat(result)}catch(error){failures.push(error.message)}}if(sources.length&&!lines.length&&failures.length)throw new Error(CatPawLocal.title+" 已匹配作品但解析失败："+failures.join("；"))
;if(sources.length&&!lines.length&&!failures.length)console.warn(CatPawLocal.title+" 已匹配本站作品但未返回播放线路，请检查启用网盘、账号配置及所选季集。");var seen={};return lines.filter(function(line){if(!line||!line.url)return false;var key=JSON.stringify([line.url,line.customHeaders||line.headers||{}]);if(seen[key])return false;seen[key]=true;return true})}async function __cpEpisodeDetail(info,instance){var lines=await __cpMetadataStreams(info,{},instance),first=Array.isArray(lines)&&lines.find(function(x){return x&&x.url});if(!first)throw new Error("所选分集没有可用的播放资源");return{id:"tmdb-episode:"+info.tmdbId+":"+info.season+":"+info.episode+":"+__cpHash(info.sourceLink),type:"url",title:"第"+info.episode+"集"+(info.episodeTitle?" · "+info.episodeTitle:""),subtitle:__cpSynopsis(info.overview)||info.title,mediaType:"tv",season:info.season||1,episode:info.episode,description:info.overview||"",posterPath:__cpImage(info.stillPath),releaseDate:info.airDate||"",link:__cpMetaLink(info),videoUrl:first.url,
customHeaders:first.customHeaders||first.headers||{},playerType:first.playerType||"app",externalSubtitles:first.externalSubtitles||[]}}async function __cpIdentityStreams(info,params,instance){if(info.episode||!Array.isArray(info.alternates)||!info.alternates.length)return __cpMetadataStreams(info,params,instance);var sources=[Object.assign({},info,{alternates:undefined})].concat(info.alternates).slice(0,3),lines=[],failures=[];for(var i=0;i<sources.length;i++){try{var result=await __cpMetadataStreams(sources[i],params,instance);if(Array.isArray(result))lines=lines.concat(result)}catch(error){failures.push(error.message)}}if(!lines.length&&failures.length)throw new Error(failures.join("；"));return lines}var __cpInstance=null;function __cpLoadImplementation(){if(!__cpInstance){__cpInstance=__cpCreateImplementation(__cpMakeWidget(Widget),console);Widget.storage.remove("catpaw.wrapper.source."+CatPawLocal.id)}return __cpInstance}function __cpRememberParams(params){
if(!params||typeof params!=="object"||Array.isArray(params))return;var saved=Widget.storage.get("catpaw.wrapper.params")||{};(WidgetMetadata.globalParams||[]).forEach(function(p){if(Object.prototype.hasOwnProperty.call(params,p.name)){var value=String(params[p.name]);if(CatPawLocal.id==="accounts"&&__cpCommonCredentialKeys.includes(p.name)&&!value.trim())return;saved[p.name]=value}});Widget.storage.set("catpaw.wrapper.params",saved)}function __cpDefaults(declaration,caller){var params=Object.assign({},caller||{}),saved=Widget.storage.get("catpaw.wrapper.params")||{};Object.keys(saved).forEach(function(name){if(!Object.prototype.hasOwnProperty.call(params,name))params[name]=saved[name]});(WidgetMetadata.globalParams||[]).concat(declaration&&declaration.params||[]).forEach(function(p){if(Object.prototype.hasOwnProperty.call(params,p.name))return;var conditions=Array.isArray(p.belongTo)?p.belongTo:p.belongTo?[p.belongTo]:[];if(conditions.some(function(b){
return Array.isArray(b.value)&&!b.value.includes(params[b.paramName])}))return;if(p.value!=null)params[p.name]=String(p.value);else if(p.type==="enumeration"&&p.enumOptions&&p.enumOptions.length)params[p.name]=String(p.enumOptions[0].value);else if(p.type==="input")params[p.name]=""});return __cpApplyCommonParams(params)}
var __cpMediaKeys="id name avatar avatarUrl profilePath role type title subtitle description coverUrl coverRatio posterPath posterUrl posterURL posterurl poster_url detailPoster detailPosterPath detailPosterUrl detailPosterURL detail_poster detail_poster_path backdropPath backdropPaths backdropImageUrls releaseDate mediaType media_type rating genreTitle genreItems genres categories peoples people actors cast duration durationText trailers trailerItems trailerUrl trailerUrls remoteTrailers previewUrl albumMotionArtwork videoUrl link season seasonIndex seasonNumber episode childItems customHeaders headers episodeItems tracks relatedItems language playerType externalSubtitles subtitleTracks subtitles".split(" ");function __cpProviderLabel(text){var labels={"垮网盘":"夸克网盘","垮":"夸克网盘","佰网盘":"百度网盘","佰":"百度网盘","优网盘":"UC网盘","优":"UC网盘","伍网盘":"115网盘","伍":"115网盘"};return String(text||"").replace(/(^|[\s/|·、,，:：()[\]【】+_-])(垮网盘|垮|佰网盘|佰|优网盘|优|伍网盘|伍)(?=$|[\s/|·、,，:：()[\]【】+_-])/g,function(all,prefix,label){
return prefix+labels[label]})}function __cpSynopsis(value){if(typeof value!=="string")return"";value=value.trim();var remaining=__cpProviderLabel(value).replace(/夸克网盘|百度网盘|UC网盘|115网盘|123网盘|阿里云盘|迅雷网盘|光鸭网盘|移动云盘|天翼云盘/g,"").replace(/[\s/|·、,，:：()[\]【】+_-]/g,"");return remaining?value:""}function __cpDisplayName(item){var candidates=[item.title,item.name,item.file_name,item.fileName,item.filename,item.resourceName,item.vod_name,item.videoName];for(var i=0;i<candidates.length;i++){var value=candidates[i];if(typeof value!=="string"||!value.trim())continue;value=value.trim();if(value===String(item.id)||/^id(?:\s*[:=]|$)/i.test(value)||/^(?:https?:\/\/|catpawtmdb:)/i.test(value))continue;return value}return""}function __cpMedia(item){if(!item||typeof item!=="object"||Array.isArray(item))return item;var output={};Object.keys(item).forEach(function(key){if(__cpMediaKeys.includes(key))output[key]=item[key]});output.title=__cpDisplayName(item)||"未命名资源（来源未提供标题）"
;if(typeof output.description==="string")output.description=__cpSynopsis(output.description);if(typeof output.subtitle==="string")output.subtitle=__cpSynopsis(output.subtitle)||output.description||"";if(output.type==="tmdb"&&output.description)output.subtitle=output.description;if(output.season==null&&item.seasonNumber!=null)output.season=item.seasonNumber;if(output.episode==null&&item.episodeNumber!=null&&Number.isInteger(Number(item.episodeNumber)))output.episode=Number(item.episodeNumber);["episodeItems","childItems","relatedItems","tracks"].forEach(function(key){if(Array.isArray(output[key]))output[key]=output[key].map(__cpMedia)});return output}function __cpResult(name,result,declaration,context){if(result==null)return[];if(declaration&&declaration.type==="stream"){if(!Array.isArray(result))throw new Error("播放资源返回结构无效");var keys=["name","url","description","customHeaders","headers","playerType","subtitles","subtitleTracks","externalSubtitles"];var lines=result.filter(function(x){
return x&&typeof x.url==="string"&&x.url.trim()}).map(function(x){var out={};keys.forEach(function(k){if(x[k]!=null)out[k]=x[k]});var label=__cpDisplayName(x);out.name=__cpProviderLabel(label||CatPawLocal.title+(context&&context.episode?" · S"+(context.season||1)+"E"+context.episode:""));if(typeof out.description==="string")out.description=__cpProviderLabel(out.description);return out});if(result.length&&!lines.length)throw new Error("未获取到可用播放地址，请检查站点、分享或账号配置");return lines}return Array.isArray(result)?result.map(__cpMedia):__cpMedia(result)}function __cpLegacyPanSouLink(value){if(CatPawLocal.id!=="pansou"||typeof value!=="string"||value.indexOf("quanpan:")!==0)return value;try{var data=JSON.parse(decodeURIComponent(value.slice(8)));if(data.site!=="https://bus.wulii.eu.cc")return value;data.site=CatPawSite.primary;return"pansou:"+encodeURIComponent(JSON.stringify(data))}catch(_){return value}}function __cpNativeLink(link,params){if(link==null||link==="")return true;var id=String(params.tmdbId||params.id||"")
;if(/^\d+$/.test(String(link)))return String(link)===id;if(typeof link!=="string")return false;var match=/^https:\/\/(?:www\.)?themoviedb\.org\/(movie|tv)\/(\d+)(?:[-/?#].*)?$/.exec(link)||/^tmdb:(?:\/\/)?(movie|tv)[/:](\d+)$/.exec(link);return!!match&&match[1]===params.type&&match[2]===id}async function __cpInvoke(name,argument){var incoming=name==="loadDetail"?argument:argument&&argument.link;if(typeof incoming==="string"&&incoming.indexOf("catpawtmdb:")===0&&incoming.indexOf(__cpMetaPrefix)!==0){if(name!=="loadResource")throw new Error("元数据链接属于其他来源模块");if(!/^\d+$/.test(String(argument.tmdbId||argument.id||"")))return[];argument=Object.assign({},argument);delete argument.link;incoming=""}var identity=__cpReadMetaLink(incoming);if(name==="loadDetail")argument=__cpLegacyPanSouLink(identity?identity.sourceLink:argument);else if(argument&&typeof argument==="object"&&argument.link&&!identity)argument=Object.assign({},argument,{link:__cpLegacyPanSouLink(argument.link)})
;if(name==="loadHome"&&["hanju","ikanbot","jianpian"].includes(CatPawLocal.id)&&Number(argument&&argument.page||1)>1)return[];var instance=__cpLoadImplementation(),callback=instance.callbacks[name];if(typeof callback!=="function"){if(name==="loadDetail")return[];throw new Error(CatPawLocal.title+" 本地实现未提供 "+name)}var declaration=WidgetMetadata.modules.find(function(m){return m.functionName===name});if(WidgetMetadata.search&&WidgetMetadata.search.functionName===name)declaration=WidgetMetadata.search;if(name!=="loadDetail"){if(CatPawLocal.id!=="accounts")__cpRememberParams(argument);argument=__cpDefaults(declaration,argument);if(CatPawLocal.id==="pansou"&&argument.site==="https://bus.wulii.eu.cc"){argument=Object.assign({},argument,{site:CatPawSite.primary});__cpRememberParams(argument)}}if(identity&&name==="loadDetail"){if(identity.episode)return __cpEpisodeDetail(identity,instance);var raw=__cpCacheGet("detail:"+__cpHash(identity.sourceLink));if(raw===undefined)raw=await callback(__cpProviderParams(argument))
;return __cpEnrichDetail(raw,identity)}if(name==="loadResource")console.log("资源调用上下文："+JSON.stringify({type:argument.type||"",tmdbId:/^\d+$/.test(String(argument.tmdbId||argument.id||""))?String(argument.tmdbId||argument.id):"",season:argument.season||"",episode:argument.episode||"",hasSeriesName:!!argument.seriesName,hasSourceLink:!!incoming,ownMetadataLink:!!identity}));if(identity&&name==="loadResource")return __cpResult(name,await __cpIdentityStreams(identity,argument,instance),declaration,argument);if(name==="loadResource"&&!identity&&__cpNativeLink(incoming,argument)&&argument&&["movie","tv"].includes(argument.type)&&/^\d+$/.test(String(argument.tmdbId||argument.id||"")))return __cpResult(name,await __cpNativeStreams(argument,instance),declaration,argument);var isSearch=declaration&&declaration===WidgetMetadata.search||name==="search";if(isSearch&&argument&&argument.keyword){var metaQuery=__cpTitleInfo({title:argument.keyword
}).title,primedRows=String(argument.tmdbMatchMode||"fast")!=="off"&&metaQuery?__cpTmdbSearch(metaQuery,String(argument.language||"zh-CN")):undefined;var fingerprint=Object.assign({},argument);delete fingerprint.tmdbMatchMode;delete fingerprint.language;delete fingerprint.searchTimeout;delete fingerprint.tmdbReadToken;delete fingerprint.tmdbTransport;var key="search:"+CatPawLocal.id+":"+__cpHash(JSON.stringify(fingerprint)),raw=__cpCacheGet(key),start=Date.now();if(raw===undefined){__cpSearchHttpTimeout=[8,12,20,30].includes(Number(argument.searchTimeout))?Number(argument.searchTimeout):12;__cpSearchDepth++;try{raw=await callback(__cpProviderParams(argument));if(Array.isArray(raw))__cpCachePut(key,raw,45)}finally{__cpSearchDepth--}}console.log(CatPawLocal.title+" 站点搜索阶段 "+(Date.now()-start)+"ms（元数据与网盘目录分离）");var rows=__cpResult(name,raw,declaration);return __cpEnrichSearch(rows,argument,primedRows)}return __cpResult(name,await callback(__cpProviderParams(argument)),declaration,argument)}
function __cpCreateImplementation(Widget,console){var __cpSourceMetadata;var loadHome,loadHj,loadMovie,loadZy,loadDm,loadLl,loadDj,loadResource,search,loadDetail;function CpURLSearchParams(input,onChange){this._items=[];this._onChange=onChange||function(){};var self=this;if(typeof input==="string")input.replace(/^\?/,"").split("&").filter(Boolean).forEach(function(part){var at=part.indexOf("="),key=at<0?part:part.slice(0,at),value=at<0?"":part.slice(at+1);function decode(s){try{return decodeURIComponent(s.replace(/\+/g," "))}catch(_){return s}}self._items.push([decode(key),decode(value)])});else if(Array.isArray(input))input.forEach(function(pair){self._items.push([String(pair[0]),String(pair[1])])});else if(input&&typeof input==="object")Object.keys(input).forEach(function(k){self._items.push([k,String(input[k])])})}CpURLSearchParams.prototype.get=function(key){var pair=this._items.find(function(x){return x[0]===String(key)});return pair?pair[1]:null};CpURLSearchParams.prototype.getAll=function(key){
return this._items.filter(function(x){return x[0]===String(key)}).map(function(x){return x[1]})};CpURLSearchParams.prototype.has=function(key){return this.get(key)!==null};CpURLSearchParams.prototype.append=function(key,value){this._items.push([String(key),String(value)]);this._onChange()};CpURLSearchParams.prototype.set=function(key,value){key=String(key);var first=this._items.findIndex(function(x){return x[0]===key});this._items=this._items.filter(function(x,i){return x[0]!==key||i===first});if(first<0)this._items.push([key,String(value)]);else this._items[first]=[key,String(value)];this._onChange()};CpURLSearchParams.prototype.delete=function(key){this._items=this._items.filter(function(x){return x[0]!==String(key)});this._onChange()};CpURLSearchParams.prototype.forEach=function(fn){this._items.forEach(function(x){fn(x[1],x[0])})};CpURLSearchParams.prototype.entries=function(){return this._items[Symbol.iterator]()};CpURLSearchParams.prototype[Symbol.iterator]=CpURLSearchParams.prototype.entries
;CpURLSearchParams.prototype.toString=function(){function encode(s){return encodeURIComponent(s).replace(/[!'()~]/g,function(c){return"%"+c.charCodeAt(0).toString(16).toUpperCase()}).replace(/%20/g,"+")}return this._items.map(function(x){return encode(x[0])+"="+encode(x[1])}).join("&")};function CpURL(value,base){var text=String(value).trim(),parent=base?new CpURL(String(base)):null;if(/^\/\//.test(text))text=(parent?parent.protocol:"https:")+text;if(!/^[a-z][a-z0-9+.-]*:/i.test(text)){if(!parent)throw new Error("URL 缺少基准地址");if(text.charAt(0)==="#")text=parent.origin+parent.pathname+parent.search+text;else if(text.charAt(0)==="?")text=parent.origin+parent.pathname+text;else text=parent.origin+(text.charAt(0)==="/"?"":parent.pathname.replace(/[^/]*$/,""))+text}var match=/^([a-z][a-z0-9+.-]*:)\/\/([^/?#]+)([^?#]*)(\?[^#]*)?(#.*)?$/i.exec(text);if(!match)throw new Error("URL 格式无效");this.protocol=match[1].toLowerCase();var authority=match[2],at=authority.lastIndexOf("@");this.username="";this.password=""
;if(at>=0){var auth=authority.slice(0,at).split(":");this.username=auth[0];this.password=auth.slice(1).join(":");authority=authority.slice(at+1)}var host=/^(\[[^\]]+\]|[^:]+)(?::(\d+))?$/.exec(authority);if(!host)throw new Error("URL 主机无效");this.hostname=host[1].toLowerCase();this.port=host[2]||"";if(this.protocol==="https:"&&this.port==="443"||this.protocol==="http:"&&this.port==="80")this.port="";if(/[\s\\]/.test(this.hostname)||Number(this.port)>65535)throw new Error("URL 主机无效");var parts=(match[3]||"/").split("/"),normalized=[];parts.forEach(function(p){if(p==="..")normalized.pop();else if(p!==".")normalized.push(p)});this.pathname=normalized.join("/")||"/";if(this.pathname.charAt(0)!=="/")this.pathname="/"+this.pathname;this._search=match[4]||"";this.hash=match[5]||"";this._makeParams()}CpURL.prototype._makeParams=function(){var self=this;this.searchParams=new CpURLSearchParams(this._search,function(){var s=self.searchParams.toString();self._search=s?"?"+s:""})};Object.defineProperties(CpURL.prototype,{
host:{get:function(){return this.hostname+(this.port?":"+this.port:"")}},origin:{get:function(){return this.protocol+"//"+this.host}},search:{get:function(){return this._search},set:function(value){this._search=value?String(value).charAt(0)==="?"?String(value):"?"+value:"";this._makeParams()}},href:{get:function(){return this.protocol+"//"+(this.username?this.username+(this.password?":"+this.password:"")+"@":"")+this.host+this.pathname+this.search+this.hash},set:function(value){var next=new CpURL(value);Object.assign(this,next);this._makeParams()}}});CpURL.prototype.toString=function(){return this.href};var URL=typeof globalThis.URL==="function"?globalThis.URL:CpURL;var URLSearchParams=typeof globalThis.URLSearchParams==="function"?globalThis.URLSearchParams:CpURLSearchParams;CpURL.prototype.toJSON=function(){return this.href};__cpSourceMetadata={id:"forward.hanju84.tut",title:"影视 - 韩剧巴士",version:"1.1.0",requiredVersion:"0.0.1",description:"韩剧 | t.me/nostremby",author:"宝宝巴士 | t.me/nostremby",
site:"https://t.me/nostremby",logo:"https://www.hanju84.cc/favicon.ico",detailCacheDuration:180,modules:[{id:"home",title:"首页推荐",functionName:"loadHome",cacheDuration:600,params:[{name:"page",title:"页码",type:"page"}]},{id:"hj",title:"韩剧",functionName:"loadHj",cacheDuration:600,params:[{name:"page",title:"页码",type:"page"},{name:"sub",title:"子类",type:"enumeration",value:"",enumOptions:[{title:"全部",value:""},{title:"韩国剧",value:"16"},{title:"国产剧",value:"12"},{title:"香港剧",value:"13"},{title:"日本剧",value:"15"},{title:"欧美剧",value:"17"},{title:"泰国剧",value:"19"}]},{name:"by",title:"排序",type:"enumeration",value:"",enumOptions:[{title:"默认",value:""},{title:"最近更新",value:"time"},{title:"最多播放",value:"hits"},{title:"最好评",value:"score"}]}]},{id:"movie",title:"韩国电影",functionName:"loadMovie",cacheDuration:600,params:[{name:"page",title:"页码",type:"page"},{name:"sub",title:"类型",type:"enumeration",value:"",enumOptions:[{title:"全部",value:""},{title:"剧情片",value:"10"},{title:"喜剧片",value:"6"},{title:"动作片",value:"5"},{title:"爱情片",
value:"7"},{title:"恐怖片",value:"9"},{title:"科幻片",value:"8"},{title:"纪录片",value:"22"},{title:"动画片",value:"33"}]},{name:"by",title:"排序",type:"enumeration",value:"",enumOptions:[{title:"默认",value:""},{title:"最近更新",value:"time"},{title:"最多播放",value:"hits"},{title:"最好评",value:"score"}]}]},{id:"zy",title:"综艺",functionName:"loadZy",cacheDuration:600,params:[{name:"page",title:"页码",type:"page"},{name:"sub",title:"子类",type:"enumeration",value:"",enumOptions:[{title:"全部",value:""},{title:"日韩综艺",value:"25"},{title:"内地综艺",value:"23"},{title:"港台综艺",value:"24"},{title:"欧美综艺",value:"26"}]}]},{id:"dm",title:"动漫",functionName:"loadDm",cacheDuration:600,params:[{name:"page",title:"页码",type:"page"},{name:"sub",title:"子类",type:"enumeration",value:"",enumOptions:[{title:"全部",value:""},{title:"日韩动漫",value:"30"},{title:"国产动漫",value:"28"},{title:"欧美动漫",value:"31"}]}]},{id:"ll",title:"理论片",functionName:"loadLl",cacheDuration:600,params:[{name:"page",title:"页码",type:"page"}]},{id:"dj",title:"短剧",functionName:"loadDj",cacheDuration:600,
params:[{name:"page",title:"页码",type:"page"}]},{id:"loadResource",title:"播放资源",functionName:"loadResource",type:"stream",cacheDuration:0,params:[]}],search:{title:"搜索",functionName:"search",params:[{name:"keyword",title:"关键词",type:"input"},{name:"page",title:"页码",type:"page"}]}};var HOSTS=["https://www.hanju84.cc","https://hanju84.cc","https://m.hanju84.cc"];var HOST=HOSTS[0];var UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";function t(v){return String(v==null?"":v).trim()}function hdr(ref){return{"User-Agent":UA,Accept:"text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8","Accept-Language":"zh-CN,zh;q=0.9",Referer:ref||HOST+"/"}}function absUrl(u){u=t(u);if(!u||u.indexOf("data:")===0)return"";if(u.indexOf("//")===0)return"https:"+u;if(u.charAt(0)==="/")return HOST+u;if(!/^https?:\/\//i.test(u))return HOST+"/"+u;return u}function clean(text){if(!text)return""
;text=String(text).replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'");text=text.replace(/<[^>]+>/g," ");return text.replace(/\s+/g," ").trim()}async function getHtml(url){var tryHosts=[HOST].concat(HOSTS.filter(function(h){return h!==HOST}));var lastErr=null;for(var i=0;i<tryHosts.length;i++){var h=tryHosts[i];var full=url;if(url.indexOf("http")!==0)full=h+(url.charAt(0)==="/"?url:"/"+url);else full=url.replace(/^https?:\/\/[^/]+/,h);try{var res=await Widget.http.get(full,{headers:hdr(h+"/")});var html="";if(typeof res==="string")html=res;else if(res&&typeof res.data==="string")html=res.data;else if(res&&res.data!=null)html=String(res.data);if(html&&html.length>400){HOST=h;return html}}catch(e){lastErr=e}}if(lastErr)throw lastErr;return""}function showUrl(tid,by,page){var f=["","","","","","","","","","","",""];f[0]=String(tid||"");f[2]=by||"";f[8]=page&&Number(page)>1?String(page):"";return HOST+"/show-"+f.join("-")+".html"}
function searchUrl(wd,page){var f=["","","","","","","","","","","","","",""];f[0]=encodeURIComponent(wd);f[10]=page&&Number(page)>1?String(page):"";return HOST+"/s-"+f.join("-")+".html"}function pickCover(block){var s=String(block||"");var m=/data-bg=["']([^"']+)["']/.exec(s)||/data-original=["']([^"']+)["']/.exec(s)||/data-src=["']([^"']+)["']/.exec(s)||/<img[^>]+src=["']([^"']+)["']/.exec(s);if(!m)return"";return absUrl(m[1])}function parseList(html){var vods=[];var seen={};html=String(html||"");var blocks=html.match(/<div[^>]*class="[^"]*cover_box[^"]*"[^>]*>[\s\S]{0,1000}?<\/h6>/gi)||[];for(var i=0;i<blocks.length;i++){var blk=blocks[i];var vm=/href="\/v-(\d+)\.html"/.exec(blk);if(!vm)continue;var vid=vm[1];if(seen[vid])continue;var tm=/class="[^"]*title[^"]*"[^>]*>([\s\S]*?)<\/a>/.exec(blk);var name=clean(tm?tm[1]:"");if(!name)continue;var pic=pickCover(blk);var rm=/class="[^"]*label[^"]*"[^>]*>([\s\S]*?)<\/span>/.exec(blk);seen[vid]=1;vods.push({id:"hj://"+vid,type:"url",title:name,coverUrl:pic,
posterPath:pic,description:clean(rm?rm[1]:""),mediaType:"tv",link:"hj://"+vid})}if(vods.length)return vods;var re=/<a[^>]*class="[^"]*title[^"]*"[^>]*href="\/v-(\d+)\.html"[^>]*>([\s\S]*?)<\/a>/gi;var m;while(m=re.exec(html)){if(seen[m[1]])continue;seen[m[1]]=1;vods.push({id:"hj://"+m[1],type:"url",title:clean(m[2]),mediaType:"tv",link:"hj://"+m[1]})}return vods}async function loadByTid(tid,params){params=params||{};var page=Number(params.page)||1;var real=t(params.sub)||String(tid);var by=t(params.by);return parseList(await getHtml(showUrl(real,by,page)))}async function loadHome(){return parseList(await getHtml(HOST+"/"))}async function loadHj(params){return loadByTid("2",params)}async function loadMovie(params){return loadByTid("1",params)}async function loadZy(params){return loadByTid("3",params)}async function loadDm(params){return loadByTid("4",params)}async function loadLl(params){return loadByTid("20",params)}async function loadDj(params){return loadByTid("27",params)}async function search(params){
params=params||{};var keyword=t(params.keyword);if(!keyword)return[];var page=Number(params.page)||1;var html=await getHtml(searchUrl(keyword,page));return parseList(html)}function parseHj(link){var raw=t(link).replace(/^hj:\/\//,"");var p=raw.split("|");return{id:t(p[0]).replace(/\D/g,""),path:t(p[1]||"")}}function isVideo(url){if(!url)return false;var u=url.toLowerCase().split("?")[0];return/\.(m3u8|mp4|flv|ts|mkv|avi)$/.test(u)}async function resolvePlay(pathOrUrl){var pageUrl=absUrl(pathOrUrl);var html=await getHtml(pageUrl);var real="";var im=/<iframe[^>]+src="([^"]+)"/i.exec(html);if(im){var src=im[1].replace(/&amp;/g,"&");var q=/[?&]url=([^&"']+)/.exec(src);if(q){try{real=decodeURIComponent(q[1])}catch(e){real=q[1]}}else if(isVideo(src))real=src;else real=absUrl(src)}if(!real||real.indexOf("http")!==0){var pm=/var\s+player_\w+\s*=\s*(\{[\s\S]*?\})\s*[;<]/.exec(html);if(pm){try{var data=JSON.parse(pm[1]);var u=data.url||"";var enc=Number(data.encrypt||0);if(enc===1){try{u=decodeURIComponent(u)
}catch(e){}}else if(enc===2){try{u=decodeURIComponent(atob(u))}catch(e2){try{u=atob(u)}catch(e3){}}}if(u)real=u}catch(e){}}}if(!real){var mm=/(https?:\/\/[^\s"'<>]+\.m3u8[^\s"'<>]*)/.exec(html)||/(https?:\/\/[^\s"'<>]+\.(?:mp4|flv|ts))/.exec(html);if(mm)real=mm[1]}return absUrl(real)}async function loadDetail(link){var p=parseHj(link);if(!p.id)return null;if(p.path){var playUrl=await resolvePlay(p.path);return{id:"hj://"+p.id+"|"+p.path,type:"url",title:"播放",mediaType:"tv",link:"hj://"+p.id+"|"+p.path,videoUrl:playUrl,customHeaders:hdr(HOST+"/")}}var html=await getHtml(HOST+"/v-"+p.id+".html");if(!html)return null;var name="";var nm=/<h1[^>]*class="[^"]*title[^"]*"[^>]*>\s*<a[^>]*>([\s\S]*?)<\/a>/.exec(html);if(nm)name=clean(nm[1]);if(!name){var tm=/<title>([\s\S]*?)<\/title>/.exec(html);if(tm)name=clean(tm[1]).split("_")[0].split("-")[0].trim()}var pic="";var pm=/<img[^>]+src="([^"]+)"[^>]*class="[^"]*cover[^"]*"/.exec(html)||/<img[^>]*class="[^"]*cover[^"]*"[^>]+src="([^"]+)"/.exec(html)
;if(pm)pic=absUrl(pm[1]);var remarks="";var rm=/class="[^"]*label[^"]*"[^>]*>([\s\S]*?)<\/span>/.exec(html);if(rm)remarks=clean(rm[1]);var content="";var cm=/class="[^"]*item[^"]*"[^>]*>\s*剧情\s*[：:]\s*<\/span>([\s\S]*?)<\/p>/.exec(html);if(cm)content=clean(cm[1]);var sources=[];var sm=/<ul[^>]*class="[^"]*play_from[^"]*"[^>]*>([\s\S]*?)<\/ul>/.exec(html);if(sm){var lis=sm[1].match(/<li[^>]*>[\s\S]*?<\/li>/gi)||[];for(var i=0;i<lis.length;i++){sources.push(clean(lis[i].replace(/<span[^>]*class="[^"]*badge[^"]*"[^>]*>[\s\S]*?<\/span>/gi,""))||"线路")}}var childItems=[];var blocks=html.match(/<ul[^>]*class="[^"]*play_list[^"]*"[^>]*>([\s\S]*?)<\/ul>/gi)||[];for(var bi=0;bi<blocks.length;bi++){var blk=blocks[bi];var eps=[];var er=/href="(\/p-[\d\-]+\.html)"[^>]*>([^<]*)<\/a>/gi;var em;while(em=er.exec(blk)){eps.push({href:em[1],txt:clean(em[2])||"播放"})}var srcName=sources[bi]||"线路"+(bi+1);for(var ei=0;ei<eps.length;ei++){childItems.push({id:"hj://"+p.id+"|"+eps[ei].href,type:"url",
title:sources.length>1?srcName+" · "+eps[ei].txt:eps[ei].txt,mediaType:"tv",link:"hj://"+p.id+"|"+eps[ei].href})}}if(!childItems.length){childItems.push({id:"hj://"+p.id+"|/p-"+p.id+"-1-1.html",type:"url",title:"正片",mediaType:"tv",link:"hj://"+p.id+"|/p-"+p.id+"-1-1.html"})}var videoUrl="";try{var fp=childItems[0].link.replace(/^hj:\/\/\d+\|/,"");videoUrl=await resolvePlay(fp)}catch(e){}return{id:"hj://"+p.id,type:"url",title:name||p.id,coverUrl:pic,posterPath:pic,backdropPath:pic,posterUrl:pic,image:pic,pic:pic,cover:pic,description:[remarks,content].filter(Boolean).join("\n"),mediaType:"tv",link:"hj://"+p.id,videoUrl:videoUrl,customHeaders:hdr(HOST+"/"),episodeItems:childItems,childItems:childItems}}async function loadResource(params){var __raw=String(params&&(params.link||params.id)||"");if(!__raw&&params&&params.item)__raw=String(params.item.link||params.item.id||"");__raw=__raw.replace(/^\s+|\s+$/g,"");var __own=["hj"];var __domains=["hanju"];if(/^https?:\/\//i.test(__raw)){if(!__domains.length)return[]
;var __hit=false;var __low=__raw.toLowerCase();for(var __j=0;__j<__domains.length;__j++){if(__domains[__j]==="*"||__low.indexOf(__domains[__j])>=0){__hit=true;break}}if(!__hit)return[]}else if(/^magnet:/i.test(__raw)){var __magOk=false;for(var __k=0;__k<__own.length;__k++){if(__own[__k]==="bf"||__own[__k]==="bfplay"){__magOk=true;break}}if(!__magOk)return[]}else{var __m=__raw.match(/^([a-zA-Z][a-zA-Z0-9]{0,16}):/);if(!__m)return[];var __pref=__m[1].toLowerCase();var __ok=false;for(var __i=0;__i<__own.length;__i++){if(__pref===__own[__i]){__ok=true;break}}if(!__ok)return[]}params=params||{};var raw=t(params.link||params.id||params.url||"");if(!raw&&params.item)raw=t(params.item.link||params.item.id||"");var p=parseHj(raw);if(!p.id)return[];var path=p.path;if(!path){var html=await getHtml(HOST+"/v-"+p.id+".html");var m=/href="(\/p-[\d\-]+\.html)"/.exec(html||"");path=m?m[1]:"/p-"+p.id+"-1-1.html"}var playUrl=await resolvePlay(path);if(!playUrl)return[];return[{name:"播放",description:isVideo(playUrl)?"直链":"解析",
url:playUrl,playerType:"app",customHeaders:hdr(HOST+"/")}]}if(CatPawSite.primary){if(typeof HOST==="string")HOST=CatPawSite.primary;if(typeof SITE==="string")SITE=CatPawSite.primary;if(typeof API==="string"&&/^https:\/\/[^/]+\/?$/.test(API))API=CatPawSite.primary;if(typeof DEFAULT_IMG==="string"&&CatPawSite.imageFallback)DEFAULT_IMG=CatPawSite.imageFallback;if(__cpSourceMetadata&&__cpSourceMetadata.globalParams){var __siteParam=__cpSourceMetadata.globalParams.find(function(p){return p.name==="site"});if(__siteParam)__siteParam.value=CatPawSite.primary}}if(CatPawSite.monitorName){getSite=function(params){return __cpCurrentSite(params)};if(typeof panPrepareSite==="function")panPrepareSite=async function(params){return __cpCurrentSite(params)};if(typeof panMonitorSites==="function")panMonitorSites=async function(){var sites={};sites[CatPawSite.monitorName]={best_url:__cpCurrentSite(),urls:CatPawSite.urls.map(function(url){return{url:url}})};return sites}}if(CatPawLocal.id==="guazi"){
APP_CONFIG.baseURLs=CatPawSite.urls.slice();APP_CONFIG.baseURL=CatPawSite.primary;APP_CONFIG.thirdPartyDomainURL="";Widget.storage.remove(DOMAIN_STORAGE_KEY);loadRemoteDomains=async function(){return[]}}(function(){var labels={quark:"夸克网盘",baidu:"百度网盘",uc:"UC网盘",115:"115网盘",123:"123网盘",aliyun:"阿里云盘",ali:"阿里云盘",alipan:"阿里云盘",xunlei:"迅雷网盘",guangya:"光鸭网盘",yidong:"移动云盘",mobile:"移动云盘",tianyi:"天翼云盘"};if(typeof providerName==="function"){var originalProviderName=providerName;providerName=function(provider){return labels[provider]||originalProviderName(provider)}}if(typeof playbackLineName==="function"){var originalPlaybackLineName=playbackLineName;playbackLineName=function(provider){return labels[provider]||originalPlaybackLineName(provider)}}})();if(typeof cpShared==="function")cpShared=function(){return __cpReadCommon()||{}};if(typeof cpAccounts==="function"){var __cpOriginalLocalAccounts=cpAccounts;cpAccounts=function(){if(cpSetting("credentialSource","shared")==="local")return __cpOriginalLocalAccounts()
;var common=__cpReadCommon()||{};return CP_FIELDS.map(function(key){return String(common[key]||"").trim()})}}return{metadata:__cpSourceMetadata,callbacks:{loadHome:typeof loadHome==="function"?loadHome:null,loadHj:typeof loadHj==="function"?loadHj:null,loadMovie:typeof loadMovie==="function"?loadMovie:null,loadZy:typeof loadZy==="function"?loadZy:null,loadDm:typeof loadDm==="function"?loadDm:null,loadLl:typeof loadLl==="function"?loadLl:null,loadDj:typeof loadDj==="function"?loadDj:null,loadResource:typeof loadResource==="function"?loadResource:null,search:typeof search==="function"?search:null,loadDetail:typeof loadDetail==="function"?loadDetail:null}}}async function loadHome(params){return __cpInvoke("loadHome",params)}async function loadHj(params){return __cpInvoke("loadHj",params)}async function loadMovie(params){return __cpInvoke("loadMovie",params)}async function loadZy(params){return __cpInvoke("loadZy",params)}async function loadDm(params){return __cpInvoke("loadDm",params)}
async function loadLl(params){return __cpInvoke("loadLl",params)}async function loadDj(params){return __cpInvoke("loadDj",params)}async function loadResource(params){return __cpInvoke("loadResource",params)}async function search(params){return __cpInvoke("search",params)}async function loadDetail(link){return __cpInvoke("loadDetail",link)}
