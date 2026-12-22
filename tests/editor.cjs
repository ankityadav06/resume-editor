// Run from the project root with playwright-core and Chrome installed.
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright-core');

async function test() {
  const browser = await chromium.launch({channel: 'chrome'});
  try {
    const page = await browser.newPage({viewport:{width:1366,height:820}});
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(pathToFileURL('index.html').href);
    const button = name => page.getByRole('button',{name,exact:true});
    const label = name => page.getByLabel(name,{exact:true});
    const preview = page.locator('#sheets');
    assert.equal(await page.locator('#print').isDisabled(),true);
    await label('Full name').fill('Test Candidate');
    await label('Email').fill('candidate@example.com');
    await page.reload();
    assert.match(await preview.innerText(),/Test Candidate/);
    await button('Projects').click();
    await label('Project name').fill('Sales analysis');
    await label('GitHub URL').last().fill('github.com/example/demo');
    const description = page.locator('textarea:visible');
    await description.fill('Analysed **SQL** data');
    assert.equal(await preview.getByRole('link',{name:'GitHub'}).getAttribute('href'),'https://github.com/example/demo');
    assert.equal(await preview.locator('b').innerText(),'SQL');
    await button('Hide Projects').click();
    assert.doesNotMatch(await preview.innerText(),/Sales analysis/);
    await page.locator('#undo').click();
    assert.match(await preview.innerText(),/Sales analysis/);
    await page.locator('#redo').click();
    await button('Show Projects').click();
    await button('Move Projects up').click();
    await description.fill(Array.from({length:65},(_,i)=>'Result '+(i+1)).join('\n'));
    assert.equal(await preview.locator('article').count(),2);
    assert.match(await preview.innerText(),/Result 65/);
    await description.fill('Automated weekly reporting. '.repeat(600)+'Final sentence.');
    assert.ok(await preview.locator('article').count()>2);
    assert.match(await preview.innerText(),/Final sentence/);
    await description.fill('Built reporting with SQL.');
    await button('Design').click();
    await button('Modern').click();
    await label('Body size (pt)').selectOption('11');
    await button('Review').click();
    await label('Job description').fill('SQL Python');
    assert.match(await page.locator('#panel').innerText(),/Found \(1\)/);
    const pdf = await page.pdf({preferCSSPageSize:true});
    assert.equal((pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)||[]).length,1);
    await page.setViewportSize({width:390,height:844});
    await button('Preview').click();
    assert.equal(await preview.isVisible(),true);
    assert.ok(await page.evaluate(()=>document.body.scrollWidth<=innerWidth));
    assert.deepEqual(errors,[]);
    console.log('Passed Chrome editing, autosave, reordering, visibility, pagination, PDF, review and mobile checks.');
  } finally {
    await browser.close();
  }
}
test().catch(error=>{ console.error(error);process.exitCode=1; });
