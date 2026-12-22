import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const root=path.resolve(import.meta.dirname,'..');
if(!process.env.RUNTIME_NODE_MODULES)throw Error('Set RUNTIME_NODE_MODULES from the bundled workspace runtime');
const {PresentationFile,FileBlob,registerPdfFontFace}=await import(pathToFileURL(path.join(process.env.RUNTIME_NODE_MODULES,'@oai/artifact-tool/dist/artifact_tool.mjs')).href);
for(const [file,weight,style] of [['arial.ttf',400,'normal'],['arialbd.ttf',700,'normal'],['ariali.ttf',400,'italic'],['arialbi.ttf',700,'italic']]){
 const source=new Uint8Array(await fs.readFile(path.join(process.env.PRESENTATION_FONT_DIR||'C:/Windows/Fonts',file)));
 registerPdfFontFace({family:'Arial',source,weight,style});
}
const deck=await PresentationFile.importPptx(await FileBlob.load(path.join(root,'docs/showcase/Healthcare-Portal-Final.pptx')));
const pdf=await deck.export({format:'pdf'});
await fs.writeFile(path.join(root,'docs/showcase/Healthcare-Portal-Final.pdf'),new Uint8Array(await pdf.arrayBuffer()));
console.log(JSON.stringify({slides:deck.slides.items.length,pdf:'exported from PPTX with embedded fonts'}));
