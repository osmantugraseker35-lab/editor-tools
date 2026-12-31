import {spawnSync} from 'node:child_process';
import {existsSync, mkdtempSync, readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {resolve, join, dirname, extname} from 'node:path';

const root = dirname(fileURLToPath(import.meta.url));
const [tool, input, previous] = process.argv.slice(2);
const types = new Map([['gerisar','.py'],['kilit','.sql'],['defter','.sql'],['sapma','.json']]);
function fail(message) { console.error(message); process.exit(2); }
if (!input || extname(input).toLowerCase() !== types.get(tool) || !existsSync(input)) fail('Uygun dosyayı açıp kaydedin.');
const file = resolve(input);
function run(program, args, data) {
  const child = spawnSync(program,args,{cwd:dirname(file),stdio:data === undefined?'inherit':['pipe','inherit','inherit'],input:data});
  if (child.error) fail(child.error.message);
  process.exitCode = child.status ?? 2;
}
if (tool === 'kilit') {
  run(process.execPath,[join(root,'tools/kilit/cli.mjs'),file,'--bicim','metin']);
} else if (tool === 'sapma') {
  let old = previous;
  if (!old && process.platform === 'win32') {
    const dialog = spawnSync('powershell.exe',['-NoProfile','-STA','-Command',
      "[Console]::OutputEncoding=[Text.UTF8Encoding]::new($false); Add-Type -AssemblyName System.Windows.Forms; $f=New-Object Windows.Forms.OpenFileDialog; $f.Title='Eski JSON'; $f.Filter='JSON|*.json'; if ($f.ShowDialog() -eq 'OK') { $f.FileName }"],{encoding:'utf8'});
    if (dialog.status !== 0) fail('Dosya seçici açılamadı.');
    old = dialog.stdout.trim();
    if (!old) process.exit(0);
  }
  if (!old) fail('Önceki JSON dosyasını da belirtin.');
  run(process.execPath,[join(root,'tools/sapma/cli.mjs'),resolve(old),file]);
} else {
  const launcher = process.platform === 'win32' && !process.env.OTS_PYTHON;
  const python = process.env.OTS_PYTHON || (launcher?'py':'python3');
  const args = [...(launcher?['-3']:[]),'-I','-B','-X','utf8',join(root,'start.py'),tool];
  if (tool === 'gerisar') {
    const report = join(mkdtempSync(join(tmpdir(),'gerisar-')),'kayit.html');
    if (process.env.OTS_NO_OPEN !== '1') args.push('--ac');
    run(python,[...args,'--cikti',report,file]);
  } else {
    run(python,args,readFileSync(file,'utf8').replace(/^\uFEFF/,''));
  }
}
