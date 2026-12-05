import {env} from 'cloudflare:workers';
const interests=new Set(['','Cairo and the medieval Islamic world','Baghdad and the Abbasid world','Ancient Egypt','Ancient Rome','Medieval Europe','Other world histories','Here for the choices']);
const choiceTitles=new Set(['Build a visible new capital','Strengthen the connections','Hear more voices first']);
const clip=(v:unknown,max=120)=>typeof v==='string'?v.slice(0,max).replace(/[\x00-\x1f]/g,''):null;
const reply=(body:unknown,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function hash(value:string){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value)))).map(v=>v.toString(16).padStart(2,'0')).join('')}
export async function POST(request:Request){
 if(request.headers.get('origin')!==new URL(request.url).origin)return reply({error:'Please submit the form from this website.'},403);
 if(!request.headers.get('content-type')?.includes('application/json'))return reply({error:'Unsupported request.'},415);
 const raw=await request.text();if(raw.length>4096)return reply({error:'This submission is too large.'},413);
 let data;try{data=JSON.parse(raw)}catch{return reply({error:'Please check your details and try again.'},400)}
 if(!data||typeof data!=='object')return reply({error:'Please check your details.'},400);
 if(data.website)return reply({ok:true});
 const email=typeof data.email==='string'?data.email.trim().toLowerCase():'';
 if(email.length>254||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return reply({error:'Please enter a valid email address.'},400);
 if(data.consent!==true)return reply({error:'Please agree to receive Chronicle invitations and updates.'},400);
 if(!interests.has(data.interest||''))return reply({error:'Please choose an available setting.'},400);
 if(!env.DB)return reply({error:'The signup service is temporarily unavailable. Please try again later.'},503);
 try{const now=Date.now();const bucket=Math.floor(now/3600000);const ip=request.headers.get('cf-connecting-ip')||'local';const key=await hash(ip+':'+bucket);
 const limit=await env.DB.prepare('INSERT INTO signup_limits (key,hits,created_at) VALUES (?,1,?) ON CONFLICT(key) DO UPDATE SET hits=hits+1 WHERE hits<8 RETURNING hits').bind(key,now).first();if(!limit)return reply({error:'Too many attempts. Please try again in an hour.'},429);
 const token=crypto.randomUUID()+crypto.randomUUID();const tokenHash=await hash(token);
 const inserted=await env.DB.prepare('INSERT INTO waitlist (id,email,interest,choice,source,medium,campaign,consent_version,created_at,removal_hash) VALUES (?,?,?,?,?,?,?,?,?,?) ON CONFLICT(email) DO NOTHING RETURNING id').bind(crypto.randomUUID(),email,data.interest||'',choiceTitles.has(data.choice)?data.choice:null,clip(data.source),clip(data.medium),clip(data.campaign),'2026-11-24',new Date().toISOString(),tokenHash).first();
 await env.DB.prepare('DELETE FROM signup_limits WHERE created_at < ?').bind(now-86400000).run();
 return reply({ok:true,...(inserted?{removalUrl:'/leave-list?token='+encodeURIComponent(token)}:{})});
 }catch{return reply({error:'We couldn’t save your place. Please try again in a moment.'},503)}
}
