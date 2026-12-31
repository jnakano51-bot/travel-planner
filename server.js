const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const handler=require('./api/recommend');
const files={'/':'index.html','/index.html':'index.html','/app.js':'app.js','/styles.css':'styles.css'};
http.createServer(async(req,res)=>{
 if(req.url==='/api/recommend'){
  let body='';for await(const chunk of req){body+=chunk;if(body.length>10000){res.writeHead(413).end();return}}
  try{req.body=JSON.parse(body)}catch{req.body=null}
  res.status=function(code){this.statusCode=code;return this};res.json=function(obj){this.setHeader('Content-Type','application/json');this.end(JSON.stringify(obj));return this};
  return handler(req,res);
 }
 const file=files[req.url?.split('?')[0]];if(!file){res.writeHead(404).end('Not found');return}
 res.setHeader('Content-Type',file.endsWith('.html')?'text/html; charset=utf-8':file.endsWith('.css')?'text/css; charset=utf-8':'text/javascript; charset=utf-8');fs.createReadStream(path.join(__dirname,file)).pipe(res);
}).listen(8766,'127.0.0.1',()=>console.log('Wayfinder preview running on http://127.0.0.1:8766'));
