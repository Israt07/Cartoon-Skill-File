import re, json

def parse_srt(path, offset=0.0, part=1):
    with open(path, 'r', encoding='utf-8-sig') as f:
        text = f.read().strip()
    blocks = re.split(r'\r?\n\r?\n', text)
    cues = []
    for b in blocks:
        lines = [l.strip() for l in b.splitlines() if l.strip()]
        if len(lines) < 3:
            continue
        idx = int(lines[0])
        m = re.match(r'(\d{2}):(\d{2}):(\d{2}),(\d{3})\s*-->\s*(\d{2}):(\d{2}):(\d{2}),(\d{3})', lines[1])
        if not m:
            continue
        h1, m1, s1, ms1, h2, m2, s2, ms2 = map(int, m.groups())
        t1 = h1 * 3600 + m1 * 60 + s1 + ms1 / 1000.0 + offset
        t2 = h2 * 3600 + m2 * 60 + s2 + ms2 / 1000.0 + offset
        content = ' '.join(lines[2:])
        cues.append({
            'part': part,
            'orig_idx': idx,
            'start': round(t1, 3),
            'end': round(t2, 3),
            'text': content
        })
    return cues

c1 = parse_srt('part-1.srt', 0.0, 1)
c2 = parse_srt('part-2.srt', 368.274, 2)
all_cues = c1 + c2
for i, c in enumerate(all_cues, 1):
    c['id'] = i

with open('build/cues.json', 'w', encoding='utf-8') as f:
    json.dump(all_cues, f, ensure_ascii=False, indent=2)

print(f"Total cues: {len(all_cues)}, last cue ends at {all_cues[-1]['end']}s")
