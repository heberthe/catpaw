// Run initialization only in the Rex skill's isolated, offline worker.
// HTTP has no fixtures: no upstream request or cloud mutation can succeed.
import {readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {pathToFileURL} from 'node:url';
const skill=process.env.REX_SKILL_HOME||path.join(os.homedir(),'.codex/skills/rex-modules');
const {runModule}=await import(pathToFileURL(path.join(skill,'scripts/node-runner.mjs')));
const inventory=JSON.parse(await readFile(new URL('../analysis/uou-inventory.json',import.meta.url),'utf8'));
const idsByFile={juwu_TuT:'juwu',Ikanbot_TuT:'ikanbot',Guazi_TuT:'guazi',Jianpian_TuT:'jianpian',Hanju84_TuT:'hanju',Quanpan_TuT:'quanpan',PanSou_TuT:'pansou',Muou_CatPaw_TuT:'muou',Wogg_TuT:'wogg',DriveAccounts_TuT:'accounts',Huajuan_TuT:'huajuan',TGChannels_TuT:'tg',Woniu_TuT:'woniu'};
const records=[];
for(let i=0;i<inventory.modules.length;i++){
  const entry=inventory.modules[i],id=idsByFile[path.basename(entry.file,'.js')];
  if(!id)throw Error('未知新来源，请先为它配置稳定 ID：'+entry.title);
  const source=await readFile(entry.file,'utf8');
  try{
    const out=await runModule({source,mode:'offline',timeout:20000});
    records.push({id:id,title:entry.title,url:entry.url,sha256:entry.sha256,bytes:entry.bytes,metadata:out.manifest});
    console.log(id,out.manifest.title,'modules:',(out.manifest.modules||[]).map(m=>m.id+':'+m.functionName).join(','),'globals:',(out.manifest.globalParams||[]).length);
  }catch(e){console.error(id,e.message);process.exitCode=1;}
}
if(records.length===inventory.modules.length)await writeFile(new URL('../config/upstream-manifests.json',import.meta.url),JSON.stringify(records,null,2)+'\n');
