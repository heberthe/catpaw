import {readFile,writeFile,mkdir} from 'node:fs/promises';
const root = new URL('../',import.meta.url);
const sources = JSON.parse(await readFile(new URL('config/upstream-manifests.json',root),'utf8'));
const runtime = await readFile(new URL('src/wrapper-runtime.js',root),'utf8');
const publicBase = (process.env.REX_PUBLIC_BASE || 'https://raw.githubusercontent.com/heberthe/catpaw/refs/heads/main/rex').replace(/\/+$/,'');
if (!/^https:\/\/[^\s?#@]+$/.test(publicBase)) throw Error('REX_PUBLIC_BASE 必须是无账号/查询串的 HTTPS 发布目录');
const knownParam = ['name','title','type','description','value','enumOptions','placeholders','belongTo','startPage'];
function cleanParam(p) {
  const out = Object.fromEntries(Object.entries(p).filter(([key])=>knownParam.includes(key)));
  if (out.value != null) out.value = String(out.value);
  for (const key of ['enumOptions','placeholders']) if(out[key]) out[key]=out[key].map(v=>({title:String(v.title),value:String(v.value)}));
  return out;
}
const widgets=[];
await mkdir(new URL('rex/modules/',root),{recursive:true});
for (const record of sources) {
  const upstream=record.metadata;
  const metadata={
    id:'com.catpaw.'+record.id,title:record.title,version:'1.0.0',requiredVersion:upstream.requiredVersion||'0.0.1',
    description:upstream.description||record.title,author:'CatPaw（原作：'+(upstream.author||'参考源作者')+'）',
    ...(upstream.detailCacheDuration!=null?{detailCacheDuration:upstream.detailCacheDuration}:{}),
    ...(upstream.globalParams?{globalParams:upstream.globalParams.map(cleanParam)}:{}),
    modules:(upstream.modules||[]).map(m=>({id:m.id,title:m.title,functionName:m.functionName,...(m.type?{type:m.type}:{}),...(m.cacheDuration!=null?{cacheDuration:Number(m.cacheDuration)}:{}),params:(m.params||[]).map(cleanParam)})),
    ...(upstream.search?{search:{id:'search',title:upstream.search.title||'搜索',functionName:upstream.search.functionName,params:(upstream.search.params||[]).map(cleanParam)}}:{})
  };
  const callbacks=[...new Set(metadata.modules.map(m=>m.functionName).concat(metadata.search?[metadata.search.functionName]:[],record.id==='accounts'?[]:['loadDetail']))];
  const locator={id:record.id,title:record.title,url:record.url,upstreamVersion:upstream.version,callbacks};
  const functions=callbacks.map(name=>{
    if(!/^[A-Za-z_$][\w$]*$/.test(name))throw Error('回调名无效');
    return 'async function '+name+'('+ (name==='loadDetail'?'link':'params') +') { return __cpInvoke('+JSON.stringify(name)+', '+(name==='loadDetail'?'link':'params')+'); }';
  }).join('\n');
  const file='catpaw.'+record.id+'.js';
  const text='// '+record.title+' — CatPaw 独立封装，原业务实现及源地址保持不变。\n// 原作版本 '+upstream.version+'；参考 '+record.url+'\n'+
    'var WidgetMetadata = '+JSON.stringify(metadata,null,2)+';\n\n'+
    'var CatPawUpstream = '+JSON.stringify(locator,null,2)+';\n\n'+runtime+'\n\n'+functions+'\n';
  await writeFile(new URL('rex/modules/'+file,root),text);
  widgets.push({id:metadata.id,title:metadata.title,description:metadata.description,requiredVersion:metadata.requiredVersion,version:metadata.version,author:metadata.author,url:publicBase+'/modules/'+file});
}
const subscription={name:'CatPaw · 影视与网盘',title:'CatPaw · 影视与网盘',description:'只收录参考订阅中的影视与网盘。每个来源一个独立明文 JS；保留原业务逻辑和源地址。',widgets};
await writeFile(new URL('rex/catpaw.rex',root),JSON.stringify(subscription,null,2)+'\n');
console.log('Built '+widgets.length+' independent JS modules and rex/catpaw.rex.');
