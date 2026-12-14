import fs from 'node:fs';
import { Dwg_File_Type, LibreDwg } from '@mlightcad/libredwg-web';
const source = process.argv[2] || 'D:/桌面/东苑1层';
const reader = await LibreDwg.create('./work/tools/node_modules/@mlightcad/libredwg-web/wasm/');
fs.mkdirSync('work/cad', {recursive:true});
for (const id of process.argv.slice(3).length ? process.argv.slice(3) : ['00','02','03','04','10','11','17']) {
  const file = fs.readdirSync(source).find(file => file.startsWith(id+'-') && file.endsWith('.dwg'));
  if (!file) throw new Error('DWG missing: '+id);
  const data = fs.readFileSync(source+'/'+file);
  const dbPtr = reader.dwg_read_data(data.buffer.slice(data.byteOffset, data.byteOffset+data.byteLength), Dwg_File_Type.DWG);
  if (!dbPtr) throw new Error('Could not open '+file);
  const db = reader.convert(dbPtr);
  reader.dwg_free(dbPtr);
  fs.writeFileSync('work/cad/'+id+'.json',JSON.stringify(db,(k,v)=>typeof v==='bigint'?Number(v):v));
  console.log(file, Object.keys(db), db.entities?.length, Object.keys(db.tables||{}));
}
