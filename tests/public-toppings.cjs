// Public builds ship only one bilingual pair of entry templates, never premium articles.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
const read = path => fs.readFileSync(path,'utf8');
const tracked = execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').filter(Boolean);
const entries = tracked.filter(path => /-(bet|check|payback|peers|valuation)\.html$/.test(path));
for (const path of tracked) {
  assert(!/(^|\/)(private-content|brew-previews\.js|nvda-detail\.js|bets-data\.js)(\/|$)/.test(path),path);
}
for (const lang of ['', 'en/']) {
  const template = read(lang+'aapl-bet.html');
  assert(template.includes('data-pass-entry') && template.includes('showToppingRequired();'));
  assert.match(template, /<main>\s*<button [^>]+>[^<]+<\/button>\s*<a [^>]+>[^<]+<\/a>\s*<\/main>/);
  assert(template.length < 1200);
  for (const path of entries.filter(p=>p.startsWith('en/')===!!lang)) {
    assert(read(path)===template, 'Unexpected body in '+path);
  }
}
for(const file of ['toppings.js','brew-page.js','nvda-b.html','valuation.js']){
  const source=read(file);
  const disclosures=source.match(/<details\b[^>]*>/gi) || [];
  assert.deepEqual(disclosures,file==='valuation.js'?['<details class="sales-method">','<details class="rating-method">']:[],file);
  assert.doesNotMatch(source,/brewPreviews|nvdaMargins|nvdaHistory|nvdaRivals|sugarshare-devbar-pass/);
}
console.log(entries.length+' public entry pages checked');
