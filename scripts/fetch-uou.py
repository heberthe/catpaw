#!/usr/bin/env python3
"""Fetch only the user-selected film/cloud-drive categories as reference data."""
import concurrent.futures
from datetime import date
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / 'analysis/upstream/uou'
DEST.mkdir(parents=True, exist_ok=True)
manifest = json.loads((DEST.parent / 'uou.widgets.rex').read_text())
selected = [w for w in manifest['widgets'] if re.match(r'^(影视|网盘)\s*[-－—]', w['title'])]

def fetch(widget):
    name = widget['url'].rsplit('/', 1)[1]
    path = DEST / name
    proc = subprocess.run(['curl', '--fail', '--location', '--silent', '--show-error',
                           '--max-time', '60', widget['url'], '-o', str(path)], capture_output=True, text=True)
    info = dict(widget, file=str(path.relative_to(ROOT)))
    if proc.returncode:
        info['error'] = proc.stderr.strip()
    else:
        data = path.read_bytes()
        info.update(bytes=len(data), sha256=hashlib.sha256(data).hexdigest(),
                    format='REXENC' if data.startswith(b'REXENC') else 'javascript')
    return info

with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    results = list(pool.map(fetch, selected))
report = dict(checkedAt=date.today().isoformat(), collectionUrl='https://fwd.uou.qzz.io/widgets.rex',
              totalWidgets=len(manifest['widgets']), selectedWidgets=len(selected), modules=results)
(ROOT / 'analysis/uou-inventory.json').write_text(json.dumps(report, ensure_ascii=False, indent=2)+'\n')
for info in results:
    print(info['title'], info.get('format', 'ERROR'), info.get('bytes', info.get('error')))
sys.exit(1 if any('error' in x for x in results) else 0)
