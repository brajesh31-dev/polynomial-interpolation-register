import {initial,presets,valid,rational,format,inspect,plot,curve,commit,undo,equal} from "./model.mjs";
const $=id=>document.getElementById(id);
let applied={...initial},draft={...initial},history=[];
const text=(id,s)=>{$(id).textContent=s};
const ns="http://www.w3.org/2000/svg";
function node(tag,attrs){
 const el=document.createElementNS(ns,tag);
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
 return el;
}
function draw(id,r,s){
 const svg=$(id);svg.replaceChildren();
 svg.append(node("line",{x1:30,x2:270,y1:110,y2:110,class:"axis"}));
 svg.append(node("line",{x1:150,x2:150,y1:26,y2:194,class:"axis"}));
 if(!r)return;
 const [a,b,c]=curve(r.coef);
 svg.append(node("path",{d:"M "+a.join(" ")+" Q "+b.join(" ")+" "+c.join(" "),class:"curve"}));
 [s.left,s.middle,s.right].forEach((v,i)=>{
  const [cx,cy]=plot(2*i-2,v);
  svg.append(node("circle",{cx,cy,r:4,class:"sample","data-node":i}));
 });
 const [cx,cy]=plot(s.q,r.probe.n/r.probe.d);
 svg.append(node("rect",{x:cx-4,y:cy-4,width:8,height:8,class:"probe"}));
}
function receipt(r){
 return "a="+format(r.rationals[0])+" · b="+format(r.rationals[1])+
  " · c="+format(r.rationals[2])+" · f("+format(r.x)+") = "+format(r.probe);
}
function table(r,s){
 $("rows").replaceChildren();
 [s.left,s.middle,s.right].forEach((v,i)=>{
  const tr=document.createElement("tr");
  for(const u of [i-1,v,format(r.samples[i])]){
   const td=document.createElement("td");td.textContent=u;tr.append(td);
  }
  $("rows").append(tr);
 });
}
function sync(){
 for(const key of ["left","middle","right","q"])$(key).value=String(draft[key]);
}
function refresh(message){
 const a=inspect(applied);draw("graph",a,applied);table(a,applied);
 text("applied-receipt",receipt(a));
 text("coef-receipt","2a, 2b, 2c = "+a.coef.join(", "));
 text("probe-x",format(rational(draft.q,2)));
 if(valid(draft)){
  const d=inspect(draft);draw("draft-graph",d,draft);text("draft-receipt",receipt(d));
  $("apply").disabled=equal(applied,draft);text("status",message);
 }else{
  draw("draft-graph",null,draft);text("draft-receipt","Invalid draft");
  $("apply").disabled=true;text("status","Use bounded integer node values");
 }
 $("undo").disabled=history.length===0;text("history",history.length);
}
for(const key of ["left","middle","right","q"]){
 $(key).addEventListener("input",()=>{
  draft[key]=$(key).value===""?NaN:Number($(key).value);refresh("Draft changed");
 });
}
presets.forEach((p,i)=>{
 const b=document.createElement("button");b.id="preset-"+i;
 b.textContent=["Square","Half coefficient","Linear","Constant","Zero"][i];
 b.addEventListener("click",()=>{draft={...p};sync();refresh("Preset drafted");});
 $("presets").append(b);
});
$("apply").addEventListener("click",()=>{
 ({applied,history}=commit(applied,draft,history));refresh("Applied");
});
$("undo").addEventListener("click",()=>{
 ({applied,history}=undo(applied,history));draft={...applied};sync();refresh("Undone");
});
$("reset").addEventListener("click",()=>{
 applied={...initial};draft={...initial};history=[];sync();refresh("Reset");
});
sync();refresh("Ready");
