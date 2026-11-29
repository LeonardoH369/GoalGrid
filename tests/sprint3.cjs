const {chromium}=require('playwright');
const {PDFDocument}=require('pdf-lib');
const assert=require('node:assert/strict');
const fs=require('node:fs');
(async()=>{
 const base=process.env.BASE_URL||'http://127.0.0.1:4176',out=process.env.EVIDENCE_DIR||'.local/phase5/evidence';
 fs.mkdirSync(out,{recursive:true});
 const browser=await chromium.launch({headless:true,channel:process.env.PLAYWRIGHT_CHANNEL||'chrome'});
 const context=await browser.newContext({viewport:{width:1440,height:1100}});
 await context.addInitScript(()=>{window.printCalls=0;window.print=()=>{window.printCalls++;window.dispatchEvent(new Event('beforeprint'));};});
 const page=await context.newPage(),results=[],errors=[];page.on('pageerror',e=>errors.push(e.message));
 const test=async(name,action)=>{await action();results.push({name,result:'PASS'});console.log('PASS',name);};
 await page.goto(base);
 await test('#15 imprimir cambios actuales sin guardarlos',async()=>{
  await page.getByRole('textbox',{name:'Meta 1',exact:true}).fill('Mi meta sin guardar <script>literal</script>');
  await page.locator('#print').click();assert.equal(await page.evaluate(()=>window.printCalls),1);
  assert.equal(await page.locator('.print-goal').count(),25);assert.match(await page.locator('.print-goal').first().innerText(),/sin guardar/);
  assert.equal(await page.locator('#print-view script').count(),0);
  assert.match(await page.locator('#status').innerText(),/Cambios sin guardar/);
 });
 await test('#15 acceso por teclado y restauración de la edición',async()=>{
  await page.locator('#print').focus();await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>window.printCalls),2);
  await page.getByRole('textbox',{name:'Meta 1',exact:true}).fill('Leer 12 libros');
  await page.getByRole('button',{name:'Completar meta 1',exact:true}).click();await page.locator('#save').click();
  await page.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
  assert.match(await page.locator('.print-goal').first().innerText(),/Completada/);
  await page.reload();assert.equal(await page.getByRole('textbox',{name:'Meta 1',exact:true}).inputValue(),'Leer 12 libros');
 });
 await test('imagen dañada informa error y permite reintentar',async()=>{
  await page.locator('.goal').first().locator('summary').click();
  await page.locator('.goal').first().locator('input[type=file]').setInputFiles({name:'rota.jpg',mimeType:'image/jpeg',buffer:Buffer.from('invalid jpeg')});
  await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('No se pudo leer'));
  const fixture=await page.locator('.goal').first().screenshot();
  await page.locator('.goal').first().locator('input[type=file]').setInputFiles({name:'celda.png',mimeType:'image/png',buffer:fixture});
  await page.locator('.goal').first().locator('img').waitFor({state:'visible'});await page.locator('#save').click();
 });
 await test('#16 PDF carta en una página con 25 metas e imágenes',async()=>{
  await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('goalgrid.board.v1'));s.phrase='Frase '+ 'A'.repeat(134);s.goals.forEach((g,i)=>{g.text=(`Meta ${i+1} `+'W'.repeat(180)).slice(0,180);g.done=true;g.image=s.goals[0].image;});localStorage.setItem('goalgrid.board.v1',JSON.stringify(s));});
  await page.reload();const bytes=await page.pdf({path:out+'/carta-25-metas.pdf',preferCSSPageSize:true,printBackground:true});
  const pdf=await PDFDocument.load(bytes);assert.equal(pdf.getPageCount(),1);const size=pdf.getPage(0).getSize();assert.equal(size.width,612);assert.equal(size.height,792);
  await page.emulateMedia({media:'print'});
  const overflow=await page.locator('.print-goal').evaluateAll(cells=>cells.map((e,i)=>({i,vertical:e.scrollHeight>e.clientHeight+1,horizontal:e.scrollWidth>e.clientWidth+1})).filter(e=>e.vertical||e.horizontal));
  assert.deepEqual(overflow,[]);assert.equal(await page.locator('.print-goal img').count(),25);
 });
 await test('#16 impresión no muestra botones ni campos de edición',async()=>{
  assert.equal(await page.locator('#save').isVisible(),false);assert.equal(await page.locator('#print').isVisible(),false);
  assert.equal(await page.locator('#print-view').isVisible(),true);await page.screenshot({path:out+'/vista-impresion.png',fullPage:true});
  await page.emulateMedia({media:'screen'});assert.equal(await page.locator('#print-view').isVisible(),false);
 });
 await test('imprimir conserva texto, color, completado e imagen guardados',async()=>{
  const before=await page.evaluate(()=>localStorage.getItem('goalgrid.board.v1'));await page.locator('#print').click();
  assert.equal(await page.evaluate(()=>localStorage.getItem('goalgrid.board.v1')),before);
  assert.equal(await page.locator('.goal').count(),25);assert.equal(await page.locator('.goal').first().locator('.done-button').getAttribute('aria-pressed'),'true');
 });
 await test('móvil de 320px mantiene controles y no desborda',async()=>{
  await page.setViewportSize({width:320,height:720});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  assert.equal(await page.locator('#print').isVisible(),true);await page.screenshot({path:out+'/mobile-320.png',fullPage:true});
 });
 await test('sin errores de JavaScript durante los flujos de impresión',async()=>assert.deepEqual(errors,[]));
 fs.writeFileSync(out+'/test-results.json',JSON.stringify({base,executedAt:new Date().toISOString(),results},null,2));
 // Presentation captures contain demonstration goals, never tester feedback.
 await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('goalgrid.board.v1'));s.phrase='';const examples=['Leer 12 libros','Terminar mi proyecto','Aprender a nadar','Caminar con regularidad','Aprender un idioma'];s.goals.forEach((g,i)=>{g.text=examples[i]||'';g.done=i===0;g.image='';});localStorage.setItem('goalgrid.board.v1',JSON.stringify(s));});
 await page.setViewportSize({width:1280,height:820});await page.reload();await page.locator('#save').click();
 await page.evaluate(()=>window.scrollTo(0,document.querySelector('.workspace').offsetTop-20));
 await page.screenshot({path:out+'/demo-tablero.png',fullPage:false});
 await page.emulateMedia({media:'print'});
 const demoPdf=await page.pdf({path:out+'/demo-carta.pdf',preferCSSPageSize:true,printBackground:true});
 assert.equal((await PDFDocument.load(demoPdf)).getPageCount(),1);
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
