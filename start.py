import runpy
import sys
from pathlib import Path

if sys.version_info < (3, 12):
    sys.exit("Python 3.12+ gerekli.")
sys.path.insert(0, str(Path(__file__).resolve().parent / "tools"))
module = sys.argv.pop(1)
if module not in {"gerisar", "defter"}:
    sys.exit(2)
runpy.run_module(module, run_name="__main__")
