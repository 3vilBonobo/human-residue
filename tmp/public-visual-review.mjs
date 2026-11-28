import { chromium } from 'playwright'
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises'
import { resolve, join, extname, sep } from 'node:path'

const root=resolve('dist'),out=resolve('tmp/public-visual-review'),origin='http://localhost:5188'
await mkdir(out,{recursive:true})
const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']})
const page=await browser.newPage({viewport:{width:1365,height:900},acceptDownloads:true})
await page.context().grantPermissions(['microphone'],{origin})
const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
await page.route(`${origin}/**`,async route=>{try{const pathname=new URL(route.request().url()).pathname,file=resolve(root,`.${pathname==='/'?'/index.html':pathname}`);if(!file.startsWith(root+sep))return route.fulfill({status:403});if(!(await stat(file)).isFile())return route.fulfill({status:404});await route.fulfill({status:200,contentType:{'.html':'text/html','.js':'text/javascript','.css':'text/css'}[extname(file)]||'application/octet-stream',body:await readFile(file)})}catch{return route.fulfill({status:404})}})
const forms=['Radial lattice','Joined chambers','Bell and filaments','Branching network','Cellular colony','Interlaced loops']
const palettes=['Abyssal','Aurora','Ember','Opalescent','Mineral','Anomalous']
const results=[]
for(let n=0;n<Number(process.env.REVIEW_COUNT||12);n++){
 await page.goto(origin,{waitUntil:'load'});await page.getByRole('button',{name:/Leave a trace/}).click()
 const field=page.locator('.gesture'),box=await field.boundingBox();if(box){const x=box.x+box.width/2,y=box.y+box.height/2;await page.mouse.move(x,y);await page.mouse.down();for(let k=0;k<10;k++)await page.mouse.move(x+Math.cos(k*(n%3+1))*(25+n*4),y+Math.sin(k*(n%4+1))*(15+n*2));await page.mouse.up()}
 if(n===0)await field.screenshot({path:join(out,'gesture.png')})
 await page.getByRole('button',{name:/Continue/}).click()
 if(n===0){await page.getByRole('button',{name:'Enable microphone'}).click();await page.locator('.resonance[data-capture-state="listening"]').waitFor({timeout:10000}).catch(()=>{});await page.waitForTimeout(500);await page.screenshot({path:join(out,'microphone.png')})}
 else await page.getByRole('button',{name:['Soft','Pulsing','Dense'][n%3],exact:true}).click()
 if(await page.locator('.resonance').count())await page.getByRole('button',{name:/Continue/}).click()
 await page.getByRole('textbox').fill(n%3===0?'a memory of the sea':n%3===1?'recurring patterns 101010 101010':'the unknown becomes visible through fragments of motion and sound')
 if(n===0)await page.screenshot({path:join(out,'thought.png')})
 await page.getByRole('button',{name:/Continue/}).click()
 await page.getByRole('button',{name:`Abstract form ${n%6+1}`}).click()
 if(n===0)await page.screenshot({path:join(out,'instinct-form.png')})
 await page.getByRole('button',{name:/Continue/}).click()
 await page.getByRole('button',{name:`Atmosphere ${n%6+1}`}).click()
 if(n===0)await page.screenshot({path:join(out,'instinct-light.png')})
 await page.getByRole('button',{name:/Continue/}).click()
 const tension=page.locator('.tension-field'),tensionBox=await tension.boundingBox();if(tensionBox){await page.mouse.move(tensionBox.x+tensionBox.width/2,tensionBox.y+tensionBox.height/2);await page.mouse.down();await page.waitForTimeout(200+n*80);await page.mouse.up()}
 if(n===0)await page.screenshot({path:join(out,'instinct-tension.png')})
 await page.getByRole('button',{name:/Continue/}).click()
 await page.getByRole('button',{name:`Surface ${n%5+1}`}).click()
 if(n===0)await page.screenshot({path:join(out,'instinct-contact.png')})
 await page.getByRole('button',{name:/Continue to morphogenesis/}).click()
 if(n===0)await page.screenshot({path:join(out,'genesis.png')})
 await page.locator('.species-name').waitFor({timeout:30000});await page.waitForTimeout(350)
 const family=await page.locator('.specimen-copy .classify').innerText(),name=await page.locator('.species-name').innerText(),error=await page.locator('.error').count()
 await page.locator('.viewer').screenshot({path:join(out,`family-${n+1}.png`)})
 if(n===0){await page.getByRole('button',{name:/Preserve this specimen/}).click();const download=page.waitForEvent('download');await page.getByRole('button',{name:/Download archival plate/}).click();const file=await download;await file.saveAs(join(out,'specimen-poster.png'))}
 results.push({n,family,name,error})
}
await page.setViewportSize({width:390,height:844});await page.goto(origin);await page.getByRole('button',{name:/Leave a trace/}).click();await page.getByRole('button',{name:'Skip gesture'}).click();await page.getByRole('button',{name:'Skip sound'}).click();await page.getByRole('button',{name:'Skip thought'}).click();await page.getByRole('button',{name:'Abstract form 5'}).click();await page.screenshot({path:join(out,'mobile-instinct.png'),fullPage:true});await page.getByRole('button',{name:/Continue/}).click();await page.getByRole('button',{name:'Atmosphere 2'}).click();await page.getByRole('button',{name:/Continue/}).click();await page.locator('.tension-field').press('Enter');await page.getByRole('button',{name:/Continue/}).click();await page.getByRole('button',{name:'Surface 4'}).click();await page.getByRole('button',{name:/Continue to morphogenesis/}).click();await page.locator('.species-name').waitFor({timeout:30000});await page.screenshot({path:join(out,'mobile.png'),fullPage:true})
await writeFile(join(out,'results.json'),JSON.stringify({results,errors},null,2));console.log(JSON.stringify({results,errors},null,2));await browser.close()
