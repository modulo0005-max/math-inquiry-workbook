import assert from 'node:assert/strict';
import fs from 'node:fs';
import katex from 'katex';
import { parse } from '@babel/parser';
import { curriculumQuestions } from './src/data/curriculumQuestions.js';
import { topicsF } from './src/data/topicsF.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,String(a)+' != '+b);
function reflect([u,v],m) {
  const n=-m*m,t=(-m*u+v-n)/(1+m*m);
  return [u+2*m*t,v-2*t];
}
const cases=[
  {p:2,q:0,roots:[-Math.cbrt(2)],multiplicity:[1],sign:1,count:1},
  {p:0,q:-1,roots:[-1,0,1],multiplicity:[1,1,1],sign:-1,count:3},
  {p:2,q:-3,roots:[-2,1],multiplicity:[1,2],sign:0,count:2},
  {p:0,q:0,roots:[0],multiplicity:[3],sign:0,count:1}
];
for(const {p,q,roots,multiplicity,sign,count} of cases){
  assert.equal(Math.sign(4*q**3+27*p*p),sign);
  assert.equal(new Set(roots).size,count);
  assert.equal(new Set(roots.map(m=>String(m)+','+(-m*m))).size,count);
  for(let i=0;i<roots.length;i++){
    const m=roots[i];
    near(m**3+q*m+p,0);
    near(reflect([0,1],m)[1],-1);
    near(reflect([p,q],m)[0],-p);
    if(multiplicity[i]>=2)near(3*m*m+q,0);
    if(multiplicity[i]===3)near(6*m,0);
  }
}
assert.deepEqual(reflect([0,1],1),[2,-1]);
assert.deepEqual(reflect([2,-3],1),[-2,1]);
assert.deepEqual(reflect([0,1],-2),[-4,-1]);
assert.deepEqual(reflect([2,-3],-2),[-2,-5]);
for(const id of ['ADV-C1-2','STD-C1-2']){
  const topic=curriculumQuestions.find(t=>t.id===id);
  assert.ok(topic.question.includes('중근')||topic.question.includes('이중근'));
  assert.ok(!topic.question.includes('1개 또는 3개'));
}
assert.ok(topicsF.find(t=>t.id==='F09').steps.some(s=>s.includes('2개')));
const guide=fs.readFileSync('./src/components/TeacherGuideTab.jsx','utf8');
parse(guide,{sourceType:'module',plugins:['jsx']});
const raw=guide.match(/const origamiMathMarkdown = \x60([\s\S]*?)\x60;/)[1];
const md=raw.replaceAll('\\\\','\\');
for(const match of md.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$\n]+)\$/g)){
  katex.renderToString(match[1]??match[2],{throwOnError:true});
}
for(const name of ['student','teacher']){
  const s=fs.readFileSync('public/origami-20261222/'+name+'.html','utf8');
  assert.equal((s.match(/class="page"/g)||[]).length,2);
}
console.log('PASS: four root cases, multiplicity, reflection coordinates, curriculum text, JSX, KaTeX, and two-page HTML structure');

