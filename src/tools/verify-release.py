from pathlib import Path
import subprocess,sys
root=Path(__file__).resolve().parents[2]
before=(root/'Start-Game.html').read_bytes()
subprocess.run([sys.executable,str(root/'src/tools/package_complete.py')],check=True)
assert before==(root/'dist/4-LATEST-Start-Game.html').read_bytes(), 'Published HTML differed from the source rebuild; review and publish regenerated files together'
assert before==(root/'Start-Game.html').read_bytes()
print('PASS: published Start-Game.html matches source rebuild byte for byte')
