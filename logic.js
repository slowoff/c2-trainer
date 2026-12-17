// Marking
const norm=s=>(s||"").toLowerCase().replace(/[\u2018\u2019\u00b4`]/g,"'").replace(/[.,;:!?"\u201c\u201d]/g," ").replace(/\bcan't\b/g,"can not").replace(/\bcannot\b/g,"can not").replace(/\bwon't\b/g,"will not").replace(/n't\b/g," not").replace(/'ll\b/g," will").replace(/'ve\b/g," have").replace(/'d\b/g," 'd").replace(/\s+/g," ").trim();
const expand=p=>{let out=[""];for(const tok of norm(p).match(/\([^)]*\)|[^\s()]+/g)||[]){const opt=tok[0]=="(";const alts=(opt?tok.slice(1,-1):tok).split("/").map(x=>x.trim());if(opt)alts.push("");out=out.flatMap(o=>alts.map(a=>(o+" "+a).trim()))}return out};
const fits=(a,pat)=>{const n=norm(a);return !!n&&expand(pat).some(x=>x===n)};
const anyFit=(a,keys)=>keys.some(k=>fits(a,k));
const kwtScore=(a,pats)=>{const n=" "+norm(a)+" ";if(!n.trim())return 0;let best=0;for(const p of pats){const h=p.split("|");if(h.length<2){if(fits(a,p))return 2;continue}const A=expand(h[0]),B=expand(h[1]);for(const x of A)for(const y of B)if(n.trim()===(x+" "+y).trim())return 2;if(A.some(x=>x&&n.startsWith(" "+x+" "))||B.some(y=>y&&n.endsWith(" "+y+" ")))best=1}return best};
const SCALE={Reading:[[0,142],[14,162],[22,180],[28,200],[36,220],[44,230]],"Use of English":[[0,142],[9,162],[13,180],[17,200],[22,220],[28,230]],Writing:[[0,142],[10,162],[16,180],[24,200],[34,220],[40,230]],Listening:[[0,142],[10,162],[14,180],[18,200],[24,220],[30,230]],Speaking:[[0,142],[17,162],[30,180],[45,200],[66,220],[75,230]]};
const toScale=(sk,m)=>{const T=SCALE[sk];for(let i=1;i<T.length;i++)if(m<=T[i][0]){const[a,b]=T[i-1],[c,d]=T[i];return Math.round(b+(m-a)/(c-a)*(d-b))}return 230};
if(typeof module!="undefined")module.exports={norm,expand,fits,anyFit,kwtScore,toScale};
