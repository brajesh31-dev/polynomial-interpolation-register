const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/polynomial-interpolation-register/";
const known=new Set(fs.readdirSync(root,{recursive:true})
  .filter(f=>fs.statSync(path.join(root,f)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",
  ".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  const ok=known.has(file);
  if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});

async function run(browser,url,width,motion){
  const c=await browser.newContext({viewport:{width,height:900},
    hasTouch:width<=390,reducedMotion:motion});
  const p=await c.newPage(),errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  assert.equal((await p.goto(url)).status(),200);
  const read=id=>p.locator("#"+id).textContent();
  const value=id=>p.locator("#"+id).inputValue();
  const click=async id=>{
    if(width<=390)await p.locator("#"+id).tap();
    else await p.locator("#"+id).click();
  };
  await p.waitForFunction(()=>document.querySelector("#graph .curve"));
  const path=id=>p.locator("#"+id+" .curve").getAttribute("d");
  const probe=id=>p.locator("#"+id+" .probe").evaluate(el=>[el.getAttribute("x"),el.getAttribute("y")]);
  const original=await path("graph");
  assert.equal(original,"M 30 94 Q 150 126 270 94");
  assert.equal(await read("applied-receipt"),"a=1 · b=0 · c=0 · f(3/2) = 9/4");
  assert.deepEqual(await probe("graph"),["236","97"]);
  assert.deepEqual(await p.locator("#rows tr").first().locator("td").allTextContents(),["-1","1","1"]);
  await click("preset-1");
  assert.equal(await read("draft-receipt"),"a=1/2 · b=3/2 · c=1 · f(3/2) = 35/8");
  assert.equal(await path("graph"),original);
  await click("apply");assert.equal(await read("history"),"1");
  assert.equal(await read("coef-receipt"),"2a, 2b, 2c = 1, 3, 2");
  assert.equal(await path("graph"),"M 30 110 Q 150 114 270 86");
  await click("undo");assert.equal(await path("graph"),original);
  await click("preset-2");await click("apply");
  assert.equal(await read("applied-receipt"),"a=0 · b=1 · c=0 · f(-3/2) = -3/2");
  await p.locator("#q").focus();await p.keyboard.press("End");
  assert.equal(await value("q"),"4");assert.equal(await read("draft-receipt"),"a=0 · b=1 · c=0 · f(2) = 2");
  assert.match(await read("applied-receipt"),/f\(-3\/2\)/);
  await p.locator("#left").fill("4");assert.equal(await read("draft-receipt"),"Invalid draft");
  assert.ok(await p.locator("#apply").isDisabled());
  await click("preset-3");await click("apply");
  assert.equal(await read("applied-receipt"),"a=0 · b=0 · c=2 · f(2) = 2");
  await click("preset-4");await click("apply");
  assert.equal(await path("graph"),"M 30 110 Q 150 110 270 110");
  await click("reset");assert.equal(await read("history"),"0");
  assert.equal(await path("graph"),original);
  const layout=await p.evaluate(()=>({viewport:innerWidth,width:document.documentElement.scrollWidth,
    table:document.querySelector(".tablewrap").clientWidth,
    tableScroll:document.querySelector(".tablewrap").scrollWidth}));
  assert.ok(layout.width<=layout.viewport,JSON.stringify({width,motion,layout}));
  if(width===320)assert.ok(layout.tableScroll>layout.table);
  assert.equal((await p.goto(url+"absent")).status(),404);
  assert.deepEqual(errors,[]);
  await c.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
    headless:true,args:["--no-sandbox"]});
  try{
    for(const width of [1280,768,390,320]){
      for(const motion of ["reduce","no-preference"]){
        await run(browser,"http://127.0.0.1:"+server.address().port+prefix,width,motion);
      }
    }
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
