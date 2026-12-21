import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
const root=path.resolve(import.meta.dirname,'..');
const work=path.join(root,'local-only/final-submission-build');
const modules=process.env.RUNTIME_NODE_MODULES;
if(!modules)throw new Error('Set RUNTIME_NODE_MODULES to the bundled runtime');
const {FileBlob,PresentationFile}=await import(pathToFileURL(path.join(modules,'@oai/artifact-tool/dist/artifact_tool.mjs')).href);
const helper=process.env.PRESENTATIONS_SKILL_DIR;
if(!helper)throw new Error('Set PRESENTATIONS_SKILL_DIR to the installed skill');
const {makeSpeakerNotesParagraphs,finalizePresentation}=await import(pathToFileURL(path.join(helper,'container_tools/artifact_tool_utils.mjs')).href);
await fs.mkdir(work,{recursive:true});
const sourceArg=process.argv.indexOf('--source');
const input=sourceArg>=0?path.resolve(process.argv[sourceArg+1]):path.join(root,'docs/showcase/Healthcare-Portal-Final.pptx');
const source=path.join(work,'source-'+Date.now()+'.pptx');
await fs.copyFile(input,source);
const data=JSON.parse(await fs.readFile(path.join(root,'docs/showcase/presentation.json'),'utf8'));
const original=data;
const presentation=await PresentationFile.importPptx(await FileBlob.load(source));
const inspected=await presentation.inspect({select:'$.slides[*]',include:['id','index','elements.id','elements.name','elements.text','elements.position','elements.style']});
await fs.writeFile(path.join(work,'before-inspection.json'),JSON.stringify(inspected.records,null,2));
if(presentation.slides.items.length!==16)throw new Error('Expected original 16 slides');
const save=async(file,blob)=>fs.writeFile(file,new Uint8Array(await blob.arrayBuffer()));
await save(path.join(work,'before.webp'),await presentation.export({format:'webp',montage:true,scale:0.4}));
for(let i=0;i<data.slides.length;i++){
 const a=original.slides[i],b=data.slides[i],record=inspected.records[i],slide=presentation.slides.items[i];
 const used=new Set();
 const set=(oldValue,newValue,name)=>{
  let matches=record.elements.filter(x=>x.name===name&&!used.has(x.id));
  if(matches.length===0)matches=record.elements.filter(x=>x.text===oldValue&&!used.has(x.id));
  if(matches.length!==1)throw new Error('Expected one '+name+' on slide '+(i+1)+': '+matches.length);
  const x=matches[0];used.add(x.id);const shape=presentation.resolve(x.id);
  shape.text.replace(oldValue,newValue);shape.name=name;
 };
 set(a.title,b.title,'Title');
 set(a.subtitle,b.subtitle,'Subtitle');
 set(a.aside,b.aside,'Aside');
 for(let j=0;j<3;j++){
  set(a.points[j][0],b.points[j][0],'Panel heading '+(j+1));
  set(a.points[j][1],b.points[j][1],'Body '+(j+1));
 }
 const sources=(b.sources??[]).map(s=>s.startsWith('https:')?s:'Repository file: '+s);
 slide.speakerNotes.text=makeSpeakerNotesParagraphs({cues:[b.notes],sources});
}
const candidate=path.join(work,'candidate.pptx');
await (await PresentationFile.exportPptx(presentation)).save(candidate);
for(let i=0;i<16;i++){
 await save(path.join(work,'slide-'+String(i+1).padStart(2,'0')+'.png'),await presentation.export({slide:presentation.slides.items[i],format:'png',scale:1}));
}
await save(path.join(work,'after.webp'),await presentation.export({format:'webp',montage:true,scale:0.4}));
const sourceBytes=await fs.readFile(source);
const out=path.join(work,'validated');
await fs.mkdir(out,{recursive:true});
const finalPath=path.join(out,'Healthcare-Portal-Final-'+Date.now()+'.pptx');
const result=await finalizePresentation({
 workspaceDir:root,candidatePath:candidate,finalPath,
 sourcePresentationPath:source,
 requestedSlideCount:16,
 pythonExecutable:process.env.RUNTIME_PYTHON,
 integrityValidatorPath:path.join(helper,'container_tools/inspect_presentation_package_integrity.py'),
 layoutValidatorPath:path.join(helper,'container_tools/inspect_presentation_layout_geometry.py'),
 layoutArgs:['--expected-slide-size-emu','12191695,6858000','--cover-role','preserve','--validate-bullet-geometry'],
 requiredNativeTableOwnerSlides:[],requiredNativeChartOwnerSlides:[],
 fontPolicy:{basis:'reference',families:['Arial'],referencePath:source,referenceSha256:createHash('sha256').update(sourceBytes).digest('hex')},
 verifyArtifactToolImport:true,
 receiptPath:path.join(work,'validation-receipt-'+Date.now()+'.json')
});
await fs.copyFile(finalPath,path.join(root,'docs/showcase/Healthcare-Portal-Final.pptx'));
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const sections=data.slides.map((s,i)=>'<section class="slide"><div class="kicker">'+esc(s.subtitle)+'</div><h1>'+esc(s.title)+'</h1><div class="layout"><main>'+s.points.map(([h,b])=>'<article><h2>'+esc(h)+'</h2><p>'+esc(b)+'</p></article>').join('')+'</main><aside>'+esc(s.aside).replace(/\n/g,'<br>')+'</aside></div><footer>HEALTHCARE PORTAL / AGILE &amp; SCRUM<span>'+String(i+1).padStart(2,'0')+' / 16</span></footer></section>');
const style='*{box-sizing:border-box}@page{size:1280px 720px;margin:0}body{margin:0;font-family:Arial,sans-serif;color:#172B45;background:#F5F8FC}.slide{width:1280px;height:720px;padding:32px 52px;position:relative;border-left:15px solid #006194;break-after:page;overflow:hidden}.slide:last-child{break-after:auto}.kicker{font-size:15px;color:#00897B;font-weight:700;letter-spacing:1px}h1{font-size:38px;line-height:1.15;margin:30px 0 32px}.layout{display:grid;grid-template-columns:790px 335px;gap:30px}main{display:flex;flex-direction:column;gap:16px}article{background:white;border:1px solid #E3EAF2;border-radius:13px;padding:18px 25px;height:143px}h2{font-size:21px;margin:0 0 13px;color:#00897B}p{font-size:25px;line-height:1.32;margin:0}aside{background:#006194;color:white;border-radius:14px;padding:28px;font-size:25px;line-height:1.65}footer{position:absolute;bottom:27px;left:52px;right:52px;font-size:12px;color:#52677C}footer span{float:right}';
await fs.writeFile(path.join(root,'docs/showcase/Healthcare-Portal-Final.html'),'<!doctype html><html lang="vi"><meta charset="utf-8"><title>Healthcare Portal</title><style>'+style+'</style><body>'+sections.join('')+'</body></html>');
console.log(JSON.stringify({slides:16,artifactTool:'import/edit/export',finalPath,validationPassed:result.firstPartyImport?.passed,receiptPath:result.receiptPath},null,2));
