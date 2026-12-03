import json
import re
import difflib
import subprocess
import numpy as np
from faster_whisper import WhisperModel

PART1_DURATION = 368.274250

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
        cues.append({'part': part, 'start': t1, 'end': t2, 'text': content})
    return cues

def clean_tok(w):
    return re.sub(r'[।,!?\.\-\—\–\'\"“”‘’:]', '', w).strip()

def decode_16k(audio_path):
    cmd = [
        "ffmpeg", "-v", "error", "-i", audio_path,
        "-f", "s16le", "-acodec", "pcm_s16le", "-ac", "1", "-ar", "16000", "-"
    ]
    out = subprocess.check_output(cmd)
    return np.frombuffer(out, np.int16).astype(np.float32) / 32768.0

def transcribe_words(model, audio_path, offset=0.0):
    print(f"Transcribing {audio_path}...")
    audio_np = decode_16k(audio_path)
    segments, _ = model.transcribe(audio_np, language="bn", word_timestamps=True, beam_size=5)
    words = []
    for seg in segments:
        if not seg.words:
            continue
        for w in seg.words:
            tok = w.word.strip()
            if tok:
                words.append({
                    'word': tok,
                    'clean': clean_tok(tok),
                    'start': round(w.start + offset, 3),
                    'end': round(w.end + offset, 3)
                })
    print(f"  -> extracted {len(words)} raw words from {audio_path}")
    return words

def align_cue_words(cues, raw_words):
    aligned = []
    word_id = 1
    for ci, cue in enumerate(cues, 1):
        srt_tokens = cue['text'].split()
        # Get whisper words overlapping this cue window
        win = [w for w in raw_words if w['end'] >= cue['start'] - 0.35 and w['start'] <= cue['end'] + 0.35]
        if not win:
            # Fallback proportional within cue
            dur = max(0.1, cue['end'] - cue['start'])
            step = dur / max(1, len(srt_tokens))
            for i, tok in enumerate(srt_tokens):
                aligned.append({
                    'id': word_id,
                    'cue_id': ci,
                    'word': tok,
                    'start': round(cue['start'] + i * step, 3),
                    'end': round(cue['start'] + (i + 1) * step, 3),
                    'source': 'cue_fallback'
                })
                word_id += 1
            continue

        # Match srt_tokens to win tokens monotonically
        n = len(srt_tokens)
        m = len(win)
        # Anchor matching via greedy monotonic best similarity
        anchors = [None] * n
        j_min = 0
        for i, st in enumerate(srt_tokens):
            sc = clean_tok(st)
            best_j = None
            best_score = 0.0
            # search window around proportional index
            exp_j = int(i / max(1, n) * m)
            lo = max(j_min, exp_j - 4)
            hi = min(m, exp_j + 6)
            for j in range(lo, hi):
                wc = win[j]['clean']
                if not sc or not wc:
                    continue
                ratio = difflib.SequenceMatcher(None, sc, wc).ratio()
                if ratio > best_score and ratio >= 0.55:
                    best_score = ratio
                    best_j = j
            if best_j is not None:
                anchors[i] = best_j
                j_min = best_j + 1

        # Interpolate any unanchored tokens between anchored neighbors (or cue bounds)
        cue_times = [None] * n
        for i, j in enumerate(anchors):
            if j is not None:
                cue_times[i] = (win[j]['start'], win[j]['end'], 'whisper')

        # Fill gaps
        i = 0
        while i < n:
            if cue_times[i] is not None:
                i += 1
                continue
            start_i = i
            while i < n and cue_times[i] is None:
                i += 1
            end_i = i  # exclusive
            t_start = cue_times[start_i - 1][1] if start_i > 0 else max(cue['start'], win[0]['start'])
            t_end = cue_times[end_i][0] if end_i < n else min(cue['end'], win[-1]['end'])
            if t_end <= t_start:
                t_end = t_start + 0.15 * (end_i - start_i)
            step = (t_end - t_start) / (end_i - start_i)
            for k in range(start_i, end_i):
                cue_times[k] = (round(t_start + (k - start_i) * step, 3),
                                round(t_start + (k - start_i + 1) * step, 3),
                                'interp')

        for tok, (ws, we, src) in zip(srt_tokens, cue_times):
            aligned.append({
                'id': word_id,
                'cue_id': ci,
                'word': tok,
                'start': round(ws, 3),
                'end': round(we, 3),
                'source': src
            })
            word_id += 1
    return aligned

def main():
    model = WhisperModel("small", device="cpu", compute_type="int8")
    w1 = transcribe_words(model, "part-1.mp3", offset=0.0)
    w2 = transcribe_words(model, "part-2.mp3", offset=PART1_DURATION)
    raw_words = w1 + w2
    with open("build/raw_whisper_words.json", "w", encoding="utf-8") as f:
        json.dump(raw_words, f, ensure_ascii=False, indent=2)

    c1 = load_cues("part-1.srt", offset=0.0, part=1)
    c2 = load_cues("part-2.srt", offset=PART1_DURATION, part=2)
    all_cues = c1 + c2

    words = align_cue_words(all_cues, raw_words)
    with open("words.json", "w", encoding="utf-8") as f:
        json.dump(words, f, ensure_ascii=False, indent=2)

    whisper_cnt = sum(1 for w in words if w['source'] == 'whisper')
    print(f"Saved words.json: {len(words)} words total ({whisper_cnt} direct whisper-matched).")

if __name__ == "__main__":
    main()
