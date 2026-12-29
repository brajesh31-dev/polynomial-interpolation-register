import test from "node:test";
import assert from "node:assert/strict";
import {initial,valid,inspect,evaluate,curve,plot,format,rational,commit,undo} from "../site/model.mjs";
function lagrange(s,q){
 const Q=BigInt(q);
 return BigInt(s.left)*Q*(Q-2n)+BigInt(s.middle)*(8n-2n*Q*Q)+BigInt(s.right)*Q*(Q+2n);
}
function gcd(a,b){for(let k=b;k>=1;k--)if(a%k===0&&b%k===0)return k;}
test("All node triples and half-step probes against independent Lagrange oracle",()=>{
 let cases=0;
 for(let left=-3;left<=3;left++)for(let middle=-3;middle<=3;middle++){
  for(let right=-3;right<=3;right++)for(let q=-4;q<=4;q++){
   const s={left,middle,right,q},r=inspect(s);
   const expected=lagrange(s,q);
   assert.equal(BigInt(r.probe.n)*8n,expected*BigInt(r.probe.d));
   assert.equal(gcd(Math.abs(r.probe.n),r.probe.d),1);
   assert.deepEqual(r.samples,[{n:left===0?0:left,d:1},{n:middle===0?0:middle,d:1},
    {n:right===0?0:right,d:1}]);
   assert.deepEqual(r.rationals,r.coef.map(c=>rational(c,2)));
   assert.equal(BigInt(r.x.n)*2n,BigInt(q)*BigInt(r.x.d));
   const [a,b,c]=curve(r.coef);
   for(const i of [-4,-2,0,2,4]){
    const t=(i+4)/8,u=1-t;
    const y=u*u*a[1]+2*u*t*b[1]+t*t*c[1];
    assert.equal(y,plot(i,Number(lagrange(s,i))/8)[1]);
   }
   cases++;
  }
 }
 assert.equal(cases,3087);
});
test("Known rational values, bounds and reduced forms",()=>{
 assert.equal(format(inspect(initial).probe),"9/4");
 assert.deepEqual(inspect(initial).coef,[2,0,0]);
 assert.equal(format(inspect({left:0,middle:1,right:3,q:3}).probe),"35/8");
 assert.equal(format(inspect({left:-1,middle:0,right:1,q:-3}).probe),"-3/2");
 assert.equal(format(evaluate([0,0,0],0)),"0");
 for(const s of [null,undefined,{...initial,left:4},{...initial,q:5},{...initial,middle:1.5}]){
  assert.equal(valid(s),false);assert.throws(()=>inspect(s),RangeError);
 }
});
test("Distinct snapshots and bounded history",()=>{
 let applied={...initial},history=[],draft={...initial,left:0};
 ({applied,history}=commit(applied,draft,history));assert.equal(history.length,1);
 ({applied,history}=commit(applied,draft,history));assert.equal(history.length,1);
 ({applied,history}=undo(applied,history));assert.deepEqual(applied,initial);
 for(let i=0;i<40;i++)({applied,history}=commit(applied,{...initial,q:i%9-4},history));
 assert.equal(history.length,32);
});
