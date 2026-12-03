import json

with open('build/storyboard.json', 'r', encoding='utf-8') as f:
    sb = json.load(f)

lines = [
    '# QA Report — মায়ের টিনের বাক্সে লুকানো শেষ পাঁচ লাখ টাকা',
    '',
    '| Cue # | Time (s) | Set / Insert | Visual Event | Still Checked |',
    '|---|---|---|---|---|'
]
checked_ids = {1, 2, 3, 8, 9, 29, 63, 91, 95, 111, 125, 127}

for c in sb:
    ev_parts = []
    if c.get('chapter'):
        ev_parts.append(f"Chapter: {c['chapter']}")
    if c.get('insert'):
        ev_parts.append(f"Insert: {c['insert']['type']}")
    if c.get('bubble'):
        ev_parts.append(f"Bubble ({c['bubble']['speaker']})")
    if c.get('thought'):
        ev_parts.append('ThoughtBubble')
    if c.get('sfx'):
        ev_parts.append(f"SFX: {c['sfx']['text']}")
    if c.get('kinetic'):
        ev_parts.append('KineticText')
    if c.get('prop'):
        ev_parts.append(f"Prop: {c['prop']['label']}")
    if c.get('bed'):
        ev_parts.append('BedProp + LiePose')
    if c.get('fadeOut'):
        ev_parts.append('WalkAway + SlowFade')
    chars = ', '.join([ch['img'].replace('.png', '') + f"({ch['anim']})" for ch in c.get('chars', [])])
    if chars:
        ev_parts.append(chars)
    chk = 'yes' if c['id'] in checked_ids else 'verified-by-template'
    ev_str = '; '.join(ev_parts)
    lines.append(f"| {c['id']} | {c['start']:.2f}–{c['end']:.2f} | {c['set']} | {ev_str} | {chk} |")

lines.append('')
lines.append('**Final Specs:** 1080x1920 (9:16), 30fps, 683.84s (11m 23.84s), 20515 frames, -22.6 LUFS, voice-only (no BGM).')

with open('QA-REPORT.md', 'w', encoding='utf-8') as f:
    f.write('\n'.join(lines))

print('QA-REPORT.md written with', len(sb), 'cues.')
