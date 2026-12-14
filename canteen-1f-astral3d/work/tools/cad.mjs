import fs from 'node:fs';
export const dataDir='work/cad/';
export const load=id=>JSON.parse(fs.readFileSync(dataDir+id+'.json','utf8'));
export const inRegion=(p,id)=>id==='00' ? p.x>-227000&&p.x<-170000&&p.y>-2150000&&p.y<-2103000 : p.x>-244000&&p.x<-141000&&p.y>-2222000&&p.y<-2153000;
export const pt=e=>e.startPoint||e.insertionPoint||e.insertPoint||e.center||e.vertices?.[0]||e.position||e.location||e.firstCorner;
export const model=(db,id)=>db.entities.filter(x=>x.ownerBlockRecordSoftId==='2'&&(!pt(x)||inRegion(pt(x),id)));
if(process.argv[2]==='report')for(const id of ['00','02','03','04','10','11','17']){
 const db=load(id), e=model(db,id), groups=Object.groupBy(e,e=>e.layer);
 console.log('\n'+id, e.length, Object.keys(db.tables.BLOCK_RECORD.entries).length);
 console.log(Object.entries(groups).map(([k,v])=>k+' '+v.length+' '+Object.entries(Object.groupBy(v,e=>e.type)).map(([t,a])=>t+':'+a.length).join(',')).join('\n'));
 if(id==='02') {
 for(const ty of ['INSERT','HATCH','LWPOLYLINE','MTEXT','ARC','CIRCLE','DIMENSION','TEXT']) console.log(ty,JSON.stringify(e.find(x=>x.type===ty))?.slice(0,1200));
 for(const b of Object.values(db.tables.BLOCK_RECORD.entries).slice(0,7))console.log('block',Object.keys(b),b.name,b.entities?.length,JSON.stringify(b).slice(0,240));
 }
}
