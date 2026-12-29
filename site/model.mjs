export const initial={left:1,middle:0,right:1,q:3};
export const presets=[initial,{left:0,middle:1,right:3,q:3},
 {left:-1,middle:0,right:1,q:-3},{left:2,middle:2,right:2,q:4},
 {left:0,middle:0,right:0,q:0}];
const zero=v=>v===0?0:v;
export const valid=s=>s!==null&&typeof s==="object"&&
 ["left","middle","right"].every(k=>Number.isInteger(s[k])&&s[k]>=-3&&s[k]<=3)&&
 Number.isInteger(s.q)&&s.q>=-4&&s.q<=4;
function gcd(a,b){while(b){const r=a%b;a=b;b=r;}return a;}
export function rational(n,d){
 if(!Number.isInteger(n)||!Number.isInteger(d)||d<=0)throw new RangeError("Invalid rational");
 const g=gcd(Math.abs(n),d);return {n:zero(n/g),d:d/g};
}
export const format=r=>r.d===1?String(r.n):r.n+"/"+r.d;
export function coefficients(s){
 if(!valid(s))throw new RangeError("Use integer node values −3..3 and half-step index −4..4");
 return [zero(s.left+s.right-2*s.middle),zero(s.right-s.left),zero(2*s.middle)];
}
export function evaluate(coef,q){
 const [A,B,C]=coef;return rational(A*q*q+2*B*q+4*C,8);
}
export function inspect(s){
 const coef=coefficients(s);
 const probe=evaluate(coef,s.q),x=rational(s.q,2);
 return {coef,rationals:coef.map(v=>rational(v,2)),probe,x,
  samples:[-2,0,2].map(q=>evaluate(coef,q))};
}
export const plot=(q,v)=>[150+30*q,110-4*v];
export function curve(coef){
 const left=evaluate(coef,-4),right=evaluate(coef,4),middle=evaluate(coef,0);
 const a=left.n/left.d,b=right.n/right.d,c=middle.n/middle.d;
 return [plot(-4,a),plot(0,2*c-(a+b)/2),plot(4,b)];
}
export const equal=(a,b)=>["left","middle","right","q"].every(k=>a[k]===b[k]);
export function commit(applied,draft,history){
 inspect(draft);
 return equal(applied,draft)?{applied,history}:
  {applied:{...draft},history:[...history,applied].slice(-32)};
}
export function undo(applied,history){
 return history.length?{applied:history.at(-1),history:history.slice(0,-1)}:
  {applied,history};
}
