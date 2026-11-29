import test from 'node:test'
import assert from 'node:assert/strict'
import { isPageRequest, recordVisit } from './visitor-analytics.js'

const html = () => new Response('<html></html>', {headers:{'Content-Type':'text/html'}})
test('only successful main-site HTML requests count', () => {
  assert.equal(isPageRequest(new Request('https://vektas.com/pricing/'),html()),true)
  assert.equal(isPageRequest(new Request('https://vektas.com/blog/a-post'),html()),true)
  for (const url of ['https://vektas.com/assets/app.js','https://vektas.com/api/contact','https://ambrosia.vektas.com/']) {
    assert.equal(isPageRequest(new Request(url),html()),false)
  }
  assert.equal(isPageRequest(new Request('https://vektas.com/'),new Response('',{status:404})),false)
})
test('logging excludes raw IP and query strings', async () => {
  let values
  const request = new Request('https://vektas.com/pricing/?secret=private',{headers:{'CF-Connecting-IP':'192.0.2.1','Referer':'https://example.com/private?secret=abc','User-Agent':'ExampleBot'}})
  const env = {VISITOR_LOGGING:'true',VISITOR_LIMIT:{limit:async()=>({success:true})},DB:{prepare:()=>({bind:(...args)=>{values=args;return {run:async()=>{}}}})}}
  await recordVisit(request,html(),env)
  assert.ok(values)
  assert.equal(values[2],'/pricing')
  assert.equal(values[4],'example.com')
  assert.equal(values[11],'possible_bot')
  assert.ok(!JSON.stringify(values).includes('192.0.2.1'))
  assert.ok(!JSON.stringify(values).includes('secret'))
})
test('disabled or rate-limited requests do not write', async () => {
  const request = new Request('https://vektas.com/',{headers:{'CF-Connecting-IP':'192.0.2.1'}})
  const env = {VISITOR_LOGGING:'false',DB:{prepare:()=>{throw new Error('unexpected write')}},VISITOR_LIMIT:{limit:async()=>({success:false})}}
  await recordVisit(request,html(),env)
  await recordVisit(request,html(),{...env,VISITOR_LOGGING:'true'})
})
