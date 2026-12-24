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

function grid(slide,values,widths,{x=64,y=222,h=350,dark=false,size=17}={}){
 const t=slide.tables.add({rows:values.length,columns:widths.length,left:x,top:y,width:widths.reduce((a,b)=>a+b,0),height:h,columnWidths:widths,values});
 t.borders.assign({style:'solid',fill:dark?'#527074':C.line,width:0.75});
 for(let row=0;row<values.length;row++)for(let col=0;col<widths.length;col++){
  const c=t.getCell(row,col);c.fill=row===0?C.teal:(dark?'#244D53':row%2?C.white:C.soft);
  c.text.style={typeface:F,fontSize:size+'pt',color:dark||row===0?C.white:C.ink,bold:row===0,insets:10,verticalAlignment:'middle'};
 }
 return t;
}
function caption(slide,text,dark=false){txt(slide,text,64,608,1152,40,14,dark?C.dim:C.muted);}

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

   box(slide,64,222,350,355,C.soft);
   txt(slide,'Tình huống minh họa',86,244,305,40,21,C.teal,true);
   txt(slide,'Đặt lịch cho người thân',86,305,305,75,25,C.ink,true);
   txt(slide,'Người liên hệ gửi yêu cầu.\nPhòng khám đề nghị giờ.\nNgười khám đến tiếp đón.',86,405,305,135,19,C.ink);
   grid(slide,item.exhibit.values,item.exhibit.widths,{x:460,h:355});
   caption(slide,'Tình huống giả định từ tài liệu ý tưởng; chưa phải phát hiện từ phỏng vấn.');

  }else if(kind==='value'){

   grid(slide,item.exhibit.values,item.exhibit.widths,{dark:true,h:354});
   caption(slide,'Giá trị kỳ vọng: trạng thái rõ, đúng hồ sơ, bàn giao có dấu vết; cần đo với người dùng.',true);

  }else if(kind==='design'){

   box(slide,64,222,740,355,C.white,C.line);
   await picture(slide,paths.home,68,226,732,347,{left:0,top:0,right:0,bottom:0.515});
   const ds=[
    ['Màu có vai trò','#006194 cho thao tác chính; nền #F5F8FC.'],
    ['Form và lựa chọn','Nhãn rõ, lỗi cạnh trường; chọn hồ sơ theo ID.'],
    ['Trạng thái lịch','Pending, đề nghị và confirmed tách biệt.'],
    ['Responsive','Sắp lại nội dung theo chiều rộng màn hình.']
   ];
   ds.forEach(([h,b],j)=>{
    const y=220+j*94;txt(slide,h,850,y,366,35,20,C.teal,true);
    txt(slide,b,850,y+39,366,54,16,C.ink);
   });
   caption(slide,'Ảnh React local / dữ liệu QA. DESIGN.md ghi quy tắc; Stitch hỗ trợ tạo prototype.');

  }else if(kind==='flow'){

   const ns=[
    ['1 / Gửi yêu cầu','Người bệnh → pending','Chưa giữ chỗ',64,222],
    ['2 / Đề nghị, phản hồi','Lễ tân ↔ người bệnh','Giữ revision hiện hành',466,222],
    ['3 / Xác nhận lịch','Lễ tân → confirmed','Kiểm slot trước khi chốt',868,222],
    ['6 / Xem kết quả','Người bệnh','Đúng hồ sơ, đúng quyền',64,438],
    ['5 / Khám, ghi kết quả','Bác sĩ được phân công','Phiếu khám và tệp private',466,438],
    ['4 / Tiếp đón','Lễ tân','Đúng ngày theo Việt Nam',868,438]
   ],sh=[];
   ns.forEach(([a,b,c,x,y],j)=>{
    const n=box(slide,x,y,348,150,j===2?C.teal:C.soft);sh.push(n);
    txt(slide,a,x+16,y+15,316,38,21,j===2?C.white:C.ink,true);
    txt(slide,b,x+16,y+62,316,36,17,j===2?C.white:C.ink);
    txt(slide,c,x+16,y+109,316,30,15,j===2?C.white:C.muted);
   });
   arrow(slide,sh[0],sh[1]);arrow(slide,sh[1],sh[2]);
   slide.shapes.connect(sh[2],sh[5],{kind:'straight',fromSide:'bottom',toSide:'top',line:{style:'solid',fill:C.teal,width:2},tail:{type:'triangle',width:'sm',length:'sm'}});
   for(const [a,b] of [[5,4],[4,3]])slide.shapes.connect(sh[a],sh[b],{kind:'straight',fromSide:'left',toSide:'right',line:{style:'solid',fill:C.teal,width:2},tail:{type:'triangle',width:'sm',length:'sm'}});
   caption(slide,'Bất biến: đồng ý giờ đề nghị vẫn chưa phải lịch đã xác nhận; server quyết định chuyển trạng thái.');

  }else if(kind==='trace'){

   txt(slide,'US-W05 / Gửi yêu cầu đặt lịch đúng người khám',64,214,1152,38,23,C.teal,true);
   grid(slide,item.exhibit.values,item.exhibit.widths,{y:278,h:286});
   caption(slide,'28 stories / 84 AC trong hồ sơ. Truy vết: Story → Business Rules → Code → Test.');

  }else if(kind==='architecture'){

   const labels=[['React / Vite','UI theo bốn vai trò'],['RPC','Kiểm nghiệp vụ và revision'],['Supabase','Auth • PostgreSQL • RLS']];
   labels.forEach(([a,b],j)=>{
    const y=222+j*123;
    box(slide,64,y,435,96,j===1?C.teal:'#244D53');
    txt(slide,a,84,y+13,395,36,24,C.white,true);
    txt(slide,b,84,y+55,395,30,17,C.dim);
   });
   grid(slide,item.exhibit.values,item.exhibit.widths,{x:549,h:342,dark:true});
   caption(slide,'Storage private; Realtime đọc lại theo quyền. RPC giữ ownership, revision và idempotency.',true);

  }else if(kind==='agile'){

   const ns=['Issue','Pull request','CI / Review','Merge'], nodes=[];
   ns.forEach((label,j)=>{
    const x=64+j*295,b=box(slide,x,222,245,75,j===3?C.teal:C.soft);nodes.push(b);
    txt(slide,label,x+16,240,215,42,22,j===3?C.white:C.ink,true);
   });
   for(let j=0;j<3;j++)arrow(slide,nodes[j],nodes[j+1]);
   grid(slide,item.exhibit.values,item.exhibit.widths,{y:341,h:250});
   caption(slide,'Done phản ánh trạng thái công việc; không dùng để suy số tính năng hoặc tỷ lệ đóng góp.');

  }else if(kind==='skills'){

   grid(slide,item.exhibit.values,item.exhibit.widths,{y:210,h:370,size:17});
   caption(slide,'AI Skills Kit lưu nguồn, dấu vết áp dụng và output; cài skill chưa đủ chứng minh đã dùng.');

  }else if(kind==='quality'){

   grid(slide,item.exhibit.values,item.exhibit.widths,{h:335});
   txt(slide,'Ca biên: sai hồ sơ • gửi trùng • slot bận • lỗi mở tệp và thử lại',64,576,1152,35,18,C.teal,true);
   txt(slide,'Local 4caa67b. 96 lượt axe: 0 vi phạm xác định; 39 lượt cần kiểm thủ công. Không cộng các phiên.',64,623,1152,24,11,C.muted);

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

   txt(slide,'Cấu trúc để người khác tiếp tục',64,218,540,43,23,C.teal,true);
   grid(slide,item.exhibit.values,item.exhibit.widths,{y:268,h:300});
   txt(slide,'Luồng chạy sản phẩm',730,218,486,43,23,C.teal,true);
   const aa=box(slide,730,286,486,66,C.soft),bb=box(slide,730,384,486,66,C.soft);
   txt(slide,'React / Vite → Vercel',750,302,440,40,23,C.ink,true);
   txt(slide,'Auth + RPC → Supabase',750,400,440,40,23,C.ink,true);
   txt(slide,'9 migration; quyền dữ liệu tại server.\nBản triển khai có nguồn SHA riêng.\nREADME và hướng dẫn theo vai trò.',730,482,486,107,18,C.muted);
   caption(slide,'Web: chuyende3.vercel.app   /   Repo: github.com/icurff/chuyende3');

  }else if(kind==='outputs'){

   grid(slide,item.exhibit.values,item.exhibit.widths,{h:374,size:17});
   caption(slide,'36 đầu ra theo mục lục học phần; đọc nội dung và nguồn bên cạnh trạng thái tồn tại.');

  }else if(kind==='closing'){

   const lessons=[
    ['01 / Giữ cấu hình khi tích hợp','Xung đột scripts/suites → đối chiếu cấu hình trước và sau merge.'],
    ['02 / Tách nơi xuất kết quả test','Trace ENOENT → outputDir riêng, chạy lại phiên hợp lệ.'],
    ['03 / Kiểm danh tính cả UI và BE','Hồ sơ sai → guard theo ID và kiểm quyền tại server.'],
    ['04 / Cleanup theo quan hệ dữ liệu','Ràng buộc toàn vẹn → dọn theo manifest, đúng thứ tự.'],
    ['05 / Đồng bộ bản chạy và hồ sơ','Trạng thái dễ lệch → ghi SHA, môi trường và nguồn kiểm.'],
    ['06 / Skill phải có nguồn áp dụng','Kit sai trọng tâm → lưu skill nguồn, prompt và output.']
   ];
   lessons.forEach(([a,b],j)=>{
    const x=64+(j%2)*610,y=219+Math.floor(j/2)*128;
    txt(slide,a,x,y,540,39,20,C.mint,true);
    txt(slide,b,x,y+47,540,65,17,C.white);
    if(j<4)rule(slide,x,y+111,540,'#527074');
   });
   caption(slide,'Hành động đề xuất: chốt contract trước PR; kiểm hồ sơ cùng code; review đầu ra trước bàn giao.',true);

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
 layoutArgs:['--expected-slide-size-emu','12192000,6858000','--validate-bullet-geometry',...[2,3,6,7,8,9,10,13,14,15].flatMap(n=>['--require-native-table-slide',String(n)])],
 requiredNativeTableOwnerSlides:[2,3,6,7,8,9,10,13,14,15],requiredNativeChartOwnerSlides:[],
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
console.log(JSON.stringify({slides:16,work,validated:result.firstPartyImport.passed,editableTableSlides:[2,3,6,7,8,9,10,13,14,15]}));
