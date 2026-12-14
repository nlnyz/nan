import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFile } from 'node:child_process';

const root = resolve(process.argv[2] ?? fileURLToPath(new URL('./editor', import.meta.url)));
const port = Number(process.env.DONGYUAN_PORT ?? 8096);
const url = 'http://127.0.0.1:' + port + '/#/editor/dongyuan-1f';
const mime = {
  '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.mjs':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8', '.json':'application/json', '.glb':'model/gltf-binary', '.wasm':'application/wasm',
  '.png':'image/png', '.gif':'image/gif', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.svg':'image/svg+xml',
  '.webp':'image/webp', '.ico':'image/x-icon', '.woff2':'font/woff2', '.ttf':'font/ttf',
};
const server=createServer(async (req,res)=>{
  res.setHeader('Cross-Origin-Opener-Policy','same-origin');
  res.setHeader('Cross-Origin-Embedder-Policy','require-corp');
  res.setHeader('X-Content-Type-Options','nosniff');
  try {
    const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if(req.method!=='GET'&&req.method!=='HEAD') {res.writeHead(405).end();return;}
    if(path.startsWith('/api/')) {
      const payload=JSON.stringify({code:200,message:'',data:{records:[],list:[],total:0}});
      res.writeHead(200,{'Content-Type':mime['.json']}).end(req.method==='HEAD'?'':payload);
      return;
    }
    const file=resolve(root,'.'+(path==='/'?'/index.html':path));
    if(!file.startsWith(root+sep)) {res.writeHead(403).end();return;}
    const attrs=await stat(file);
    if(!attrs.isFile()) {res.writeHead(404).end();return;}
    res.writeHead(200,{'Content-Type':mime[extname(file).toLowerCase()]||'application/octet-stream','Content-Length':attrs.size});
    if(req.method==='HEAD'){res.end();return;}
    createReadStream(file).on('error',()=>res.destroy()).pipe(res);
  }catch {
    if(!res.headersSent)res.writeHead(404);
    res.end();
  }
});
server.on('error',error=>{console.error(error.code==='EADDRINUSE'?'端口已占用。若编辑器已经运行，请打开 '+url:error.message);process.exitCode=1;});
server.listen(port,'127.0.0.1',()=>{
  console.log('东苑食堂一层 · Astral3D Editor');
  console.log(url);
  console.log('关闭此窗口可停止本地编辑器。');
  if(process.argv.includes('--open')&&process.platform==='win32')execFile('rundll32.exe',['url.dll,FileProtocolHandler',url],()=>{});
});
