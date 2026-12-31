// Run the static site with its Vercel PDF handler locally (Node 22+).
import http from "node:http";
import {readFile} from "node:fs/promises";
import pdf from "../api/pdf.js";

const types = {
  html:"text/html; charset=utf-8", js:"text/javascript", css:"text/css",
  png:"image/png", svg:"image/svg+xml", webp:"image/webp",
  woff2:"font/woff2", webmanifest:"application/manifest+json"
};
http.createServer(async (req,res)=>{
  const {pathname,searchParams}=new URL(req.url,"http://localhost");
  if(pathname==="/api/pdf"){
    req.query=Object.fromEntries(searchParams);
    res.status=code=>{res.statusCode=code;return res};
    res.json=data=>{res.setHeader("Content-Type","application/json");res.end(JSON.stringify(data))};
    res.send=data=>res.end(data);
    return pdf(req,res);
  }
  const file=pathname==="/" ? "/index.html" : pathname;
  const type=types[file.split(".").at(-1)];
  if(type && /^\/(?:index\.html|favicon\.svg|(?:css|js|assets|assets\/fonts)\/[a-zA-Z0-9_.-]+)$/.test(file)){
    try{
      const body=await readFile(new URL(".."+file,import.meta.url));
      res.writeHead(200,{"Content-Type":type});
      return res.end(body);
    }catch{ /* Missing file */ }
  }
  res.writeHead(404);
  res.end();
}).listen(3000, "0.0.0.0");
