import { test } from 'node:test';
import { spawnSync } from 'node:child_process';
import { writeFileSync, mkdtempSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';

test('four tools and paths containing spaces', t => {
  const dir = mkdtempSync(join(tmpdir(),'örnek proje '));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  function file(name,text) {
    const path = join(dir,name);
    writeFileSync(path,text);
    return path;
  }
  function run(...args) {
    const r = spawnSync(process.execPath,['run.mjs',...args],{encoding:'utf8',env:{...process.env,OTS_NO_OPEN:'1',TEMP:dir,TMPDIR:dir}});
    assert.equal(r.status,0,r.stderr);
    return r;
  }
  const sql = file('t.sql','create table t (id int); insert into t values(42); select * from t;');
  assert.match(run('defter',sql).stdout,/42/);
  assert.match(run('kilit',sql).stdout,/1 dosya/);
  assert.match(run('sapma',file('b.json','{"ad":1}'),file('a.json','{}')).stdout,/Eklendi/);
  const recorded=run('gerisar',file('a.py','print(42)'));
  assert.match(recorded.stdout,/42/);
  assert.ok(existsSync(recorded.stderr.trim().split('adım, ')[1]));
});
