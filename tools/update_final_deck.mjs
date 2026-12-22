import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const root=path.resolve(import.meta.dirname,'..');
const out=path.join(root,'docs/showcase');
const work=path.join(root,'local-only/final-slide-redesign','run-'+Date.now());
await fs.mkdir(work,{recursive:true});
const mods=process.env.RUNTIME_NODE_MODULES;
const skill=process.env.PRESENTATIONS_SKILL_DIR;
if(!mods||!skill||!process.env.RUNTIME_PYTHON)throw Error('Set bundled runtime and presentation skill paths');
const {Presentation,PresentationFile,FileBlob,registerPdfFontFace}=await import(pathToFileURL(path.join(mods,'@oai/artifact-tool/dist/artifact_tool.mjs')).href);
const {makeSpeakerNotesParagraphs,finalizePresentation,resolvePresentationFont}=await import(pathToFileURL(path.join(skill,'container_tools/artifact_tool_utils.mjs')).href);
const {defineLayoutSlot,fillLayoutSlot,addSlideNumber}=await import(pathToFileURL(path.join(skill,'container_tools/native_layout_slots.mjs')).href);
const data=JSON.parse(await fs.readFile(path.join(out,'presentation.json'),'utf8'));
const snapshot=JSON.parse(await fs.readFile(path.join(out,'PROJECT-FINAL-SNAPSHOT.json'),'utf8'));
const C={ink:'#12343C',teal:'#00877F',mint:'#9DE2CE',paper:'#F7F8F5',muted:'#526B70',line:'#D8E3DD',white:'#FFFFFF',soft:'#EAF4EE',dim:'#B9CECA'};
const F=resolvePresentationFont({fontFamily:'Arial'});
for(const [file,weight,style] of [['arial.ttf',400,'normal'],['arialbd.ttf',700,'normal'],['ariali.ttf',400,'italic'],['arialbi.ttf',700,'italic']]){
 const fontDir=process.env.PRESENTATION_FONT_DIR||'C:/Windows/Fonts';
 registerPdfFontFace({family:F,source:new Uint8Array(await fs.readFile(path.join(fontDir,file))),weight,style});
}
const homeSource=await fs.readFile(path.join(root,'apps/web/src/portal/Home.tsx'),'utf8');
const hero=homeSource.match(/<svg viewBox="0 0 300 300">([\s\S]*?)<\/svg>/);
if(!hero)throw Error('Product illustration source not found');
const heroSvg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 397"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#006194"/><stop offset="1" stop-color="#138F94"/></linearGradient></defs><rect width="300" height="397" fill="url(#g)"/><circle cx="175" cy="188" r="141" fill="white" fill-opacity=".05" stroke="white" stroke-opacity=".1"/><g transform="translate(0 65)">'+hero[1].replace(/strokeWidth/g,'stroke-width')+'</g></svg>';

