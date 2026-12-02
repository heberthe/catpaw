/*! 影视 - 韩剧巴士 — CatPaw 1.1.0，本地业务实现。原作：宝宝巴士 | t.me/nostremby。 */
var WidgetMetadata = {
  "id": "com.catpaw.hanju",
  "title": "影视 - 韩剧巴士",
  "version": "1.1.0",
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
  }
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

function __cpOrigin(value){var match=/^(https:\/\/[^\s/?#@]+)\/?$/i.exec(String(value||"").trim());return match?match[1]:""}function __cpSiteCandidates(){return(CatPawSite.urls||[]).map(__cpOrigin).filter(Boolean)}function __cpCurrentSite(params){var candidates=__cpSiteCandidates(),incoming=__cpOrigin(params&&params.site),saved=Widget.storage.get("catpaw.local.site");if(incoming&&!candidates.includes(incoming)){Widget.storage.set("catpaw.local.site",incoming);return incoming}if(params&&Object.prototype.hasOwnProperty.call(params,"site")&&!String(params.site||"").trim()&&saved&&!candidates.includes(saved)){Widget.storage.remove("catpaw.local.site");saved=null}if(saved&&(!incoming||candidates.includes(saved)))return saved;return __cpOrigin(CatPawSite.primary)||incoming||candidates[0]||""}function __cpTextBody(data){var text=typeof data==="string"?data:data&&typeof data.data==="string"?data.data:JSON.stringify(data||"");if(text.charAt(0)==='"'){try{var parsed=JSON.parse(text);if(typeof parsed==="string")text=parsed}catch(_){}}return text}function __cpMakeWidget(native){var proxy=Object.assign({},native),http=Object.assign({},native.http),known=__cpSiteCandidates();async function request(options){var url=String(options.url||""),match=/^(https:\/\/[^/?#]+)([\s\S]*)$/.exec(url),headers=options.headers||{},cookie=Object.keys(headers).some(function(key){return/^(?:cookie|authorization|proxy-authorization|token|x-token|x-api-key|api-key)$/i.test(key)})||/[?&](?:access_token|token|auth|password|pwd|username|key)=/i.test(url);if(CatPawLocal.id==="guazi"||!match||String(options.method||"GET").toUpperCase()!=="GET"||cookie||!known.includes(match[1])||known.length<2)return native.http.request(options);var active=__cpCurrentSite(),candidates=Array.from(new Set([active,match[1]].concat(known))).filter(function(x){return known.includes(x)}),last;for(var i=0;i<candidates.length;i++){var host=candidates[i],next=Object.assign({},options,{url:host+match[2],headers:Object.assign({},headers)});Object.keys(next.headers).forEach(function(key){if(key.toLowerCase()==="referer"&&known.some(function(h){return String(next.headers[key]).indexOf(h+"/")===0}))next.headers[key]=host+"/"});try{var response=await native.http.request(next),text=__cpTextBody(response.data);if(!text.trim()||/<title>\s*(?:just a moment|403 forbidden)|<(?:script|div)[^>]*(?:id|src)=["'][^"']*cf-chl-/i.test(text))throw new Error("站点无响应或触发访问验证");Widget.storage.set("catpaw.local.site",host);if(/^\s*<(?:!doctype|html)/i.test(text))response=Object.assign({},response,{data:text});return response}catch(error){last=error;console.warn(CatPawLocal.title+" 候选域名不可用："+host)}}throw new Error(CatPawLocal.title+" 所有本地域名请求失败："+(last&&last.message||"网络错误"))}http.request=request;http.get=function(url,options){options=options||{};var requestOptions=Object.assign({},options,{url:url,method:"GET"});if(!requestOptions.timeout||requestOptions.timeout>40)requestOptions.timeout=20;return request(requestOptions)};proxy.http=http;return proxy}var __cpInstance=null;function __cpLoadImplementation(){if(!__cpInstance){__cpInstance=__cpCreateImplementation(__cpMakeWidget(Widget),console);Widget.storage.remove("catpaw.wrapper.source."+CatPawLocal.id)}return __cpInstance}function __cpRememberParams(params){if(!params||typeof params!=="object"||Array.isArray(params))return;var saved=Widget.storage.get("catpaw.wrapper.params")||{};(WidgetMetadata.globalParams||[]).forEach(function(p){if(Object.prototype.hasOwnProperty.call(params,p.name))saved[p.name]=String(params[p.name])});Widget.storage.set("catpaw.wrapper.params",saved)}function __cpDefaults(declaration,caller){var params=Object.assign({},caller||{}),saved=Widget.storage.get("catpaw.wrapper.params")||{};Object.keys(saved).forEach(function(name){if(!Object.prototype.hasOwnProperty.call(params,name))params[name]=saved[name]});(WidgetMetadata.globalParams||[]).concat(declaration&&declaration.params||[]).forEach(function(p){if(Object.prototype.hasOwnProperty.call(params,p.name))return;var conditions=Array.isArray(p.belongTo)?p.belongTo:p.belongTo?[p.belongTo]:[];if(conditions.some(function(b){return Array.isArray(b.value)&&!b.value.includes(params[b.paramName])}))return;if(p.value!=null)params[p.name]=String(p.value);else if(p.type==="enumeration"&&p.enumOptions&&p.enumOptions.length)params[p.name]=String(p.enumOptions[0].value);else if(p.type==="input")params[p.name]=""});return params}var __cpMediaKeys="id name avatar avatarUrl profilePath role type title subtitle description coverUrl coverRatio posterPath posterUrl posterURL posterurl poster_url detailPoster detailPosterPath detailPosterUrl detailPosterURL detail_poster detail_poster_path backdropPath backdropPaths backdropImageUrls releaseDate mediaType media_type rating genreTitle genreItems genres categories peoples people actors cast duration durationText trailers trailerItems trailerUrl trailerUrls remoteTrailers previewUrl albumMotionArtwork videoUrl link season seasonIndex seasonNumber episode childItems customHeaders headers episodeItems tracks relatedItems language playerType externalSubtitles subtitleTracks subtitles".split(" ");function __cpMedia(item){if(!item||typeof item!=="object"||Array.isArray(item))return item;var output={};Object.keys(item).forEach(function(key){if(__cpMediaKeys.includes(key))output[key]=item[key]});if(output.season==null&&item.seasonNumber!=null)output.season=item.seasonNumber;if(output.episode==null&&item.episodeNumber!=null&&Number.isInteger(Number(item.episodeNumber)))output.episode=Number(item.episodeNumber);["episodeItems","childItems","relatedItems","tracks"].forEach(function(key){if(Array.isArray(output[key]))output[key]=output[key].map(__cpMedia)});return output}function __cpResult(name,result,declaration){if(result==null)return[];if(declaration&&declaration.type==="stream"){if(!Array.isArray(result))throw new Error("播放资源返回结构无效");var keys=["name","url","description","customHeaders","headers","playerType","subtitles","subtitleTracks","externalSubtitles"];var lines=result.filter(function(x){return x&&typeof x.url==="string"&&x.url.trim()}).map(function(x){var out={};keys.forEach(function(k){if(x[k]!=null)out[k]=x[k]});if(!out.name)out.name=CatPawLocal.title;return out});if(result.length&&!lines.length)throw new Error("未获取到可用播放地址，请检查站点、分享或账号配置");return lines}return Array.isArray(result)?result.map(__cpMedia):__cpMedia(result)}function __cpLegacyPanSouLink(value){if(CatPawLocal.id!=="pansou"||typeof value!=="string"||value.indexOf("quanpan:")!==0)return value;try{var data=JSON.parse(decodeURIComponent(value.slice(8)));if(data.site!=="https://bus.wulii.eu.cc")return value;data.site=CatPawSite.primary;return"pansou:"+encodeURIComponent(JSON.stringify(data))}catch(_){return value}}async function __cpInvoke(name,argument){if(name==="loadDetail")argument=__cpLegacyPanSouLink(argument);else if(argument&&typeof argument==="object"&&argument.link)argument=Object.assign({},argument,{link:__cpLegacyPanSouLink(argument.link)});if(name==="loadHome"&&["hanju","ikanbot","jianpian"].includes(CatPawLocal.id)&&Number(argument&&argument.page||1)>1)return[];var instance=__cpLoadImplementation(),callback=instance.callbacks[name];if(typeof callback!=="function"){if(name==="loadDetail")return[];throw new Error(CatPawLocal.title+" 本地实现未提供 "+name)}var declaration=WidgetMetadata.modules.find(function(m){return m.functionName===name});if(WidgetMetadata.search&&WidgetMetadata.search.functionName===name)declaration=WidgetMetadata.search;if(name!=="loadDetail"){__cpRememberParams(argument);argument=__cpDefaults(declaration,argument);if(CatPawLocal.id==="pansou"&&argument.site==="https://bus.wulii.eu.cc"){argument=Object.assign({},argument,{site:CatPawSite.primary});__cpRememberParams(argument)}}return __cpResult(name,await callback(argument),declaration)}function __cpCreateImplementation(Widget,console){var WidgetMetadata;var loadHome,loadHj,loadMovie,loadZy,loadDm,loadLl,loadDj,loadResource,search,loadDetail;function CpURLSearchParams(input,onChange){this._items=[];this._onChange=onChange||function(){};var self=this;if(typeof input==="string")input.replace(/^\?/,"").split("&").filter(Boolean).forEach(function(part){var at=part.indexOf("="),key=at<0?part:part.slice(0,at),value=at<0?"":part.slice(at+1);function decode(s){try{return decodeURIComponent(s.replace(/\+/g," "))}catch(_){return s}}self._items.push([decode(key),decode(value)])});else if(Array.isArray(input))input.forEach(function(pair){self._items.push([String(pair[0]),String(pair[1])])});else if(input&&typeof input==="object")Object.keys(input).forEach(function(k){self._items.push([k,String(input[k])])})}CpURLSearchParams.prototype.get=function(key){var pair=this._items.find(function(x){return x[0]===String(key)});return pair?pair[1]:null};CpURLSearchParams.prototype.getAll=function(key){return this._items.filter(function(x){return x[0]===String(key)}).map(function(x){return x[1]})};CpURLSearchParams.prototype.has=function(key){return this.get(key)!==null};CpURLSearchParams.prototype.append=function(key,value){this._items.push([String(key),String(value)]);this._onChange()};CpURLSearchParams.prototype.set=function(key,value){key=String(key);var first=this._items.findIndex(function(x){return x[0]===key});this._items=this._items.filter(function(x,i){return x[0]!==key||i===first});if(first<0)this._items.push([key,String(value)]);else this._items[first]=[key,String(value)];this._onChange()};CpURLSearchParams.prototype.delete=function(key){this._items=this._items.filter(function(x){return x[0]!==String(key)});this._onChange()};CpURLSearchParams.prototype.forEach=function(fn){this._items.forEach(function(x){fn(x[1],x[0])})};CpURLSearchParams.prototype.entries=function(){return this._items[Symbol.iterator]()};CpURLSearchParams.prototype[Symbol.iterator]=CpURLSearchParams.prototype.entries;CpURLSearchParams.prototype.toString=function(){function encode(s){return encodeURIComponent(s).replace(/[!'()~]/g,function(c){return"%"+c.charCodeAt(0).toString(16).toUpperCase()}).replace(/%20/g,"+")}return this._items.map(function(x){return encode(x[0])+"="+encode(x[1])}).join("&")};function CpURL(value,base){var text=String(value).trim(),parent=base?new CpURL(String(base)):null;if(/^\/\//.test(text))text=(parent?parent.protocol:"https:")+text;if(!/^[a-z][a-z0-9+.-]*:/i.test(text)){if(!parent)throw new Error("URL 缺少基准地址");if(text.charAt(0)==="#")text=parent.origin+parent.pathname+parent.search+text;else if(text.charAt(0)==="?")text=parent.origin+parent.pathname+text;else text=parent.origin+(text.charAt(0)==="/"?"":parent.pathname.replace(/[^/]*$/,""))+text}var match=/^([a-z][a-z0-9+.-]*:)\/\/([^/?#]+)([^?#]*)(\?[^#]*)?(#.*)?$/i.exec(text);if(!match)throw new Error("URL 格式无效");this.protocol=match[1].toLowerCase();var authority=match[2],at=authority.lastIndexOf("@");this.username="";this.password="";if(at>=0){var auth=authority.slice(0,at).split(":");this.username=auth[0];this.password=auth.slice(1).join(":");authority=authority.slice(at+1)}var host=/^(\[[^\]]+\]|[^:]+)(?::(\d+))?$/.exec(authority);if(!host)throw new Error("URL 主机无效");this.hostname=host[1].toLowerCase();this.port=host[2]||"";if(this.protocol==="https:"&&this.port==="443"||this.protocol==="http:"&&this.port==="80")this.port="";if(/[\s\\]/.test(this.hostname)||Number(this.port)>65535)throw new Error("URL 主机无效");var parts=(match[3]||"/").split("/"),normalized=[];parts.forEach(function(p){if(p==="..")normalized.pop();else if(p!==".")normalized.push(p)});this.pathname=normalized.join("/")||"/";if(this.pathname.charAt(0)!=="/")this.pathname="/"+this.pathname;this._search=match[4]||"";this.hash=match[5]||"";this._makeParams()}CpURL.prototype._makeParams=function(){var self=this;this.searchParams=new CpURLSearchParams(this._search,function(){var s=self.searchParams.toString();self._search=s?"?"+s:""})};Object.defineProperties(CpURL.prototype,{host:{get:function(){return this.hostname+(this.port?":"+this.port:"")}},origin:{get:function(){return this.protocol+"//"+this.host}},search:{get:function(){return this._search},set:function(value){this._search=value?String(value).charAt(0)==="?"?String(value):"?"+value:"";this._makeParams()}},href:{get:function(){return this.protocol+"//"+(this.username?this.username+(this.password?":"+this.password:"")+"@":"")+this.host+this.pathname+this.search+this.hash},set:function(value){var next=new CpURL(value);Object.assign(this,next);this._makeParams()}}});CpURL.prototype.toString=function(){return this.href};var URL=typeof globalThis.URL==="function"?globalThis.URL:CpURL;var URLSearchParams=typeof globalThis.URLSearchParams==="function"?globalThis.URLSearchParams:CpURLSearchParams;CpURL.prototype.toJSON=function(){return this.href};WidgetMetadata={id:"forward.hanju84.tut",title:"影视 - 韩剧巴士",version:"1.1.0",requiredVersion:"0.0.1",description:"韩剧 | t.me/nostremby",author:"宝宝巴士 | t.me/nostremby",site:"https://t.me/nostremby",logo:"https://www.hanju84.cc/favicon.ico",detailCacheDuration:180,modules:[{id:"home",title:"首页推荐",functionName:"loadHome",cacheDuration:600,params:[{name:"page",title:"页码",type:"page"}]},{id:"hj",title:"韩剧",functionName:"loadHj",cacheDuration:600,params:[{name:"page",title:"页码",type:"page"},{name:"sub",title:"子类",type:"enumeration",value:"",enumOptions:[{title:"全部",value:""},{title:"韩国剧",value:"16"},{title:"国产剧",value:"12"},{title:"香港剧",value:"13"},{title:"日本剧",value:"15"},{title:"欧美剧",value:"17"},{title:"泰国剧",value:"19"}]},{name:"by",title:"排序",type:"enumeration",value:"",enumOptions:[{title:"默认",value:""},{title:"最近更新",value:"time"},{title:"最多播放",value:"hits"},{title:"最好评",value:"score"}]}]},{id:"movie",title:"韩国电影",functionName:"loadMovie",cacheDuration:600,params:[{name:"page",title:"页码",type:"page"},{name:"sub",title:"类型",type:"enumeration",value:"",enumOptions:[{title:"全部",value:""},{title:"剧情片",value:"10"},{title:"喜剧片",value:"6"},{title:"动作片",value:"5"},{title:"爱情片",value:"7"},{title:"恐怖片",value:"9"},{title:"科幻片",value:"8"},{title:"纪录片",value:"22"},{title:"动画片",value:"33"}]},{name:"by",title:"排序",type:"enumeration",value:"",enumOptions:[{title:"默认",value:""},{title:"最近更新",value:"time"},{title:"最多播放",value:"hits"},{title:"最好评",value:"score"}]}]},{id:"zy",title:"综艺",functionName:"loadZy",cacheDuration:600,params:[{name:"page",title:"页码",type:"page"},{name:"sub",title:"子类",type:"enumeration",value:"",enumOptions:[{title:"全部",value:""},{title:"日韩综艺",value:"25"},{title:"内地综艺",value:"23"},{title:"港台综艺",value:"24"},{title:"欧美综艺",value:"26"}]}]},{id:"dm",title:"动漫",functionName:"loadDm",cacheDuration:600,params:[{name:"page",title:"页码",type:"page"},{name:"sub",title:"子类",type:"enumeration",value:"",enumOptions:[{title:"全部",value:""},{title:"日韩动漫",value:"30"},{title:"国产动漫",value:"28"},{title:"欧美动漫",value:"31"}]}]},{id:"ll",title:"理论片",functionName:"loadLl",cacheDuration:600,params:[{name:"page",title:"页码",type:"page"}]},{id:"dj",title:"短剧",functionName:"loadDj",cacheDuration:600,params:[{name:"page",title:"页码",type:"page"}]},{id:"loadResource",title:"播放资源",functionName:"loadResource",type:"stream",cacheDuration:0,params:[]}],search:{title:"搜索",functionName:"search",params:[{name:"keyword",title:"关键词",type:"input"},{name:"page",title:"页码",type:"page"}]}};var HOSTS=["https://www.hanju84.cc","https://hanju84.cc","https://m.hanju84.cc"];var HOST=HOSTS[0];var UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";function t(v){return String(v==null?"":v).trim()}function hdr(ref){return{"User-Agent":UA,Accept:"text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8","Accept-Language":"zh-CN,zh;q=0.9",Referer:ref||HOST+"/"}}function absUrl(u){u=t(u);if(!u||u.indexOf("data:")===0)return"";if(u.indexOf("//")===0)return"https:"+u;if(u.charAt(0)==="/")return HOST+u;if(!/^https?:\/\//i.test(u))return HOST+"/"+u;return u}function clean(text){if(!text)return"";text=String(text).replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'");text=text.replace(/<[^>]+>/g," ");return text.replace(/\s+/g," ").trim()}async function getHtml(url){var tryHosts=[HOST].concat(HOSTS.filter(function(h){return h!==HOST}));var lastErr=null;for(var i=0;i<tryHosts.length;i++){var h=tryHosts[i];var full=url;if(url.indexOf("http")!==0)full=h+(url.charAt(0)==="/"?url:"/"+url);else full=url.replace(/^https?:\/\/[^/]+/,h);try{var res=await Widget.http.get(full,{headers:hdr(h+"/")});var html="";if(typeof res==="string")html=res;else if(res&&typeof res.data==="string")html=res.data;else if(res&&res.data!=null)html=String(res.data);if(html&&html.length>400){HOST=h;return html}}catch(e){lastErr=e}}if(lastErr)throw lastErr;return""}function showUrl(tid,by,page){var f=["","","","","","","","","","","",""];f[0]=String(tid||"");f[2]=by||"";f[8]=page&&Number(page)>1?String(page):"";return HOST+"/show-"+f.join("-")+".html"}function searchUrl(wd,page){var f=["","","","","","","","","","","","","",""];f[0]=encodeURIComponent(wd);f[10]=page&&Number(page)>1?String(page):"";return HOST+"/s-"+f.join("-")+".html"}function pickCover(block){var s=String(block||"");var m=/data-bg=["']([^"']+)["']/.exec(s)||/data-original=["']([^"']+)["']/.exec(s)||/data-src=["']([^"']+)["']/.exec(s)||/<img[^>]+src=["']([^"']+)["']/.exec(s);if(!m)return"";return absUrl(m[1])}function parseList(html){var vods=[];var seen={};html=String(html||"");var blocks=html.match(/<div[^>]*class="[^"]*cover_box[^"]*"[^>]*>[\s\S]{0,1000}?<\/h6>/gi)||[];for(var i=0;i<blocks.length;i++){var blk=blocks[i];var vm=/href="\/v-(\d+)\.html"/.exec(blk);if(!vm)continue;var vid=vm[1];if(seen[vid])continue;var tm=/class="[^"]*title[^"]*"[^>]*>([\s\S]*?)<\/a>/.exec(blk);var name=clean(tm?tm[1]:"");if(!name)continue;var pic=pickCover(blk);var rm=/class="[^"]*label[^"]*"[^>]*>([\s\S]*?)<\/span>/.exec(blk);seen[vid]=1;vods.push({id:"hj://"+vid,type:"url",title:name,coverUrl:pic,posterPath:pic,description:clean(rm?rm[1]:""),mediaType:"tv",link:"hj://"+vid})}if(vods.length)return vods;var re=/<a[^>]*class="[^"]*title[^"]*"[^>]*href="\/v-(\d+)\.html"[^>]*>([\s\S]*?)<\/a>/gi;var m;while(m=re.exec(html)){if(seen[m[1]])continue;seen[m[1]]=1;vods.push({id:"hj://"+m[1],type:"url",title:clean(m[2]),mediaType:"tv",link:"hj://"+m[1]})}return vods}async function loadByTid(tid,params){params=params||{};var page=Number(params.page)||1;var real=t(params.sub)||String(tid);var by=t(params.by);return parseList(await getHtml(showUrl(real,by,page)))}async function loadHome(){return parseList(await getHtml(HOST+"/"))}async function loadHj(params){return loadByTid("2",params)}async function loadMovie(params){return loadByTid("1",params)}async function loadZy(params){return loadByTid("3",params)}async function loadDm(params){return loadByTid("4",params)}async function loadLl(params){return loadByTid("20",params)}async function loadDj(params){return loadByTid("27",params)}async function search(params){params=params||{};var keyword=t(params.keyword);if(!keyword)return[];var page=Number(params.page)||1;var html=await getHtml(searchUrl(keyword,page));return parseList(html)}function parseHj(link){var raw=t(link).replace(/^hj:\/\//,"");var p=raw.split("|");return{id:t(p[0]).replace(/\D/g,""),path:t(p[1]||"")}}function isVideo(url){if(!url)return false;var u=url.toLowerCase().split("?")[0];return/\.(m3u8|mp4|flv|ts|mkv|avi)$/.test(u)}async function resolvePlay(pathOrUrl){var pageUrl=absUrl(pathOrUrl);var html=await getHtml(pageUrl);var real="";var im=/<iframe[^>]+src="([^"]+)"/i.exec(html);if(im){var src=im[1].replace(/&amp;/g,"&");var q=/[?&]url=([^&"']+)/.exec(src);if(q){try{real=decodeURIComponent(q[1])}catch(e){real=q[1]}}else if(isVideo(src))real=src;else real=absUrl(src)}if(!real||real.indexOf("http")!==0){var pm=/var\s+player_\w+\s*=\s*(\{[\s\S]*?\})\s*[;<]/.exec(html);if(pm){try{var data=JSON.parse(pm[1]);var u=data.url||"";var enc=Number(data.encrypt||0);if(enc===1){try{u=decodeURIComponent(u)}catch(e){}}else if(enc===2){try{u=decodeURIComponent(atob(u))}catch(e2){try{u=atob(u)}catch(e3){}}}if(u)real=u}catch(e){}}}if(!real){var mm=/(https?:\/\/[^\s"'<>]+\.m3u8[^\s"'<>]*)/.exec(html)||/(https?:\/\/[^\s"'<>]+\.(?:mp4|flv|ts))/.exec(html);if(mm)real=mm[1]}return absUrl(real)}async function loadDetail(link){var p=parseHj(link);if(!p.id)return null;if(p.path){var playUrl=await resolvePlay(p.path);return{id:"hj://"+p.id+"|"+p.path,type:"url",title:"播放",mediaType:"tv",link:"hj://"+p.id+"|"+p.path,videoUrl:playUrl,customHeaders:hdr(HOST+"/")}}var html=await getHtml(HOST+"/v-"+p.id+".html");if(!html)return null;var name="";var nm=/<h1[^>]*class="[^"]*title[^"]*"[^>]*>\s*<a[^>]*>([\s\S]*?)<\/a>/.exec(html);if(nm)name=clean(nm[1]);if(!name){var tm=/<title>([\s\S]*?)<\/title>/.exec(html);if(tm)name=clean(tm[1]).split("_")[0].split("-")[0].trim()}var pic="";var pm=/<img[^>]+src="([^"]+)"[^>]*class="[^"]*cover[^"]*"/.exec(html)||/<img[^>]*class="[^"]*cover[^"]*"[^>]+src="([^"]+)"/.exec(html);if(pm)pic=absUrl(pm[1]);var remarks="";var rm=/class="[^"]*label[^"]*"[^>]*>([\s\S]*?)<\/span>/.exec(html);if(rm)remarks=clean(rm[1]);var content="";var cm=/class="[^"]*item[^"]*"[^>]*>\s*剧情\s*[：:]\s*<\/span>([\s\S]*?)<\/p>/.exec(html);if(cm)content=clean(cm[1]);var sources=[];var sm=/<ul[^>]*class="[^"]*play_from[^"]*"[^>]*>([\s\S]*?)<\/ul>/.exec(html);if(sm){var lis=sm[1].match(/<li[^>]*>[\s\S]*?<\/li>/gi)||[];for(var i=0;i<lis.length;i++){sources.push(clean(lis[i].replace(/<span[^>]*class="[^"]*badge[^"]*"[^>]*>[\s\S]*?<\/span>/gi,""))||"线路")}}var childItems=[];var blocks=html.match(/<ul[^>]*class="[^"]*play_list[^"]*"[^>]*>([\s\S]*?)<\/ul>/gi)||[];for(var bi=0;bi<blocks.length;bi++){var blk=blocks[bi];var eps=[];var er=/href="(\/p-[\d\-]+\.html)"[^>]*>([^<]*)<\/a>/gi;var em;while(em=er.exec(blk)){eps.push({href:em[1],txt:clean(em[2])||"播放"})}var srcName=sources[bi]||"线路"+(bi+1);for(var ei=0;ei<eps.length;ei++){childItems.push({id:"hj://"+p.id+"|"+eps[ei].href,type:"url",title:sources.length>1?srcName+" · "+eps[ei].txt:eps[ei].txt,mediaType:"tv",link:"hj://"+p.id+"|"+eps[ei].href})}}if(!childItems.length){childItems.push({id:"hj://"+p.id+"|/p-"+p.id+"-1-1.html",type:"url",title:"正片",mediaType:"tv",link:"hj://"+p.id+"|/p-"+p.id+"-1-1.html"})}var videoUrl="";try{var fp=childItems[0].link.replace(/^hj:\/\/\d+\|/,"");videoUrl=await resolvePlay(fp)}catch(e){}return{id:"hj://"+p.id,type:"url",title:name||p.id,coverUrl:pic,posterPath:pic,backdropPath:pic,posterUrl:pic,image:pic,pic:pic,cover:pic,description:[remarks,content].filter(Boolean).join("\n"),mediaType:"tv",link:"hj://"+p.id,videoUrl:videoUrl,customHeaders:hdr(HOST+"/"),episodeItems:childItems,childItems:childItems}}async function loadResource(params){var __raw=String(params&&(params.link||params.id)||"");if(!__raw&&params&&params.item)__raw=String(params.item.link||params.item.id||"");__raw=__raw.replace(/^\s+|\s+$/g,"");var __own=["hj"];var __domains=["hanju"];if(/^https?:\/\//i.test(__raw)){if(!__domains.length)return[];var __hit=false;var __low=__raw.toLowerCase();for(var __j=0;__j<__domains.length;__j++){if(__domains[__j]==="*"||__low.indexOf(__domains[__j])>=0){__hit=true;break}}if(!__hit)return[]}else if(/^magnet:/i.test(__raw)){var __magOk=false;for(var __k=0;__k<__own.length;__k++){if(__own[__k]==="bf"||__own[__k]==="bfplay"){__magOk=true;break}}if(!__magOk)return[]}else{var __m=__raw.match(/^([a-zA-Z][a-zA-Z0-9]{0,16}):/);if(!__m)return[];var __pref=__m[1].toLowerCase();var __ok=false;for(var __i=0;__i<__own.length;__i++){if(__pref===__own[__i]){__ok=true;break}}if(!__ok)return[]}params=params||{};var raw=t(params.link||params.id||params.url||"");if(!raw&&params.item)raw=t(params.item.link||params.item.id||"");var p=parseHj(raw);if(!p.id)return[];var path=p.path;if(!path){var html=await getHtml(HOST+"/v-"+p.id+".html");var m=/href="(\/p-[\d\-]+\.html)"/.exec(html||"");path=m?m[1]:"/p-"+p.id+"-1-1.html"}var playUrl=await resolvePlay(path);if(!playUrl)return[];return[{name:"播放",description:isVideo(playUrl)?"直链":"解析",url:playUrl,playerType:"app",customHeaders:hdr(HOST+"/")}]}if(CatPawSite.primary){if(typeof HOST==="string")HOST=CatPawSite.primary;if(typeof SITE==="string")SITE=CatPawSite.primary;if(typeof API==="string"&&/^https:\/\/[^/]+\/?$/.test(API))API=CatPawSite.primary;if(typeof DEFAULT_IMG==="string"&&CatPawSite.imageFallback)DEFAULT_IMG=CatPawSite.imageFallback;if(WidgetMetadata&&WidgetMetadata.globalParams){var __siteParam=WidgetMetadata.globalParams.find(function(p){return p.name==="site"});if(__siteParam)__siteParam.value=CatPawSite.primary}}if(CatPawSite.monitorName){getSite=function(params){return __cpCurrentSite(params)};if(typeof panPrepareSite==="function")panPrepareSite=async function(params){return __cpCurrentSite(params)};if(typeof panMonitorSites==="function")panMonitorSites=async function(){var sites={};sites[CatPawSite.monitorName]={best_url:__cpCurrentSite(),urls:CatPawSite.urls.map(function(url){return{url:url}})};return sites}}if(CatPawLocal.id==="guazi"){APP_CONFIG.baseURLs=CatPawSite.urls.slice();APP_CONFIG.baseURL=CatPawSite.primary;APP_CONFIG.thirdPartyDomainURL="";Widget.storage.remove(DOMAIN_STORAGE_KEY);loadRemoteDomains=async function(){return[]}}return{metadata:WidgetMetadata,callbacks:{loadHome:typeof loadHome==="function"?loadHome:null,loadHj:typeof loadHj==="function"?loadHj:null,loadMovie:typeof loadMovie==="function"?loadMovie:null,loadZy:typeof loadZy==="function"?loadZy:null,loadDm:typeof loadDm==="function"?loadDm:null,loadLl:typeof loadLl==="function"?loadLl:null,loadDj:typeof loadDj==="function"?loadDj:null,loadResource:typeof loadResource==="function"?loadResource:null,search:typeof search==="function"?search:null,loadDetail:typeof loadDetail==="function"?loadDetail:null}}}async function loadHome(params){return __cpInvoke("loadHome",params)}async function loadHj(params){return __cpInvoke("loadHj",params)}async function loadMovie(params){return __cpInvoke("loadMovie",params)}async function loadZy(params){return __cpInvoke("loadZy",params)}async function loadDm(params){return __cpInvoke("loadDm",params)}async function loadLl(params){return __cpInvoke("loadLl",params)}async function loadDj(params){return __cpInvoke("loadDj",params)}async function loadResource(params){return __cpInvoke("loadResource",params)}async function search(params){return __cpInvoke("search",params)}async function loadDetail(link){return __cpInvoke("loadDetail",link)}
