import {spawnSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const r=spawnSync(process.execPath,['tests/api.mjs','--buggy'],{stdio:'inherit'});
assert.equal(r.status,1,'Buggy suite must report failures');
const report=JSON.parse(readFileSync('evidence/api-buggy.json','utf8'));
assert.equal(report.total,27);
assert.deepEqual(report.results.filter(r=>r.status==='FAIL').map(r=>r.id),['API-08','API-10','API-11']);
console.log('Confirmed exactly the three expected regression failures.');