const p=Presentation.create({slideSize:{width:1280,height:720}});
const noLine={style:'solid',fill:'none',width:0};
function box(slide,x,y,w,h,fill,stroke='none',geometry='rect'){
 return slide.shapes.add({geometry,position:{left:x,top:y,width:w,height:h},fill,line:{style:'solid',fill:stroke,width:stroke==='none'?0:1}});
}
function txt(slide,text,x,y,w,h,size=20,color=C.ink,bold=false,name='Body'){
 const s=slide.shapes.add({name,geometry:'textbox',position:{left:x,top:y,width:w,height:h},fill:'none',line:noLine});
 s.text=text;s.text.style={typeface:F,fontSize:size+'pt',color,bold,wrap:'square',autoFit:'none',insets:0,verticalAlignment:'top'};
 return s;
}
function rule(slide,x,y,w,color=C.line){return box(slide,x,y,w,1,color);}
function arrow(slide,a,b,dark=false){return slide.shapes.connect(a,b,{kind:'straight',fromSide:'right',toSide:'left',line:{style:'solid',fill:dark?C.mint:C.teal,width:2},tail:{type:'triangle',width:'sm',length:'sm'}});}
const icon=await fs.readFile(path.join(root,'apps/web/public/favicon.svg'),'utf8');
const cache=new Map();
async function picture(slide,file,x,y,w,h,crop){
 let bytes=cache.get(file);
 if(!bytes){bytes=await fs.readFile(path.join(root,file));cache.set(file,bytes);}
 return slide.images.add({blob:bytes,contentType:'image/png',alt:'Healthcare Portal, local fixture screenshot: '+file,position:{left:x,top:y,width:w,height:h},fit:crop?'cover':'contain',...(crop?{crop}: {})});
}
function makeLayout(name,dark){
 const m=p.masters.add(name+' master');
 const l=p.layouts.add(name);l.setParentLayoutId(m.id);m.background.fill=dark?C.ink:C.paper;
 m.images.add({svg:icon,alt:'An Tam product mark',position:{left:64,top:662,width:26,height:26}});
 txt(m,'AN TÂM / HEALTHCARE PORTAL',104,670,600,20,9,dark?C.dim:C.muted);
 addSlideNumber(m,{position:{left:1162,top:665,width:50,height:25},style:{typeface:F,fontSize:'10pt',color:dark?C.dim:C.muted,alignment:'right',insets:0}});
 const title=defineLayoutSlot(l,{name:'Title',type:'title',index:0,position:{left:64,top:60,width:1152,height:62},style:{typeface:F,fontSize:'32pt',color:dark?C.white:C.ink,bold:true,insets:0,verticalAlignment:'top'}});
 const subtitle=defineLayoutSlot(l,{name:'Subtitle',type:'subtitle',index:1,position:{left:64,top:132,width:1152,height:44},style:{typeface:F,fontSize:'17pt',color:dark?C.dim:C.muted,insets:0}});
 return {l,title,subtitle};
}
const light=makeLayout('Editorial light',false),dark=makeLayout('Editorial dark',true);
const coverMaster=p.masters.add('Cover master');coverMaster.background.fill=C.ink;
const coverLayout=p.layouts.add('Cover');coverLayout.setParentLayoutId(coverMaster.id);
const coverTitle=defineLayoutSlot(coverLayout,{name:'Title',type:'title',index:0,position:{left:64,top:210,width:650,height:192},style:{typeface:F,fontSize:'58pt',bold:true,color:C.white,insets:0}});
const paths={
 home:'docs/implementation/evidence/remaining-ac-accessibility/home-desktop.png',
 mobile:'docs/implementation/evidence/remaining-ac-accessibility/home-mobile.png',
 fix:'docs/implementation/evidence/2026-12-09/round-02-fix-verification/invalid-member-fixed.png',
 proposal:'docs/implementation/evidence/2026-12-04/proposal-desktop.png',
 admin:'docs/implementation/evidence/2026-12-04/product/admin-desktop.png'
};
const subtitles=[
 '', 'Các vấn đề ứng viên từ tài liệu ban đầu của nhóm',
 'Kết nối lịch hẹn và hồ sơ trong cùng hành trình',
 'Design system làm nền cho giao diện React',
 'Mỗi trạng thái có người xử lý và điều kiện chuyển tiếp',
 'Từ user story tới quy tắc và bằng chứng kiểm thử',
 'Frontend theo vai trò, backend kiểm quyền và nghiệp vụ',
 'Tiến độ đóng việc theo phạm vi người phụ trách chọn',
 'Skill nguồn đi cùng prompt, output và mức xác minh',
 'Số liệu giữ theo đúng phiên và môi trường nguồn',
 'Một ví dụ thay đổi có kiểm thử hồi quy',
 'Theo kịch bản QA, giữ đúng quy tắc lịch và quyền',
 'Ba trường hợp cụ thể và kết luận theo bằng chứng',
 'Mã nguồn, môi trường và hướng dẫn cho nhóm',
 'Đường dẫn tập trung trong FINAL-SUBMISSION.md',
 'Rút từ artifact và lịch sử PR, action còn là đề xuất'
];
const visible=[];
for(let i=0;i<16;i++){
 const item=data.slides[i],kind=item.layout;
 let slide;
 if(i===0){
  slide=p.slides.add({layoutId:coverLayout.id});slide.background.fill=C.ink;
  slide.images.add({svg:heroSvg,alt:'Original vector doctor illustration from Healthcare Portal Home.tsx',position:{left:736,top:0,width:544,height:720},fit:'cover'});
  fillLayoutSlot(slide,coverTitle,'Healthcare\nPortal');
  slide.images.add({svg:icon,alt:'An Tam product mark',position:{left:64,top:64,width:48,height:48}});
  txt(slide,'AN TÂM',128,73,300,40,24,C.mint,true,'Brand');
  txt(slide,'BÁO CÁO CUỐI KỲ',64,166,600,25,12,C.dim,true,'Kicker');
  txt(slide,'Đặt lịch và theo dõi khám bệnh\ntrên nền tảng web',64,442,600,86,23,C.dim);
  txt(slide,'Quản lý dự án với Agile/Scrum',64,625,600,32,15,C.dim);
 }else{
  const isDark=['value','architecture','closing'].includes(kind);
  const theme=isDark?dark:light;
  slide=p.slides.add({layoutId:theme.l.id});slide.background.fill=isDark?C.ink:C.paper;
  fillLayoutSlot(slide,theme.title,item.title);fillLayoutSlot(slide,theme.subtitle,subtitles[i]);
  if(kind==='problems'){
   item.points.forEach(([h,b],j)=>{
    const y=224+j*122;
    txt(slide,String(j+1).padStart(2,'0'),64,y-7,90,75,44,C.teal,true,'Ordinal');
    txt(slide,h.split(' / ')[1],190,y,990,40,23,C.ink,true,'Panel heading '+j);
    txt(slide,b,190,y+47,990,53,19,C.muted);
    if(j<2)rule(slide,190,y+105,1026);
   });
   txt(slide,'Giả thuyết cần đối chiếu với người dùng thực',190,608,1000,30,14,C.muted);
  }else if(kind==='value'){
   txt(slide,'Lịch hẹn rõ ràng.\nHồ sơ đúng người.',64,246,700,175,40,C.white,true,'Key message');
   box(slide,64,467,620,4,C.mint);
   txt(slide,'Bốn vai trò cùng làm việc\ntrên một chuỗi dữ liệu.',64,500,640,90,23,C.dim);
   txt(slide,'Người bệnh',840,245,370,40,22,C.mint,true,'Panel heading 1');
   txt(slide,'Theo dõi lịch, hồ sơ của mình\nvà người thân.',840,300,370,90,19,C.white);
   txt(slide,'Cơ sở khám',840,433,370,40,22,C.mint,true,'Panel heading 2');
   txt(slide,'Bàn giao tiếp đón, lượt khám\nvà tài liệu theo quyền.',840,488,370,90,19,C.white);
  }else if(kind==='design'){
   box(slide,62,211,841,358,C.white,C.line);
   await picture(slide,paths.home,64,213,837,354,{left:0,top:0,right:0,bottom:0.515});
   box(slide,982,203,213,384,C.ink);
   await picture(slide,paths.mobile,990,211,197,368,{left:0,top:0,right:0,bottom:0.71});
   const swatches=[['#006194','Primary'],['#172B45','Chữ chính'],['#F5F8FC','Nền trang']];
   swatches.forEach(([c,label],j)=>{
    box(slide,64+j*264,596,26,26,c,C.line);
    txt(slide,label+'  '+c,102+j*264,596,225,28,14,C.muted);
   });
   txt(slide,'Ảnh local / dữ liệu QA',918,607,300,26,12,C.muted);
  }else if(kind==='flow'){
   const nodes=[
    ['Gửi yêu cầu','Người bệnh','pending'],
    ['Đề nghị, phản hồi','Lễ tân và người bệnh','proposed / accepted'],
    ['Xác nhận lịch','Lễ tân','confirmed'],
    ['Tiếp đón, khám','Lễ tân và bác sĩ','đúng ngày, đúng quyền']
   ],sh=[];
   nodes.forEach(([h,role,state],j)=>{
    const x=64+j*295;
    txt(slide,String(j+1).padStart(2,'0'),x,221,230,50,26,C.teal,true,'Ordinal');
    const b=box(slide,x,290,242,124,j===2?C.teal:C.soft);sh.push(b);
    txt(slide,h,x+16,310,210,75,22,j===2?C.white:C.ink,true,'Panel heading '+j);
    txt(slide,role,x,442,250,56,18,C.ink);
    txt(slide,state,x,505,250,50,16,C.muted);
   });
   for(let j=0;j<3;j++)arrow(slide,sh[j],sh[j+1]);
   txt(slide,'Đồng ý giờ đề nghị vẫn cần lễ tân xác nhận lịch',64,596,1152,32,18,C.teal,true);
  }else if(kind==='trace'){
   txt(slide,'28',64,228,240,110,76,C.teal,true,'Metric');
   txt(slide,'user stories',64,341,270,40,22,C.ink);
   txt(slide,'84',64,427,240,110,76,C.teal,true,'Metric');
   txt(slide,'tiêu chí nghiệm thu',64,540,310,40,20,C.ink);
   const xs=[435,720,1005],widths=[238,238,210],labels=['User story','Quy tắc và AC','Code và test'];
   const sh=xs.map((x,j)=>{
    const b=box(slide,x,290,widths[j],110,j===1?C.teal:C.soft);
    txt(slide,labels[j],x+16,322,widths[j]-32,60,21,j===1?C.white:C.ink,true,'Panel heading '+j);return b;
   });
   arrow(slide,sh[0],sh[1]);arrow(slide,sh[1],sh[2]);
   txt(slide,'Ví dụ US-W05: đúng người khám',435,458,780,42,23,C.ink,true);
   txt(slide,'Chọn hồ sơ theo ID, chặn tham chiếu sai\nvà kiểm hành vi bằng ca tương ứng.',435,517,770,80,19,C.muted);
  }else if(kind==='architecture'){
   const a=box(slide,64,263,275,196,'#244D53');
   txt(slide,'React',88,289,225,50,30,C.white,true,'Panel heading 1');
   txt(slide,'TypeScript / Vite\nUI theo bốn vai trò',88,353,225,74,19,C.dim);
   const b=box(slide,467,300,230,122,C.teal);
   txt(slide,'RPC',490,319,186,48,29,C.white,true,'Panel heading 2');
   txt(slide,'Quy tắc nghiệp vụ',490,374,186,35,17,C.white);
   const c=box(slide,822,220,394,282,'#244D53');
   txt(slide,'Supabase',850,250,336,50,30,C.white,true,'Panel heading 3');
   txt(slide,'Auth và PostgreSQL/RLS',850,323,338,36,19,C.white);
   txt(slide,'Storage private',850,382,338,36,19,C.white);
   txt(slide,'Realtime theo quyền',850,441,338,36,19,C.white);
   arrow(slide,a,b,true);arrow(slide,b,c,true);
   txt(slide,'9',64,541,100,83,52,C.mint,true,'Metric');
   txt(slide,'migrations trong repository',165,572,600,38,20,C.dim);
  }else if(kind==='agile'){
   txt(slide,snapshot.doneCount+'/'+snapshot.itemCount,64,222,620,150,100,C.teal,true,'Metric');
   txt(slide,'mục Done theo snapshot',70,387,610,50,25,C.ink,true);
   txt(slide,'Snapshot sau merge PR #73.\nGồm issue và PR, giữ nguồn riêng.',70,462,575,85,20,C.muted);
   const ls=[['Issue','Giao việc, đầu ra và phụ thuộc'],['Pull request','Review thay đổi theo phạm vi'],['CI','Kiểm tự động trước khi merge']];
   ls.forEach(([h,b],j)=>{
    const y=232+j*130;
    txt(slide,String(j+1).padStart(2,'0'),754,y,60,45,23,C.teal,true,'Ordinal');
    txt(slide,h,837,y,365,40,23,C.ink,true,'Panel heading '+j);
    txt(slide,b,837,y+47,365,68,18,C.muted);
    if(j<2)rule(slide,837,y+110,379);
   });
   txt(slide,'Nguồn: snapshot GitHub Project sau merge PR #73',70,599,800,28,13,C.muted);
  }else if(kind==='skills'){
   const groups=[
    ['Discovery','identify-assumptions-new\nprioritize-assumptions\ninterview-script','Giả định, ưu tiên và\nkịch bản phỏng vấn.'],
    ['Stitch','generate-design\nenhance-prompt','Prompt sửa và bản xuất\nprototype có log.'],
    ['Slide','Presentations','PPTX/PDF và công cụ\ndựng có nguồn.']
   ];
   groups.forEach(([a,b,c],j)=>{
    const x=64+j*393;
    txt(slide,a,x,225,366,60,29,C.teal,true,'Panel heading '+j);
    rule(slide,x,300,354,C.teal);
    txt(slide,b,x,330,366,125,17,C.ink,true);
    txt(slide,c,x,484,354,86,20,C.muted);
   });
   txt(slide,'Tách riêng: manage-design-system mới review, design-md chưa đủ trace',64,611,1152,30,14,C.muted);
  }else if(kind==='quality'){
   const nums=[['63','Unit tests'],['134','SQL/RLS PGlite'],['231','E2E fixture']];
   nums.forEach(([a,b],j)=>{
    const x=64+j*395;
    txt(slide,a,x,218,350,128,78,C.teal,true,'Metric');
    txt(slide,b,x,360,350,45,22,C.ink,true);
   });
   box(slide,64,451,1152,151,C.soft);
   txt(slide,'HOSTED / CÁC PHIÊN RIÊNG',88,473,1060,28,13,C.teal,true,'Kicker');
   txt(slide,'41 ca API đạt',88,519,440,46,26,C.ink,true);
   txt(slide,'17 ca read-only đạt',656,519,500,46,26,C.ink,true);
   txt(slide,'Local tại 4caa67b. 96 lượt axe: 0 vi phạm xác định, 39 lượt cần xem thủ công.',64,618,1152,25,12,C.muted);
  }else if(kind==='fix'){
   txt(slide,'Trước sửa',64,235,360,42,23,C.muted,true,'Panel heading 1');
   txt(slide,'Tham chiếu hồ sơ sai có thể\nrơi về người khác.',64,291,402,95,21,C.ink);
   txt(slide,'Sau sửa',64,427,360,42,23,C.teal,true,'Panel heading 2');
   txt(slide,'Hiển thị lỗi và yêu cầu\nchọn lại người khám.',64,483,402,95,21,C.ink,true);
   box(slide,512,218,704,372,C.white,C.line);
   await picture(slide,paths.fix,518,224,692,360);
   txt(slide,'Ảnh kiểm sau sửa / dữ liệu QA',512,608,705,26,13,C.muted);
  }else if(kind==='demo'){
   box(slide,64,220,766,370,C.white,C.line);
   await picture(slide,paths.proposal,70,226,754,358,{left:0,top:0,right:0,bottom:0.35});
   const roles=[['01','Người bệnh','Đặt lịch, phản hồi'],['02','Lễ tân','Điều phối, xác nhận'],['03','Bác sĩ','Lượt khám, kết quả'],['04','Quản trị','Danh mục, tài khoản']];
   roles.forEach(([n,a,b],j)=>{
    const y=224+j*96;
    txt(slide,n,875,y,47,42,20,C.teal,true,'Ordinal');
    txt(slide,a,936,y,280,40,21,C.ink,true,'Panel heading '+j);
    txt(slide,b,936,y+40,280,45,17,C.muted);
   });
   txt(slide,'Ảnh prototype lịch sử / dữ liệu mô phỏng',64,608,780,26,13,C.muted);
  }else if(kind==='assessment'){
   const values=[
    ['Mục tiêu','Khả năng đã xây','Kết luận'],
    ['Lịch rõ ràng','Đề nghị, đồng ý, xác nhận','PV-01 / cần đo hiểu'],
    ['Bàn giao','Queue, record và tệp theo quyền','PV-03 / cần quan sát'],
    ['Đúng hồ sơ','ID, guard và xử lý mở tệp lỗi','PV-02 / cần thử tác vụ'],
    ['Tin cậy','RPC, RLS, revision, idempotency','Theo ca có nguồn']
   ];
   const table=slide.tables.add({rows:5,columns:3,left:64,top:222,width:1152,height:352,columnWidths:[250,535,367],values});
   table.borders.assign({style:'solid',fill:C.line,width:0.75});
   for(let y=0;y<5;y++)for(let x=0;x<3;x++){
    const c=table.getCell(y,x);c.fill=y===0?C.ink:(y%2?C.white:C.soft);
    c.text.style={typeface:F,fontSize:'17pt',color:y===0?C.white:C.ink,bold:y===0,insets:16,verticalAlignment:'middle'};
   }
   txt(slide,'Đề xuất: giữ hạt nhân, kiểm chứng trước khi mở rộng',64,604,1152,35,17,C.muted);
  }else if(kind==='handover'){
   txt(slide,'React +\nSupabase',64,230,455,150,43,C.teal,true,'Key message');
   txt(slide,'Mã nguồn và 9 migration\nHướng dẫn theo bốn vai trò\nBộ kiểm thử và hồ sơ release',64,432,440,141,20,C.ink);
   box(slide,555,220,661,374,C.white,C.line);
   await picture(slide,paths.admin,561,226,649,362,{left:0,top:0,right:0,bottom:0.35});
   txt(slide,'chuyende3.vercel.app',64,609,800,32,19,C.teal,true);
   txt(slide,'Ảnh local / dữ liệu QA',947,610,300,27,12,C.muted);
  }else if(kind==='outputs'){
   const ds=[['01','Working Product','Web và mã nguồn tích hợp'],['02','SDLC Repository','Discovery tới release, có truy vết'],['03','AI Skills Kit','Skill, nguồn và minh chứng'],['04','Value Assessment','Đánh giá theo bằng chứng'],['05','Final Presentation','Slide và kịch bản trình diễn'],['06','Team Retrospective','Bài học và cải tiến đề xuất']];
   ds.forEach(([n,a,b],j)=>{
    const col=j%2,row=Math.floor(j/2),x=64+col*610,y=225+row*127;
    txt(slide,n,x,y,65,60,31,C.teal,true,'Ordinal');
    txt(slide,a,x+85,y,455,45,23,C.ink,true,'Panel heading '+j);
    txt(slide,b,x+85,y+49,455,55,18,C.muted);
    if(row<2)rule(slide,x+85,y+106,455);
   });
  }else if(kind==='closing'){
   txt(slide,'Tích hợp không mất regression',64,232,700,50,23,C.mint,true,'Panel heading 1');
   txt(slide,'Đã gặp xung đột cấu hình và trace ENOENT.\nGiữ suite, tách outputDir và kiểm lại.',64,302,700,100,20,C.white);
   txt(slide,'AI cần đúng yêu cầu và nguồn',64,440,700,50,23,C.mint,true,'Panel heading 2');
   txt(slide,'Đã thay kit tự soạn bằng skill có minh chứng.\nReview cả nội dung và cách bàn giao.',64,510,700,90,20,C.white);
   txt(slide,'Cải tiến đề xuất',850,232,366,50,23,C.mint,true,'Panel heading 3');
   txt(slide,'P0 / Contract trước PR',850,310,366,45,20,C.white,true);
   txt(slide,'Nêu tác động UI/RPC/RLS.',850,358,366,50,17,C.dim);
   txt(slide,'P0 / Evidence người dùng',850,433,366,45,20,C.white,true);
   txt(slide,'Ghi tình huống và phản chứng.',850,481,366,55,17,C.dim);
   txt(slide,'P1 / Docs cùng code',850,560,366,45,20,C.white,true);
   txt(slide,'Kiểm mục lục và bản ZIP.',850,605,366,36,17,C.dim);

  }
 }
 slide.speakerNotes.text=makeSpeakerNotesParagraphs({cues:[item.notes],sources:(item.sources??[]).map(s=>s.startsWith('https:')?s:'Repository file: '+s)});
 visible.push({slide:i+1,title:item.title,layout:kind});
}
await fs.writeFile(path.join(work,'outline.json'),JSON.stringify(visible,null,2));
const candidate=path.join(work,'candidate.pptx');
await (await PresentationFile.exportPptx(p)).save(candidate);
await fs.mkdir(path.join(work,'validated'),{recursive:true});
const result=await finalizePresentation({
 workspaceDir:root,candidatePath:candidate,finalPath:path.join(work,'validated','final.pptx'),
 explicitTotalSlideCount:16,pythonExecutable:process.env.RUNTIME_PYTHON,
 integrityValidatorPath:path.join(skill,'container_tools/inspect_presentation_package_integrity.py'),
 layoutValidatorPath:path.join(skill,'container_tools/inspect_presentation_layout_geometry.py'),
 layoutArgs:['--expected-slide-size-emu','12192000,6858000','--validate-bullet-geometry','--require-native-table-slide','13'],
 requiredNativeTableOwnerSlides:[13],requiredNativeChartOwnerSlides:[],
 fontPolicy:{basis:'design',families:[F]},verifyArtifactToolImport:true,
 receiptPath:path.join(work,'validation.json')
});
const saved=await PresentationFile.importPptx(await FileBlob.load(result.finalPath));
const imageData=[];
for(let i=0;i<16;i++){
 const blob=await saved.export({slide:saved.slides.items[i],format:'png',scale:1});
 const bytes=new Uint8Array(await blob.arrayBuffer());
 await fs.writeFile(path.join(work,'slide-'+String(i+1).padStart(2,'0')+'.png'),bytes);
 imageData.push(Buffer.from(bytes).toString('base64'));
}
const montage=await saved.export({format:'webp',montage:true,scale:0.35});
await fs.writeFile(path.join(work,'montage.webp'),new Uint8Array(await montage.arrayBuffer()));
const pdf=await saved.export({format:'pdf'});
await fs.writeFile(path.join(work,'final.pdf'),new Uint8Array(await pdf.arrayBuffer()));
const html='<!doctype html><html lang="vi"><meta charset="utf-8"><title>Healthcare Portal</title><style>@page{size:1280px 720px;margin:0}body{margin:0;background:#12343c}.slide{width:1280px;height:720px;break-after:page}.slide:last-child{break-after:auto}img{width:1280px;height:720px;display:block}</style><body>'+imageData.map((b,i)=>'<section class="slide"><img alt="Slide '+(i+1)+': '+data.slides[i].title.replace(/"/g,'&quot;')+'" src="data:image/png;base64,'+b+'"></section>').join('')+'</body></html>';
await fs.copyFile(path.join(work,'slide-01.png'),path.join(out,'Healthcare-Portal-Cover.png'));
await fs.copyFile(result.finalPath,path.join(out,'Healthcare-Portal-Final.pptx'));
await fs.copyFile(path.join(work,'final.pdf'),path.join(out,'Healthcare-Portal-Final.pdf'));
await fs.writeFile(path.join(out,'Healthcare-Portal-Final.html'),html);
await fs.writeFile(path.join(root,'local-only/final-slide-redesign/latest.json'),JSON.stringify({work,slides:16,pptx:result.finalPath,pdf:path.join(work,'final.pdf'),receipt:result.receiptPath},null,2));
console.log(JSON.stringify({slides:16,work,validated:result.firstPartyImport.passed,editableTableSlide:13}));
