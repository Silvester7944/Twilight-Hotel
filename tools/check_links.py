"""Optional QA helper for developers.

This script scans local HTML links, fragment targets, and duplicate IDs.
It is not needed to run the Twilight Hotel website in a browser.
Run from the project root with: python tools/check_links.py
"""

#!/usr/bin/env python3
"""Basic local HTML link and duplicate-ID checker for the Twilight Hotel project."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse, unquote
import sys
ROOT = Path(__file__).resolve().parent.parent
class Parser(HTMLParser):
    def __init__(self): super().__init__(); self.links=[]; self.ids=[]; self.duplicate_alt=[]
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if 'id' in a: self.ids.append(a['id'])
        if tag in ('a','link','script','img','source'):
            key='href' if tag in ('a','link') else 'src'
            if a.get(key): self.links.append((tag,a[key]))
        if tag=='img' and len([k for k,v in attrs if k=='alt'])>1: self.duplicate_alt.append(a.get('src','(unknown image)'))
errors=[]; pages=list(ROOT.rglob('*.html'))
for page in pages:
    p=Parser()
    try: p.feed(page.read_text(encoding='utf-8'))
    except Exception as e: errors.append(f'{page.relative_to(ROOT)}: HTML parse error: {e}'); continue
    ids=set(p.ids)
    for dup in sorted({x for x in p.ids if p.ids.count(x)>1}): errors.append(f'{page.relative_to(ROOT)}: duplicate id #{dup}')
    for src in p.duplicate_alt: errors.append(f'{page.relative_to(ROOT)}: duplicate alt attribute on {src}')
    for tag, raw in p.links:
        raw=raw.strip()
        if not raw or raw.startswith(('http://','https://','mailto:','tel:','javascript:','data:')): continue
        u=urlparse(raw); target=page.parent / unquote(u.path) if u.path else page
        if not target.exists(): errors.append(f'{page.relative_to(ROOT)}: missing {tag} target {raw}')
        elif u.fragment and target.suffix.lower()=='.html':
            tp=Parser()
            try: tp.feed(target.read_text(encoding='utf-8'))
            except: continue
            if unquote(u.fragment) not in set(tp.ids): errors.append(f'{page.relative_to(ROOT)}: missing fragment {raw}')
print(f'Checked {len(pages)} HTML pages.')
if errors:
    print(f'Found {len(errors)} issue(s):')
    print('\n'.join('- '+e for e in errors))
    sys.exit(1)
print('No missing local file links, missing HTML fragments, duplicate IDs, or duplicate image alt attributes found.')
