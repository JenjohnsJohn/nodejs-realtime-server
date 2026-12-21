import test from 'node:test'
import assert from 'node:assert/strict'
import {server} from './index.mjs'
import {once} from 'node:events'
test('event resumption and terminal status',async t=>{
  const app = server().listen(0,'127.0.0.1')
  t.after(()=>app.close())
  await once(app,'listening')
  const get = offset=>fetch('http://127.0.0.1:'+app.address().port+'/events',
    {headers:{'Last-Event-ID':offset}})
  for(let i=0;i<2;i++) assert.equal(await (await get('2')).text(),'id: 3\ndata: {"step":3}\n\n')
  assert.equal((await get('3')).status,204)
  assert.equal((await get('-1')).status,400)
})
