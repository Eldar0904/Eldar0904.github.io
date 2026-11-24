import assert from 'node:assert/strict';
const base=process.env.TEST_ORIGIN||'http://127.0.0.1:5175';
async function post(path,body,origin=base){return fetch(base+path,{method:'POST',headers:{'Content-Type':'application/json',origin},body:JSON.stringify(body)})}
assert.equal((await fetch(base)).status,200);
assert.equal((await fetch(base+'/api/admin/export')).status,403,'Anonymous exports must be rejected');
assert.equal((await post('/api/waitlist',{email:'bad',consent:true})).status,400);
assert.equal((await post('/api/waitlist',{email:'no-consent@example.com',consent:false})).status,400);
assert.equal((await post('/api/waitlist',{email:'cross-origin@example.com',consent:true},'https://unrelated.example')).status,403);
const email=`chronicle-api-${Date.now()}@example.com`;
const body={email,interest:'Ancient Rome',consent:true,source:'integration-test',choice:'Hear more voices first'};
const created=await post('/api/waitlist',body);assert.equal(created.status,200);const data=await created.json();assert.match(data.removalUrl,/^\/leave-list\?token=/);
const duplicate=await post('/api/waitlist',body);assert.equal(duplicate.status,200);assert.equal((await duplicate.json()).removalUrl,undefined,'Duplicate must not disclose an existing removal token');
const token=new URL(data.removalUrl,base).searchParams.get('token');
assert.equal((await post('/api/leave-list',{token})).status,200,'Private removal link must work');
assert.equal((await post('/api/leave-list',{token:'invalid'})).status,400);
console.log('PASS: page, anonymous export rejection, validation, consent, origin protection, durable signup response, duplicate handling and private removal.');
