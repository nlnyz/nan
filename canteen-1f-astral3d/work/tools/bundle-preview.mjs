import fs from 'node:fs';
import {build} from 'esbuild';
const {outputFiles:[js]}=await build({entryPoints:['work/tools/preview.mjs'],bundle:true,write:false,minify:true,charset:'utf8',format:'iife',target:'chrome105',legalComments:'inline'});
const model=fs.readFileSync('outputs/东苑食堂一层.glb').toString('base64');
const cadFolder = process.argv[2] || 'D:\\桌面\\东苑1层';
const escapedFolder = cadFolder.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const html=fs.readFileSync('work/tools/preview.html','utf8').replace('__CAD_FOLDER__',()=>escapedFolder).replace('__MODEL__',()=>model).replace('__APP__',()=>js.text.replace(/<\/script/gi,'<\\/script'));
fs.writeFileSync('outputs/东苑食堂一层-三维预览.html',html);

