
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const input = process.argv[2];
assert(input, 'Pass the path to docs/roadmap-status.html.');
const report = path.resolve(input);
const folder = path.dirname(report);
const root = path.dirname(folder);
const html = fs.readFileSync(report, 'utf8');
const dataBlock = html.match(/<script id="project-data" type="application\/json">([\s\S]*?)<\/script>/);
assert(dataBlock, 'Missing project-data.');
const data = JSON.parse(dataBlock[1]);

const roadmap = fs.readFileSync(path.resolve(folder, data.road), 'utf8');
const phaseRecords = Array.from(
  roadmap.matchAll(/^## Phase (\d+)\..*\r?\n\r?\nStatus: (\w+)\./gm),
  match => ['P' + match[1], match[2]],
);
assert(phaseRecords.length > 0, 'No roadmap phases found.');
assert.deepEqual(data.phases.map(phase => [phase.id, phase.status]), phaseRecords);
assert.equal(new Set(data.rows.map(row => row.id)).size, data.rows.length, 'Duplicate row ID.');

const phases = new Set(phaseRecords.map(([id]) => id));
for (const row of data.rows) {
  assert(phases.has(row.phase) || row.phase === 'side', 'Unknown phase for ' + row.id);
  assert(!row.checklist || row.details.length > 0, 'Empty checklist for ' + row.id);
  for (const task of row.details) {
    assert.equal(typeof task.done, 'boolean');
    assert(task.text);
    assert(!task.kind || task.note, 'Missing evidence annotation for ' + row.id);
  }
}

const sources = new Set([data.road, data.demoRoad, data.bugsLink, data.p7, ...data.rows.map(row => row.url)]);
for (const source of sources) {
  const pinned = source.match(/^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\/([a-f0-9]{40})\/([^#]+)/);
  if (pinned) {
    execFileSync('git', ['cat-file', '-e', pinned[1] + ':' + decodeURIComponent(pinned[2])], {
      cwd: root, stdio: 'pipe', timeout: 5000,
    });
    continue;
  }
  assert(!/^[a-z]+:|^\//i.test(source), 'Expected a portable source link: ' + source);
  assert(fs.existsSync(path.resolve(folder, decodeURIComponent(source.split('#')[0]))), 'Missing ' + source);
}
console.log('Report verified: ' + phaseRecords.length + ' phases, ' + data.rows.length +
  ' cards, ' + sources.size + ' source links.');

