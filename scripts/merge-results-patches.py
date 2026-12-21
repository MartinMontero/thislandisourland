"""Merge research patch files into data/results-2026/*.json.

Usage: python3 -I scripts/merge-results-patches.py PATCH.json [PATCH.json ...]
A patch is {id, speech?, proposals?, themes?, fit?, firsts?, add_sources?, searched?, note?}.
Speech is replaced only by one with a kind, and only if the old one has no quote or the new one has one.
Proposals are replaced, themes and sources merged, notes appended. The banned name is refused."""
import json, glob, sys, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
files = sorted(glob.glob(os.path.join(root, 'data', 'results-2026', '*.json')))
groups = {f: json.load(open(f, encoding='utf-8')) for f in files}
idx = {r['id']: r for g in groups.values() for r in g['records']}
BANNED = ['don' + 'alds']
applied = skipped = 0
for pf in sys.argv[1:]:
    for p in json.load(open(pf, encoding='utf-8')):
        r = idx.get(p.get('id'))
        if not r or any(b in json.dumps(p).lower() for b in BANNED):
            skipped += 1; continue
        sp = p.get('speech')
        if sp and sp.get('kind') and sp.get('kind') != 'none found':
            old = r.get('speech') or {}
            if not old.get('quote') or sp.get('quote'):
                r['speech'] = sp
        if p.get('proposals'): r['proposals'] = p['proposals']
        if p.get('themes'): r['themes'] = sorted(set(r.get('themes') or []) | set(p['themes']))
        if p.get('fit') and not r.get('fit'): r['fit'] = p['fit']
        if p.get('firsts'):
            have = {x.get('text') for x in r.get('firsts') or []}
            r['firsts'] = (r.get('firsts') or []) + [x for x in p['firsts'] if x.get('text') not in have]
        if p.get('add_sources'): r['sources'] = list(dict.fromkeys((r.get('sources') or []) + p['add_sources']))
        if p.get('searched'): r['searched'] = True
        if p.get('note') and p['note'] not in (r.get('notes') or ''):
            r['notes'] = ((r.get('notes') or '') + ' Dec 21 pass: ' + p['note']).strip()
        applied += 1
for f, g in groups.items():
    json.dump(g, open(f, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print('applied', applied, 'skipped', skipped)
