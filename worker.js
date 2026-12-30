const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,PUT,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Content-Type": "application/json; charset=utf-8"
};
const json = (data, status=200) => new Response(JSON.stringify(data), {status, headers:corsHeaders});
const enc = new TextEncoder();
function b64url(bytes){ return btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""); }
async function sign(payload, secret){
  const key=await crypto.subtle.importKey("raw",enc.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  return b64url(await crypto.subtle.sign("HMAC",key,enc.encode(payload)));
}
async function tokenFor(secret){
  const payload=b64url(enc.encode(JSON.stringify({role:"teacher",exp:Date.now()+30*24*60*60*1000})));
  return payload+"."+await sign(payload,secret);
}
async function verifyToken(request,secret){
  const raw=(request.headers.get("Authorization")||"").replace(/^Bearer\s+/i,"");
  const [payload,sig]=raw.split(".");
  if(!payload||!sig||sig!==await sign(payload,secret)) return false;
  try{const data=JSON.parse(atob(payload.replace(/-/g,"+").replace(/_/g,"/")));return data.role==="teacher"&&data.exp>Date.now();}catch{return false;}
}
async function readState(env){
  const row=await env.DB.prepare("SELECT state_json FROM app_state WHERE id='main'").first();
  return row?JSON.parse(row.state_json):{students:[],tests:[],results:[],notes:[],tasks:[],lessons:[],customSections:[],content:{},profile:{}};
}
async function writeState(env,state){
  const clean={students:state.students||[],tests:state.tests||[],results:state.results||[],notes:state.notes||[],tasks:state.tasks||[],lessons:state.lessons||[],customSections:state.customSections||[],content:state.content||{},profile:state.profile||{}};
  await env.DB.prepare("INSERT INTO app_state(id,state_json,updated_at) VALUES('main',?,datetime('now')) ON CONFLICT(id) DO UPDATE SET state_json=excluded.state_json,updated_at=excluded.updated_at").bind(JSON.stringify(clean)).run();
}
export default {
 async fetch(request,env){
  if(request.method==="OPTIONS") return new Response(null,{headers:corsHeaders});
  const url=new URL(request.url), path=url.pathname;
  try{
   if(path==="/api/health"&&request.method==="GET"){await env.DB.prepare("SELECT 1").first();return json({ok:true,database:true});}
   if(path==="/api/login/teacher"&&request.method==="POST"){
    const body=await request.json();
    if(!env.TEACHER_PASSWORD||!env.AUTH_SECRET) return json({error:"Müəllim girişi serverdə konfiqurasiya edilməyib."},503);
    if(typeof body.password!=="string"||body.password!==env.TEACHER_PASSWORD) return json({error:"Giriş kodu yanlışdır."},401);
    return json({token:await tokenFor(env.AUTH_SECRET)});
   }
   if(path==="/api/state"&&request.method==="GET"){
    if(!await verifyToken(request,env.AUTH_SECRET||"")) return json({error:"İcazə yoxdur."},401);
    return json(await readState(env));
   }
   if(path==="/api/state"&&request.method==="PUT"){
    if(!await verifyToken(request,env.AUTH_SECRET||"")) return json({error:"İcazə yoxdur."},401);
    const state=await request.json();await writeState(env,state);return json({ok:true});
   }
   if(path==="/api/public"&&request.method==="GET"){
    const s=await readState(env);
    const results=s.results||[];const earned=results.reduce((sum,r)=>sum+Math.max(0,Number(r.score)||0),0),possible=results.reduce((sum,r)=>sum+Math.max(0,Number(r.maxScore)||0),0);const average=possible?100*earned/possible:null;return json({lessons:(s.lessons||[]).filter(x=>x.active!==false),tests:s.tests||[],content:s.content||{},profile:s.profile||{},customSections:s.customSections||[],stats:{students:(s.students||[]).length,tests:new Set([...(s.tests||[]).map(t=>t.title||t.name||""),...results.map(r=>r.testName||"")].map(x=>String(x||"").trim()).filter(Boolean)).size,average}});
   }
   if(path==="/api/parent/login"&&request.method==="POST"){
    const body=await request.json(), code=String(body.code||"").trim().toUpperCase();
    const s=await readState(env), student=(s.students||[]).find(x=>String(x.code||"").toUpperCase()===code);
    if(!student) return json({error:"Şagird kodu tapılmadı."},401);
    return json({student,results:(s.results||[]).filter(x=>x.studentCode===student.code),notes:(s.notes||[]).filter(x=>x.studentCode===student.code),tasks:s.tasks||[],lessons:(s.lessons||[]).filter(x=>x.active!==false)});
   }
   return env.ASSETS ? env.ASSETS.fetch(request) : json({error:"Tapılmadı."},404);
  }catch(e){return json({error:"Server xətası.",detail:String(e&&e.message||e)},500);}
 }
};
