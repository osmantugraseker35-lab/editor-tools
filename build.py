from pathlib import Path
from shutil import copytree,copyfile,ignore_patterns
import subprocess
import sys

base=Path(sys.argv[1] if len(sys.argv)>1 else '..').resolve()
revs = dict(gerisar='2751fe1b00853abcfb2fb6ec45cb29528464a23a',
            defter='f563bc17c1c731fc8e3004893b57e2d7afdca85a',
            kilit='4d5b8ea8aa2bdb5efcdae7912271ddfd0fc8e9f5',
            sapma='cfed93735dbc618e7be3b93cbfedb61ac1090b28')
repos = dict(gerisar='python-rewind', defter='pure-python-sql', kilit='pg-lock-check', sapma='api-diff')
for tool,rev in revs.items():
    src=base/tool
    if not src.exists():
        subprocess.run(['git','clone','https://github.com/osmantugraseker35-lab/'+repos[tool]+'.git',str(src)],check=True)
        subprocess.run(['git','checkout',rev],cwd=src,check=True)
    if subprocess.check_output(['git','rev-parse','HEAD'],cwd=src,text=True).strip()!=rev:
        sys.exit('Farklı sürüm: '+tool)
    dest=Path('tools')/tool
    dest.mkdir(exist_ok=True,parents=True)
    if tool in ('defter','gerisar'):
        copytree(src/'src'/tool,dest,dirs_exist_ok=True,ignore=ignore_patterns('__pycache__','*.pyc'))
    elif tool=='kilit':
        subprocess.run(['npm.cmd' if sys.platform=='win32' else 'npm','ci'],cwd=src,check=True)
        copyfile(src/'dist/cli.js',dest/'cli.mjs')
    else:
        copyfile(src/'cli.mjs',dest/'cli.mjs')
        (dest/'docs').mkdir(exist_ok=True)
        copyfile(src/'docs/compare.mjs',dest/'docs/compare.mjs')
    if (src/'LICENSE').exists():
        copyfile(src/'LICENSE',dest/'LICENSE')
