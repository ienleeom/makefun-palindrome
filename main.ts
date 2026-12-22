import * as fs from 'fs';
const inp = fs.readdirSync('/input').find(f=>f.endsWith('.in'))!;
let text = fs.readFileSync('/input/'+inp,'utf8');
if (text.charCodeAt(0)===0xFEFF) text=text.slice(1);
const lines = text.split('\n');
if (lines.length && lines[lines.length-1]==='') lines.pop();
function longest /* manacher */(s:string):number{
  const n=s.length; if(!n) return 0;
  const d1=new Array(n).fill(0); let l=0,r=-1;
  for(let i=0;i<n;i++){let k=i>r?1:Math.min(d1[l+r-i],r-i+1); while(i-k>=0&&i+k<n&&s[i-k]===s[i+k])k++; d1[i]=k--; if(i+k>r){l=i-k;r=i+k;}}
  const d2=new Array(n).fill(0); l=0;r=-1;
  for(let i=0;i<n;i++){let k=i>r?0:Math.min(d2[l+r-i+1],r-i+1); while(i-k-1>=0&&i+k<n&&s[i-k-1]===s[i+k])k++; d2[i]=k--; if(i+k>r){l=i-k-1;r=i+k;}}
  let best=1; for(let i=0;i<n;i++){best=Math.max(best,2*d1[i]-1,2*d2[i]);} return best;
}
fs.mkdirSync('/output',{recursive:true});
fs.writeFileSync('/output/'+inp.replace(/\.in$/,'.out'), lines.map(s=>String(longest(s.replace(/\r$/,'')))).join('\n')+'\n');
