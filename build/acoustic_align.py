import json
import re
import numpy as np
import subprocess

PART1_FILE = "ElevenLabs_2026-12-02T19_56_41_Subhajit - Grounded Bengali Storyteller_pvc_s50_sim75_v4.mp3"
PART1_SRT = PART1_FILE + ".srt"
PART2_FILE = "ElevenLabs_2026-12-02T19_59_23_Subhajit - Grounded Bengali Storyteller_pvc_s50_sim75_v4.mp3"
PART2_SRT = PART2_FILE + ".srt"
PART1_DURATION = 292.754250

def load_cues(path, offset=0.0, part=1):
    with open(path, 'r', encoding='utf-8-sig') as f:
        text = f.read().strip()
    blocks = re.split(r'\r?\n\r?\n', text)
    cues = []
    for b in blocks:
        lines = [l.strip() for l in b.splitlines() if l.strip()]
        if len(lines) < 3:
            continue
        m = re.match(r'(\d{2}):(\d{2}):(\d{2}),(\d{3})\s*-->\s*(\d{2}):(\d{2}):(\d{2}),(\d{3})', lines[1])
        if not m:
            continue
        h1, m1, s1, ms1, h2, m2, s2, ms2 = map(int, m.groups())
        t1 = h1 * 3600 + m1 * 60 + s1 + ms1 / 1000.0 + offset
        t2 = h2 * 3600 + m2 * 60 + s2 + ms2 / 1000.0 + offset
        content = ' '.join(lines[2:])
        cues.append({'part': part, 'start': round(t1, 3), 'end': round(t2, 3), 'text': content})
    return cues

def syllable_weight(word):
    w = re.sub(r'[।,!?\.\-\—\–\'\"“”‘’:\u09CD\u09BE-\u09CC\u09D7\u0981-\u0983]', '', word)
    return max(1, len(w))

def split_clauses(text):
    tokens = text.split()
    clauses = []
    cur = []
    for tok in tokens:
        cur.append(tok)
        if re.search(r'[।,?!:]$', tok) or re.search(r'[।,?!:]["”]$', tok):
            clauses.append(cur)
            cur = []
    if cur:
        clauses.append(cur)
    return clauses

def get_rms(wav_path):
    cmd = ['ffmpeg', '-v', 'error', '-i', wav_path, '-f', 's16le', '-acodec', 'pcm_s16le', '-ac', '1', '-ar', '16000', '-']
    raw = subprocess.check_output(cmd)
    x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768.0
    hop = 160
    win = 320
    n_frames = (len(x) - win) // hop
    frames = np.lib.stride_tricks.as_strided(
        x, shape=(n_frames, win), strides=(x.strides[0] * hop, x.strides[0])
    )
    return np.sqrt(np.mean(frames ** 2, axis=1))

def find_speech_islands(rms, t_start, t_end, thr=0.015, min_sil_frames=14, min_sp_frames=6):
    i0 = max(0, int(t_start * 100))
    i1 = min(len(rms), int(t_end * 100))
    seg = rms[i0:i1]
    active = seg > thr
    islands = []
    in_sp = False
    sp_start = 0
    sil_run = 0
    for i, a in enumerate(active):
        if a:
            if not in_sp:
                in_sp = True
                sp_start = i
            sil_run = 0
        else:
            if in_sp:
                sil_run += 1
                if sil_run >= min_sil_frames:
                    sp_end = i - sil_run + 1
                    if sp_end - sp_start >= min_sp_frames:
                        islands.append(((i0 + sp_start) * 0.01, (i0 + sp_end) * 0.01))
                    in_sp = False
                    sil_run = 0
    if in_sp:
        sp_end = len(active)
        if sp_end - sp_start >= min_sp_frames:
            islands.append(((i0 + sp_start) * 0.01, (i0 + sp_end) * 0.01))
    return islands

def align_cue(cue_id, cue, rms):
    clauses = split_clauses(cue['text'])
    islands = find_speech_islands(rms, cue['start'] - 0.08, cue['end'] + 0.08)
    if not islands:
        islands = [(cue['start'], cue['end'])]
    isl_durs = [e - s for s, e in islands]
    total_sp = max(0.05, sum(isl_durs))

    def speech_time_at(frac):
        target = frac * total_sp
        acc = 0.0
        for (s, e), d in zip(islands, isl_durs):
            if acc + d >= target - 1e-6:
                return s + (target - acc)
            acc += d
        return islands[-1][1]

    words_out = []
    if len(clauses) == len(islands):
        for cl, (is_s, is_e) in zip(clauses, islands):
            w_weights = [syllable_weight(w) for w in cl]
            tw = max(1, sum(w_weights))
            cur_t = is_s
            dur = max(0.05, is_e - is_s)
            for tok, ww in zip(cl, w_weights):
                wd = dur * (ww / tw)
                words_out.append({
                    'cue_id': cue_id,
                    'word': tok,
                    'start': round(cur_t, 3),
                    'end': round(cur_t + wd, 3),
                    'source': 'acoustic_island'
                })
                cur_t += wd
    else:
        all_tokens = [tok for cl in clauses for tok in cl]
        w_weights = [syllable_weight(w) for w in all_tokens]
        tw = max(1, sum(w_weights))
        acc_w = 0
        for tok, ww in zip(all_tokens, w_weights):
            f0 = acc_w / tw
            f1 = (acc_w + ww) / tw
            t0 = speech_time_at(f0)
            t1 = speech_time_at(f1)
            if t1 <= t0:
                t1 = t0 + 0.08
            words_out.append({
                'cue_id': cue_id,
                'word': tok,
                'start': round(t0, 3),
                'end': round(t1, 3),
                'source': 'acoustic_prop'
            })
            acc_w += ww
    return words_out

def main():
    rms = get_rms("build/voice-full.wav")
    c1 = load_cues(PART1_SRT, 0.0, 1)
    c2 = load_cues(PART2_SRT, PART1_DURATION, 2)
    all_cues = c1 + c2
    for i, c in enumerate(all_cues, 1):
        c['id'] = i
    with open("build/cues-v3.json", "w", encoding="utf-8") as f:
        json.dump(all_cues, f, ensure_ascii=False, indent=2)

    words = []
    wid = 1
    for c in all_cues:
        cw = align_cue(c['id'], c, rms)
        for w in cw:
            w['id'] = wid
            wid += 1
            words.append(w)

    with open("words.json", "w", encoding="utf-8") as f:
        json.dump(words, f, ensure_ascii=False, indent=2)

    print(f"Saved words.json: {len(words)} words across {len(all_cues)} cues. End={all_cues[-1]['end']}s")

if __name__ == "__main__":
    main()
