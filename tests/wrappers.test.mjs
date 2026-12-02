import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {pathToFileURL} from 'node:url';
const root=new URL('../',import.meta.url);
const skill=process.env.REX_SKILL_HOME||path.join(os.homedir(),'.codex/skills/rex-modules');
const {runModule}=await import(pathToFileURL(path.join(skill,'scripts/node-runner.mjs')));
const {validateManifest,assemble}=await import(pathToFileURL(path.join(skill,'scripts/lib/core/contracts.mjs')));
const records=JSON.parse(await readFile(new URL('config/upstream-manifests.json',root),'utf8'));
const collection=JSON.parse(await readFile(new URL('rex/catpaw.rex',root),'utf8'));
const inventory=JSON.parse(await readFile(new URL('analysis/uou-inventory.json',root),'utf8'));
const modules=new Map();
for(const record of records){const source=await readFile(new URL('rex/modules/catpaw.'+record.id+'.js',root),'utf8');const {manifest}=await runModule({source,mode:'offline'});modules.set(record.id,{source,manifest,record});}
const original=(url,code)=>({method:'request',match:{url,method:'GET'},response:{statusCode:200,data:code}});
async function run(id,fn,args,fixtures=[],snapshot){const item=modules.get(id);return runModule({source:item.source,mode:'offline',functionName:fn,argument:args,fixtures,snapshot,timeout:20000});}

test('subscription contains exactly the 13 selected source modules, each in its own file',()=>{
  assert.equal(collection.widgets.length,13);
  assert.deepEqual(collection.widgets.map(w=>w.id),records.map(r=>'com.catpaw.'+r.id));
  for(const widget of collection.widgets){assert.match(widget.title,/^(影视|网盘)\s*-/);assert.match(widget.url,/\/rex\/modules\/catpaw\.[a-z]+\.js$/);}
  assert.ok(!collection.widgets.some(w=>/^(AV|短剧)/.test(w.title)));
  assert.equal(new Set(collection.widgets.map(w=>w.url)).size,13);
});
for(const record of records)test(record.id+' is valid standalone Rex metadata, with original entry/parameter structure',()=>{
  const {source,manifest}=modules.get(record.id);
  assert.deepEqual(validateManifest(manifest),[]);
  assert.equal(manifest.id,'com.catpaw.'+record.id);
  assert.deepEqual(manifest.modules.map(m=>[m.id,m.functionName]),record.metadata.modules.map(m=>[m.id,m.functionName]));
  assert.ok(source.includes(record.url));
  assert.ok(!source.includes('catpaw-open'));
});
for(const record of records){
  const reference=inventory.modules.find(m=>m.url===record.url);
  let referenceExists=true;try{await access(new URL(reference.file,root));}catch(_){referenceExists=false;}
  test(record.id+' original initialization remains private and all callbacks resolve offline',{skip:!referenceExists},async()=>{
  const {source,manifest}=modules.get(record.id),entry=inventory.modules.find(m=>m.url===record.url);
  const code=await readFile(new URL(entry.file,root),'utf8');
  const extra='\nasync function probe(){var instance=await __cpLoadOriginal();return {outer:WidgetMetadata.id,inner:instance.metadata.id,callbacks:Object.keys(instance.callbacks).filter(function(k){return typeof instance.callbacks[k]==="function";})};}';
  const out=await runModule({source:source+extra,mode:'offline',functionName:'probe',fixtures:[original(record.url,code)],timeout:20000});
  assert.equal(out.result.outer,manifest.id);
  assert.equal(out.result.inner,record.metadata.id);
  for(const m of manifest.modules)assert.ok(out.result.callbacks.includes(m.functionName),m.functionName+' should be exported');
  assert.equal(out.calls.length,1,'only the public source fetch is performed');
});
}
test('business callback receives original params and link, not reimplemented URLs',async()=>{
  const item=modules.get('juwu'),code='WidgetMetadata={id:"original",modules:[]}; async function loadLatest(p){return [{id:p.page,type:"url",title:p.keyword,link:"juwu:100"}];} async function loadDetail(link){return {id:100,type:"url",title:link,link:link};}';
  const out=await run('juwu','loadLatest',{page:'2',keyword:'测试'},[original(item.record.url,code)]);
  assert.equal(out.result[0].id,'2');assert.equal(out.result[0].title,'测试');assert.equal(out.result[0].link,'juwu:100');
  const detail=await run('juwu','loadDetail','juwu:100',[],out.snapshot);
  assert.equal(detail.result.title,'juwu:100');assert.equal(detail.calls.length,0,'cached source reloads in a fresh VM');
});
test('source-specific credentials remain source params; fetching source never sends Cookie',async()=>{
  const item=modules.get('muou'),code='WidgetMetadata={id:"original",modules:[]}; async function loadCategory(p){return [{id:1,type:"url",title:p.quarkCookie,link:"muou:test"}];}';
  const params=assemble(item.manifest,item.manifest.modules[0],{}, {quarkCookie:'TEST-COOKIE'});
  const out=await run('muou','loadCategory',params,[original(item.record.url,code)]);
  assert.equal(out.result[0].title,'TEST-COOKIE');assert.equal(out.calls[0].params.headers.Cookie,undefined);
});
test('missing callback does not accidentally recurse into the outer wrapper',async()=>{
  const item=modules.get('juwu');
  await assert.rejects(run('juwu','loadLatest',{},[original(item.record.url,'WidgetMetadata={id:"original",modules:[]};')]),/未提供 loadLatest/);
});
test('invalid/encrypted source is rejected instead of overwriting own metadata',async()=>{
  for(const code of ['REXENC\n{}\nAAAA','',null])await assert.rejects(run('juwu','loadLatest',{},[original(modules.get('juwu').record.url,code)]),/不是可运行的明文/);
});
test('null detail is normalized to [] without changing source semantics',async()=>{
  const item=modules.get('juwu'),code='WidgetMetadata={id:"original",modules:[]}; async function loadDetail(link){return null;}';
  const out=await run('juwu','loadDetail','juwu:missing',[original(item.record.url,code)]);assert.deepEqual(out.result,[]);
});
test('upstream network failures are not silently marked as successful results',async()=>{
  const item=modules.get('juwu');
  await assert.rejects(run('juwu','loadLatest',{},[{method:'request',match:{url:item.record.url},response:{statusCode:503,data:''}}]),/HTTP 503/);
});
