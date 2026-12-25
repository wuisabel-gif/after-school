import assert from 'node:assert/strict';
import {read,validCode,newCode} from '../dist/duo.js';
const pass=m=>assert.deepEqual(read(JSON.stringify(m)),m),drop=raw=>assert.equal(read(typeof raw==='string'?raw:JSON.stringify(raw)),null,JSON.stringify(raw));
pass({type:'hello',who:'nana',look:{outfit:1},brief:0});pass({type:'scene',i:4,mode:'intro'});pass({type:'beat',i:0,pos:3,pick:1});pass({type:'cheer',n:3});pass({type:'end'});
for(const bad of ['','{','null','[]','"look"',{type:'toString'},{type:'__proto__'},{type:'hello',who:'ren',look:{},brief:0},{type:'look',look:'<img>'},{type:'scene',i:5,mode:'intro'},{type:'scene',i:0,mode:'x'},{type:'beat',i:0,pos:-1},{type:'beat',i:0,pos:1,pick:2},{type:'cheer',n:1.5},{type:'brief',brief:'0'},'{"type":"end","x":"'+'a'.repeat(3000)+'"}'])drop(bad);
assert.equal(read(null),null);assert.ok(validCode(newCode()));assert.notEqual(newCode(),newCode());for(const c of ['','abc','ABCDEFGH','abcd<fgh','abcdefghj'])assert.equal(validCode(c),false);
console.log('duo ok');
