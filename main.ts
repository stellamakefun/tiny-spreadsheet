import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const V={e:'#VALUE!'},Z={e:'#DIV/0!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},K={e:'#CIRC!'};
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function P(s){let t=[...s.matchAll(TOK)],i=0;
let op=v=>t[i]?.[5]===v;
let bin=(n,o)=>()=>{let x=n();while(o.includes(t[i]?.[5]))x=['b',t[i++][5],x,n()];return x};
let pr=()=>{let q=t[i++];if(!q)return['l',null];
if(q[1]||q[2])return['l',q[1]?+q[1]:q[2].slice(1,-1).replaceAll('""','"')];
if(q[3]){let p=q[3].replaceAll('$','').split(':'),u=at(p[0]),v=p[1]?at(p[1]):u;return p[1]?['g',u[0]<v[0]?u[0]:v[0],u[1]<v[1]?u[1]:v[1],u[0]>v[0]?u[0]:v[0],u[1]>v[1]?u[1]:v[1]]:['r',u[0],u[1]]}
if(q[4]){let w=q[4].toUpperCase(),a=[];
if(!op('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['n',w];
for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a]}
let e=cm();i++;return e};
let un=()=>(op('-')||op('+')?['u',t[i++][5],un()]:pr());
let pc=()=>{let x=un();for(;op('%');i++)x=['p',x];return x};
let cm=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'<=<>=');
return cm()}
function W(text){
let C=new Map(),Q=[];
for(let l of text.split('\n')){if(!l)continue;let[rf,s]=l.split('\t'),[c,r]=at(rf),x={};
if(s[0]=='='){x.a=P(s.slice(1));Q.push([rf,c,r])}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s&&+s==s?+s:s;
C.set(r*32+c,x)}
let F=[...C.values()].filter(x=>x.a);
for(let f of F){let s=new Set(),w=n=>{if(!n)return;let k=n[0];
if(k=='r'){let g=C.get(n[2]*32+n[1]);g&&g.a&&s.add(g)}
else if(k=='g')for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){let g=C.get(r*32+c);g&&g.a&&s.add(g)}
else if(k=='b'){w(n[2]);w(n[3])}else if(k=='f')n[2].forEach(w);else w(n[k=='p'?1:2])};
w(f.a);f.d=[...s]}
for(let f of F){let s=[...f.d],v=new Set();
while(s.length){let g=s.pop();if(g===f){f.y=1;break}if(!v.has(g)){v.add(g);s.push(...g.d)}}}
const toN=v=>typeof v=='number'?v:v===null?0:v&&v.e?v:typeof v=='boolean'?v?1:0:(v=v.trim().match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)(%?)$/))?v[2]?+v[1]/100:+v[1]:V;
const toT=v=>typeof v=='string'?v:v===null?'':v&&v.e?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const toB=v=>typeof v=='boolean'?v:v&&v.e?v:v===null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const df=(a,b)=>a===null?(typeof b=='number'?0:typeof b=='string'?'':false):a;
const ord=(a,b)=>{a=df(a,b);b=df(b,a);
let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const get=(c,r)=>{let x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.y)return K;if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const rc=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const co=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const nums=a=>{let o=[];for(let n of a){let q=rc(n);
if(q)for(let v of co(q)){if(v&&v.e)return v;if(typeof v=='number')o.push(v)}
else{let v=toN(ev(n));if(v&&v.e)return v;o.push(v)}}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];
if(x===null||x&&x.e||rk(x)!==rk(v))continue;let o=ord(x,v);
if(t===0){if(o===0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const wh=v=>v&&v.e?v:Math.trunc(v),fin=x=>Number.isFinite(x)?x:U,sm=x=>x.reduce((s,y)=>s+y,0);
const N2=(a,f)=>{let x=nums(a);return x&&x.e?x:f(x)};
function side(a,l){if(!a.length||a.length>2)return V;let t=toT(ev(a[0]));if(t&&t.e)return t;
let n=a.length==2?wh(toN(ev(a[1]))):1;if(n&&n.e)return n;if(n<0)return V;return l?t.slice(0,n):n?t.slice(-n):''}
function part(a,k){if(a.length-1)return V;let n=toN(ev(a[0]));if(n&&n.e)return n;
n=wh(n);if(n<61||n>2958465)return U;return new Date((n-25569)*864e5).toISOString().slice(0,10).split('-').map(Number)[k]}
const FN={
SUM:a=>N2(a,x=>fin(sm(x))),
AVERAGE:a=>N2(a,x=>x.length?fin(sm(x)/x.length):Z),
MIN:a=>N2(a,x=>x.length?Math.min(...x):0),
MAX:a=>N2(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);
if(q)for(let v of co(q))n+=typeof v=='number';
else{let v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&(v=toN(v),!v.e)}}return n},
IF:a=>{if(a.length<2||a.length>3)return V;let c=toB(ev(a[0]));if(c&&c.e)return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return V;let v=ev(a[0]);if(v&&v.e)return v;if(v===null)return A;
let q=rc(a[1]);if(!q)return V;let c=wh(toN(ev(a[2])));if(c&&c.e)return c;
let p=a.length==4?toB(ev(a[3])):true;if(p&&p.e)return p;if(c<1)return V;
if(c>q[2]-q[0]+1)return R;let k=look(v,co([q[0],q[1],q[0],q[3]]),p?1:0);
return k<0?A:get(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return V;let q=rc(a[0]);if(!q)return V;
let r=wh(toN(ev(a[1])));if(r&&r.e)return r;let c=1;
if(a.length==3){c=wh(toN(ev(a[2])));if(c&&c.e)return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}
if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;
return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return V;let v=ev(a[0]);if(v&&v.e)return v;if(v===null)return A;
let q=rc(a[1]);if(!q)return V;let t=1;
if(a.length==3){t=wh(toN(ev(a[2])));if(t&&t.e)return t;t=Math.sign(t)}
if(q[1]!=q[3]&&q[0]!=q[2])return A;let k=look(v,co(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(let x of a){let q=rc(x);
for(let v of q?co(q):[ev(x)]){let t=toT(v);if(t&&t.e)return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(a.length-1)return V;let t=toT(ev(a[0]));return t&&t.e?t:t.length},
DATE:a=>{if(a.length-3)return V;let p=[];
for(let x of a){let v=wh(toN(ev(x)));if(v&&v.e)return v;p.push(v)}
if(p[0]<1900||p[0]>9999)return U;
let mo=p[0]*12+p[1]-1,yy=Math.floor(mo/12),z=yy>=0&&yy<100?400:0,s=Date.UTC(yy+z,mo-yy*12,1)/864e5-(z?146097:0)+p[2]+25568;
return s<61||s>2958465||s!=s?U:s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){let k=n[0];
if(k=='l')return n[1];
if(k=='r')return get(n[1],n[2]);
if(k=='g')return V;
if(k=='n')return N;
if(k=='u'){let v=ev(n[2]);if(n[1]=='+')return v;let x=toN(v);return x&&x.e?x:-x||0}
if(k=='p'){let x=toN(ev(n[1]));return x&&x.e?x:x/100}
if(k=='f'){let f=FN[n[1]];return f?f(n[2]):N}
return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(op,a,b){
if(op=='&'){let s=toT(a);if(s&&s.e)return s;let t=toT(b);return t&&t.e?t:s+t}
if('<=<>='.includes(op)){if(a&&a.e)return a;if(b&&b.e)return b;
let o=ord(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
let x=toN(a);if(x&&x.e)return x;let y=toN(b);if(y&&y.e)return y;
if(op=='+'||op=='-'||op=='*')return fin(op=='+'?x+y:op=='-'?x-y:x*y);
if(op=='/')return y==0?Z:fin(x/y);
if(x==0&&y==0)return U;if(x==0&&y<0)return Z;
let p=Math.pow(x,y);return Number.isNaN(p)?U:fin(p)}
const fmt=v=>v&&v.e?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+v;
return Q.map(q=>q[0]+'\t'+fmt(get(q[1],q[2]))+'\n').join('')}
for(let id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
