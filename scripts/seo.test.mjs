import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { publicPages, indexablePages, privatePages, routeSeo, SITE_URL } from '../src/lib/seo.ts';
import { historicalProposals, proposalPath } from '../src/lib/proposalArchive.ts';
const config=JSON.parse(readFileSync('vercel.json'));
test('public and private route boundaries have matching initial-HTML routing',()=>{
 for(const path of Object.keys(indexablePages).filter(p=>p!=='/')) assert(config.rewrites.some(r=>r.source===path&&r.destination===`/seo/${path.slice(1)}.html`));
 for(const path of privatePages) { assert.match(routeSeo(path).robots,/noindex/);assert(config.rewrites.some(r=>r.source===path&&r.destination==='/seo/workspace.html')); }
 assert(!config.rewrites.some(r=>r.source.includes('(?!api/')));
});
test('built public documents have one canonical, large share image and real initial text',()=>{
 for(const [path,meta] of Object.entries(indexablePages)) {
  const html=readFileSync(path==='/'?'dist/index.html':`dist/seo/${path.slice(1)}.html`,'utf8');
  assert.equal((html.match(/rel="canonical"/g)||[]).length,1);
  assert(html.includes(`href="${SITE_URL}${path}"`));
  assert(html.includes('content="1200"'));assert(html.includes('summary_large_image'));assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert(!html.includes('noindex'));assert(html.includes(meta.title.replaceAll('&','&amp;')));
 }
 const privateHtml=readFileSync('dist/seo/workspace.html','utf8');assert(privateHtml.includes('noindex,follow'));assert(!privateHtml.includes('rel="canonical"'));
 const sitemap=readFileSync('dist/sitemap.xml','utf8');for(const p of privatePages)assert(!sitemap.includes(`<loc>${SITE_URL}${p}</loc>`));
});
test('the historical archive exposes only its reviewed records, source dates and recorded results',()=>{
 const index=readFileSync('dist/seo/proposals.html','utf8');
 const sitemap=readFileSync('dist/sitemap.xml','utf8');
 const actual=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]);
 assert.deepEqual(actual.sort(),Object.keys(indexablePages).map(path=>SITE_URL+path).sort());
 for(const entry of historicalProposals){
  const p=entry.snapshot, path=proposalPath(p.id);
  assert(index.includes(`href="${path}"`));
  const html=readFileSync(`dist/seo${path}.html`,'utf8');
  const text=html.replace(/<[^>]*>/g,'').replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&#x27;',"'").replaceAll('&lt;','<').replaceAll('&gt;','>');
  assert(text.includes(p.body),`${path} must preserve its original public text`);
  for(const timestamp of [p.created,p.start,p.end]) assert(html.includes(`dateTime="${new Date(timestamp*1000).toISOString()}"`));
  assert(html.includes(`href="${entry.sourceUrl}"`));
  assert(html.includes('href="/proposals"'));
  assert(text.includes('does not establish that the proposal was implemented'));
  assert(text.includes('current policy'));
  for(const choice of p.choices) assert(text.includes(choice));
  for(const total of [p.scores_total,p.quorum]) assert(text.includes(total.toLocaleString('en-US')));
  assert(!/<(?:form|input|textarea)\b/.test(html));
 }
});
test('initial HTML contains the existing public explanations and complete DAO navigation',()=>{
 const expected={
  '/':'Bittrees, Inc. envisions a world where individuals have access to the tools and resources needed to build and grow sustainable communities.',
  '/vision':'Adopted March 27, 2020',
  '/code-of-conduct':'Do not share the personal information of community members without their consent.',
  '/structure':'Each subDAO holds one-third of voting power; major matters need a two-thirds consensus.',
  '/contribute':'Tell us what you would like to contribute. Submit with your wallet on Base, then follow review, your memorandum and credential from My contribution.',
  '/hq':'Your home in Canopy.',
  '/69420':'Bittrees Revenue and Token Flow',
  '/proposals':'Bittrees Improvement Proposals (BIPs), voted by BGOV common-stock holders.',
  '/forum':'Starting a discussion requires 69 BGOV; any connected wallet can reply.',
  '/mint':'carries the governance (voting) rights used across this site.',
 };
 for(const [path,passage] of Object.entries(expected)) {
  const html=readFileSync(path==='/'?'dist/index.html':`dist/seo/${path.slice(1)}.html`,'utf8');
  const text=html.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ');
  assert(text.includes(passage),`${path} lost its public content`);
  for(const publicPath of Object.keys(publicPages)) assert(html.includes(`href="${publicPath}"`),`${path} cannot discover ${publicPath}`);
  const dao=html.match(/<nav aria-label="DAO"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert(dao,`${path} needs named DAO navigation`);
  assert.deepEqual([...dao.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),[
   'https://gov.bittrees.org','https://research.bittrees.org/about','https://capital.bittrees.org',
  ]);
  assert(html.includes('href="https://bittrees.org"'));
  assert(html.includes('href="https://index.bittrees.org"'));
  const publicHtml=path==='/hq'?html.replace(/<input\b[^>]*type="search"[^>]*>/g,''):html;
  assert(!/<(?:form|input|textarea)\b/.test(publicHtml),`${path} must not prerender wallet or contributor forms`);
 }
 for(const path of ['/admin/contributors','/contributors/apply','/proposals/example','/forum/example']) assert.match(routeSeo(path).robots,/noindex/);
 const notFound=readFileSync('dist/404.html','utf8');assert(notFound.includes('noindex'));assert(notFound.includes('Page not found'));
});
test('favicon, manifest and image assets identify Governance',()=>{
 const manifest=JSON.parse(readFileSync('public/site.webmanifest'));assert.equal(manifest.name,'Bittrees Governance');
 for(const icon of manifest.icons)assert(existsSync('public'+icon.src));
 const png=readFileSync('public/social/governance.png');assert.equal(png.readUInt32BE(16),1200);assert.equal(png.readUInt32BE(20),630);
});

test('HQ points to Bittrees World without obsolete parcel claims',()=>{
 const html=readFileSync('dist/seo/hq.html','utf8');
 assert(html.includes('href="https://bittrees.world"'));
 assert(html.includes('AI agents as citizens.'));
 assert(html.includes('https://bittrees.world/go/hq'));

 assert(!/voxels\.com|429W|on-chain parcel|headquarters in Voxels/i.test(html));
});

test('HQ publishes the daylight image, atlas controls and AI-citizen vision',()=>{
 const html=readFileSync('dist/seo/hq.html','utf8');
 assert(html.includes('href="https://bittrees.world/go/hq"'));
 assert(html.includes('href="https://raging.eth.limo/metaverse/"'));
 for(const name of ['canopy-daytime.jpg']) {const image=readFileSync(`public/hq/${name}`); assert.equal(image.readUInt16BE(0),0xffd8);assert(html.includes(`/hq/${name}`));}
 for(const text of ['Find a destination','Zoom in','Zoom out','City','Region','Trams','AI agents as citizens.'])assert(html.includes(text));
 for(const text of ['no real monetary value','not a promise of autonomous governance','A world visit does not grant','Nothing here is financial advice'])assert(!html.includes(text));
 const data=JSON.parse(readFileSync('src/pages/canopy-map-data.json','utf8'));
 for(const layer of ['city','region','trams']){assert(data[layer].length>0);for(const place of data[layer])assert(/^\/(go|p|at|line)\//.test(place.url));assert(readFileSync(`public/hq/${layer}.svg`,'utf8').startsWith('<svg'));}
});
