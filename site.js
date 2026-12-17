{
const $=s=>document.querySelector(s),URL_="https://qesyulwobkvocfjrgafc.supabase.co",KEY="sb_publishable_a7dOzMWeGzGEeH0p7goeXg_mjhY7xmL";
const sb=self.C2TEST||supabase.createClient(URL_,KEY,{auth:{storageKey:"c2-auth"}}),mail=u=>u.trim().toLowerCase()+"@c2-trainer.invalid",msg=t=>$("#gm").textContent=t;
let up=false;
const rules=()=>{const u=$("#gu").value.trim(),p=$("#gp").value,set=(x,i,ok)=>$(x).children[i].classList.toggle("y",ok);set("#ru",0,u.length>=3&&u.length<=20);set("#ru",1,/^[a-z0-9_.-]+$/i.test(u));set("#rp",0,p.length>=8&&p.length<=72);set("#rc",0,!!$("#gc").value.trim())};
["#gu","#gp","#gc"].forEach(x=>$(x).addEventListener("input",rules));
$("#gs").onclick=()=>{up=!up;$("#gl").hidden=!up;["#ru","#rp","#rc"].forEach(x=>$(x).hidden=!up);rules();$("#gc").required=up;$("#gb").textContent=up?"Create account":"Log in";$("#gs").textContent=up?"I already have an account":"Create an account";$("#gi").textContent=up?"Pick any username. No email is stored, so a forgotten password can't be reset by mail. Write it down.":"Log in to load your progress.";$("#gp").autocomplete=up?"new-password":"current-password";msg("")};
$("#gf").onsubmit=async e=>{e.preventDefault();const u=$("#gu").value.trim().toLowerCase(),p=$("#gp").value,b=$("#gb");b.disabled=true;msg("");try{
 if(up){if(!/^[a-z0-9_.-]{3,20}$/.test(u))throw"Username: 3 to 20 letters, numbers, dots, dashes or underscores.";if(p.length<8||p.length>72)throw"Password: 8 to 72 characters.";const r=await fetch(URL_+"/functions/v1/signup",{method:"POST",headers:{"Content-Type":"application/json",apikey:KEY},body:JSON.stringify({username:u,password:p,code:$("#gc").value})});const j=await r.json().catch(()=>({}));if(!r.ok)throw j.error||"The account could not be created."}
 const{error}=await sb.auth.signInWithPassword({email:mail(u),password:p});if(error)throw/invalid/i.test(error.message)?"Wrong username or password.":error.message;await open_()}catch(x){msg(typeof x=="string"?x:"No connection. Try again.")}b.disabled=false};
const bad=e=>({code:e?.code=="42501"||e?.code=="PGRST301"?"not_granted":e?.code=="23514"?"quota_exceeded":"unavailable",message:e?.message});
let opened=false;
async function open_(){if(opened)return;const{data:{session}}=await sb.auth.getSession();if(!session)return;const id=session.user.id;
 const[k,m]=await Promise.all([sb.from("class_key").select("value").single(),sb.from("members").select("username").single()]);if(k.error||m.error)throw"Your account could not be loaded. Try again.";
 const raw=new Uint8Array(await(await fetch("class.bin")).arrayBuffer()),key=await crypto.subtle.importKey("raw",Uint8Array.from(atob(k.data.value),c=>c.charCodeAt(0)),"AES-GCM",false,["decrypt"]);
 const code=new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:raw.slice(0,12)},key,raw.slice(12)));opened=true;
 const pull=async()=>{const{data,error}=await sb.from("progress").select("doc,data");if(error)throw bad(error);return{docs:data.map(r=>({id:r.doc,data:()=>r.data})),metadata:{fromCache:false}}};
 const write=doc=>async p=>{const{error}=await sb.rpc("save_progress",{p_doc:doc,p_patch:p});if(error)throw bad(error)};
 const col={doc:d=>({set:write(d),update:write(d)}),onSnapshot(f){let t=0;const go=()=>pull().then(f).catch(()=>{setTimeout(go,15000)});go();document.addEventListener("visibilitychange",()=>{if(!document.hidden&&Date.now()-t>5000){t=Date.now();pull().then(f).catch(()=>{})}})}};
 const syn=self.speechSynthesis,voices=()=>syn.getVoices().filter(v=>/^en/i.test(v.lang)),ready=()=>new Promise(r=>{if(voices().length)return r();syn.addEventListener("voiceschanged",()=>r(),{once:true});setTimeout(r,1500)});let stop=0;
 const tts=syn&&{async speak(lines){await ready();const V=voices().sort((a,b)=>/GB/.test(b.lang)-/GB/.test(a.lang));if(!V.length)throw{code:"none"};const mine=++stop,map={airy:0,buttery:1,glassy:2,rounded:3};syn.cancel();for(const l of lines)for(const s of l.text.match(/[^.!?]+[.!?]+['"]?|[^.!?]+$/g)||[]){if(mine!=stop)throw{code:"viewer_stopped"};await new Promise((ok,no)=>{const u=new SpeechSynthesisUtterance(s.trim());u.voice=V[map[l.voice]%V.length];u.lang=u.voice.lang;u.pitch=V.length>3?1:[1.15,.8,1,.92][map[l.voice]];u.onend=ok;u.onerror=e=>no({code:e.error=="canceled"||e.error=="interrupted"?"viewer_stopped":"x"});syn.speak(u)})}},stop(){stop++;syn.cancel()}};
 self.claude={use:async n=>n=="user"?{id:async()=>id}:n=="db"?{collection:()=>col}:n=="tts"?tts:null};self.C2SITE={ns:id};
 const s=document.createElement("script");s.textContent=code;document.head.append(s);const a=document.createElement("script");a.src="app.js";document.body.append(a);
 $("#an").textContent=m.data.username;$("#acc").hidden=false;$("#gate").hidden=true;$("#gp").value=""}
$("#lo").onclick=async()=>{const b=$("#lo");b.disabled=true;const w=new Promise(r=>{addEventListener("c2-flushed",r,{once:true});setTimeout(r,4000)});dispatchEvent(new Event("c2-signout"));await w;await sb.auth.signOut({scope:"local"});location.hash="";location.reload()};
$("#pf").onsubmit=async e=>{e.preventDefault();const{error}=await sb.auth.updateUser({password:$("#np").value});$("#pm").textContent=error?error.message:"Password changed.";if(!error)$("#np").value=""};
open_().catch(e=>msg(typeof e=="string"?e:"No connection. Reload the page."));
}
