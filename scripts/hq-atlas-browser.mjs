import assert from 'node:assert/strict';
export async function verifyHqAtlas(page, baseUrl) {
 for(const width of [1280,390,320]) {
  await page.setViewportSize({width,height:900});await page.goto(`${baseUrl}/hq`);
  const decline=page.getByRole('button',{name:'Decline',exact:true});if(await decline.isVisible())await decline.click();
  await page.getByRole('link',{name:'Explore the map'}).click();await page.waitForTimeout(100);
  const title=await page.getByRole('heading',{name:'Explore Canopy.'}).boundingBox(),header=await page.locator('header').first().boundingBox();assert(title.y>=header.y+header.height,'map heading clears sticky navigation');
  await page.locator('.hq-hero img').evaluate(img=>img.decode());
  assert.equal(await page.locator('.hq-hero img').evaluate(img=>img.naturalWidth),1440);
  const chart=page.locator('.hq-atlas-chart > svg');
  await page.locator('[data-place="theatre"]').click();
  assert.equal(await page.locator('.hq-atlas-detail a').getAttribute('href'),'https://bittrees.world/go/theatre');
  const box=await chart.boundingBox(),before=await chart.getAttribute('viewBox');
  await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.mouse.down();await page.mouse.move(box.x+box.width/2+40,box.y+box.height/2+25,{steps:5});await page.mouse.up();
  assert.notEqual(await chart.getAttribute('viewBox'),before,'drag pans the map');
  assert.equal(await page.locator('.hq-atlas-detail a').getAttribute('href'),'https://bittrees.world/go/theatre','drag does not select another destination');
  await chart.focus();const pan=await chart.getAttribute('viewBox');await page.keyboard.press('ArrowRight');assert.notEqual(await chart.getAttribute('viewBox'),pan);await page.keyboard.press('Home');
  const reset=await chart.getAttribute('viewBox');await page.getByRole('button',{name:'Zoom in',exact:true}).click();assert.notEqual(await chart.getAttribute('viewBox'),reset);await page.getByRole('button',{name:'Reset',exact:true}).click();assert.equal(await chart.getAttribute('viewBox'),reset);
  await page.getByLabel('Find a destination').fill('gardens');await page.getByRole('button',{name:'Hanging Gardens',exact:true}).click();assert.equal(await page.locator('.hq-atlas-detail a').getAttribute('href'),'https://bittrees.world/go/gardens');
  await page.getByLabel('Find a destination').fill('unfindable');assert(await page.getByText('No places match.').isVisible());await page.getByLabel('Find a destination').fill('');
  await page.getByLabel('City places',{exact:true}).selectOption('A');assert.equal(await page.locator('.hq-atlas-results button').count(),21);
  for(const ring of ['A','B','C']) {
   await page.getByLabel('City places',{exact:true}).selectOption(ring);
   const ids=await page.locator('[data-place]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('data-place')));
   for(const id of ids) {
    await page.getByRole('button',{name:'Reset',exact:true}).click();
    await page.waitForFunction(()=>document.querySelector('.hq-atlas-chart > svg')?.getAttribute('viewBox')==='-220 -220 440 440');
    await chart.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
    const marker=page.locator(`[data-place="${id}"] circle`).first();
    const point=await marker.evaluate(c=>{const p=new DOMPoint(c.cx.baseVal.value,c.cy.baseVal.value).matrixTransform(c.getScreenCTM());return {x:p.x,y:p.y};});
    await page.mouse.click(point.x,point.y);
    await page.waitForFunction(url=>document.querySelector('.hq-atlas-detail a')?.getAttribute('href')===url,`https://bittrees.world/p/${id}`);
    assert.equal(await page.locator('.hq-atlas-detail a').getAttribute('href'),`https://bittrees.world/p/${id}`,'clicking a parcel center selects that parcel');
   }
  }
  await page.getByRole('button',{name:'Region',exact:true}).click();await page.getByLabel('Find a destination').fill('observatory');await page.getByRole('button',{name:'Sky Observatory',exact:true}).click();assert.equal(await page.locator('.hq-atlas-detail a').getAttribute('href'),'https://bittrees.world/go/observatory');
  await page.getByRole('button',{name:'Trams',exact:true}).click();assert.equal(await page.locator('.hq-atlas-results button').count(),7);await page.getByRole('button',{name:/Lake/}).click();assert.match(await page.locator('.hq-atlas-detail a').getAttribute('href'),/^https:\/\/bittrees\.world\/at\//);
  await page.getByRole('button',{name:'City',exact:true}).click();assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 }
 console.log('HQ atlas passed: daylight image, marker selection, pan, keyboard, zoom/reset, search, parcel rings, region/tram destinations and 3 responsive widths.');
}
