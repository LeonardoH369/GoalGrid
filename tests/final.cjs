const {chromium}=require('playwright');
const {PDFDocument}=require('pdf-lib');
const fs=require('node:fs');
const assert=require('node:assert/strict');
(async()=>{
 const base=process.env.BASE_URL||'http://127.0.0.1:4176',out=process.env.EVIDENCE_DIR||'.local/final/evidence';fs.mkdirSync(out,{recursive:true});
 const browser=await chromium.launch({headless:true,channel:process.env.PLAYWRIGHT_CHANNEL||'chrome'});
 const context=await browser.newContext({viewport:{width:1280,height:900}});
 await context.addInitScript(()=>{const original=window.createImageBitmap;window.delayImage=false;window.createImageBitmap=async(...args)=>{if(window.delayImage)await new Promise(resolve=>window.resumeImage=resolve);return original(...args);};});
 const page=await context.newPage(),results=[];
 const test=async(name,action)=>{await action();results.push({name,result:'PASS'});console.log('PASS',name);};
 await page.goto(base);const card=page.locator('.goal').first();
 await page.getByRole('textbox',{name:'Meta 1',exact:true}).fill('Meta de demostración');
 const fixture=await card.screenshot();
 await test('el botón visible abre el selector y añade imagen a una meta pendiente',async()=>{
  assert.equal(await card.getByRole('button',{name:'Imagen de meta 1',exact:true}).isEnabled(),true);
  const selected=page.waitForEvent('filechooser');await card.getByRole('button',{name:'Imagen de meta 1',exact:true}).click();
  await (await selected).setFiles({name:'prueba.png',mimeType:'image/png',buffer:fixture});
  await card.locator('img').waitFor({state:'visible'});assert.equal(await card.locator('.done-button').getAttribute('aria-pressed'),'false');
 });
 await test('la imagen de una meta pendiente se guarda y recupera',async()=>{
  const src=await card.locator('img').getAttribute('src');await page.locator('#save').click();await page.reload();
  assert.equal(await card.locator('img').getAttribute('src'),src);assert.equal(await card.locator('img').isVisible(),true);
 });
 await test('completar y deshacer no ocultan ni borran la imagen',async()=>{
  await card.locator('.done-button').click();await card.locator('.done-button').click();assert.equal(await card.locator('img').isVisible(),true);
  await page.locator('#save').click();
 });
 await test('el PDF conserva la imagen pendiente y usa una sola hoja carta',async()=>{
  const bytes=await page.pdf({path:out+'/tablero-con-imagen.pdf',preferCSSPageSize:true,printBackground:true});
  assert.equal((await PDFDocument.load(bytes)).getPageCount(),1);assert.equal(await page.locator('.print-goal').first().locator('img').count(),1);
  assert.equal(await card.locator('.done-button').getAttribute('aria-pressed'),'false');
 });
 await test('restablecer mientras se procesa una imagen no resucita la foto',async()=>{
  await page.evaluate(()=>window.delayImage=true);
  await card.locator('input[type=file]').setInputFiles({name:'lenta.png',mimeType:'image/png',buffer:fixture});
  await page.waitForFunction(()=>typeof window.resumeImage==='function');
  await card.locator('summary').click();await page.getByRole('button',{name:'Restablecer meta 1',exact:true}).click();await page.locator('#confirm-reset').click();
  await page.waitForFunction(()=>document.querySelector('.goal textarea').value==='');
  await page.evaluate(()=>window.resumeImage());await page.waitForFunction(()=>!document.querySelector('.image-action').disabled);
  assert.equal(await card.locator('img').isVisible(),false);
 });
 fs.writeFileSync(out+'/test-results.json',JSON.stringify({base,executedAt:new Date().toISOString(),results},null,2));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
