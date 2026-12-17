// Submit every sitemap URL to IndexNow (Bing/Naver/Yandex etc.).
// Submission is a crawl hint only; it does not guarantee indexing or ranking.
import {readFile} from 'node:fs/promises';
const {domain}=JSON.parse(await readFile('site.json'));
const key=(await readFile(new URL('./indexnow-key.txt',import.meta.url),'utf8')).trim();
const base='https://'+domain;
const sitemap=await (await fetch(base+'/sitemap.xml')).text();
const urlList=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
if(!urlList.length)throw Error('No URLs in sitemap');
for(let i=0;i<urlList.length;i+=10000){
 const chunk=urlList.slice(i,i+10000);
 const res=await fetch('https://api.indexnow.org/indexnow',{method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},body:JSON.stringify({host:domain,key,keyLocation:`${base}/${key}.txt`,urlList:chunk})});
 console.log(JSON.stringify({submitted:chunk.length,status:res.status}));
 if(![200,202].includes(res.status))throw Error('IndexNow HTTP '+res.status);
}
