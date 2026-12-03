import json
import re

with open("words.json", "r", encoding="utf-8") as f:
    WORDS = json.load(f)

with open("build/cues-v3.json", "r", encoding="utf-8") as f:
    CUES = json.load(f)

def clean(w):
    return re.sub(r'[।,!?\.\-\—\–\'\"“”‘’:]', '', w).strip()

def find_phrase(phrase, start_cue=1, end_cue=116):
    ptoks = [clean(t) for t in phrase.split() if clean(t)]
    cwords = [w for w in WORDS if start_cue <= w["cue_id"] <= end_cue]
    for i in range(len(cwords) - len(ptoks) + 1):
        ok = True
        for j, pt in enumerate(ptoks):
            if clean(cwords[i + j]["word"]) != pt:
                ok = False
                break
        if ok:
            seg = cwords[i : i + len(ptoks)]
            return seg[0]["start"], seg[-1]["end"], seg
    raise ValueError(f"Phrase not found: {phrase} (cues {start_cue}-{end_cue})")

# All direct quotes in the updated 116-cue script, verbatim and word-timed
QUOTE_SPECS = [
    # Part 1 (cues 1..58)
    ("আত্মীয়", "right", "রাকিব, তোর বাবা তো এখনো পরের জমিতে কাজ করে!", 1, 2),
    ("আত্মীয়", "right", "এত টাকা পাঠাস, সব যায় কোথায়?", 2, 2),
    ("রাকিব", "left", "মা, আমি প্রতি মাসে টাকা পাঠাই, তোমাদের অবস্থা বদলায় না কেন?", 3, 4),
    ("মা", "right", "বাবা, আমরা ভালো আছি।", 5, 5),
    ("রাকিব", "left", "তাহলে টাকা দিয়ে কী করো তোমরা?", 6, 6),
    ("মা", "right", "তুই রাগ করিস না, বাবা।", 7, 7),
    ("রাকিব", "left", "বাবা, আমার টাকা কোথায় খরচ করেছ?", 8, 8),
    ("বাবা", "right", "হিসাব চাইলে তোকে দিতে পারব না।", 9, 10),
    ("রাকিব", "left", "তাহলে আর টাকা পাঠাব না।", 10, 10),
    ("বাবা", "right", "কাঁদিস না, রহিমা। ছেলেটা অনেক কষ্ট করে।", 11, 11),
    ("বাবা", "left", "ছেলেটা বিদেশ যাক। আমাদের জীবন তো শেষের দিকে।", 21, 22),
    ("বাবা", "left", "ওর জীবনটা অন্তত ভালো হোক।", 22, 22),
    ("বাবা", "left", "বাবা, টাকা কামানোর আগে মানুষ হইস।", 24, 25),
    ("বাবা", "left", "আর নিজের শরীরের দিকে খেয়াল রাখিস।", 25, 25),
    ("রাকিব", "right", "চিন্তা করো না, বাবা। এবার তোমাদের আর কোনো কষ্ট থাকবে না।", 26, 26),
    ("মা", "right", "বাবা, ঠিকমতো খেয়েছিস?", 31, 31),
    ("রাকিব", "left", "হ্যাঁ মা, অনেক ভালো আছি।", 32, 32),
    ("মা", "right", "বাবা, নিজের জন্য কিছু রাখিস। সব টাকা পাঠানোর দরকার নেই।", 34, 34),
    ("রাকিব", "left", "না মা, তোমাদের জন্যই তো বিদেশে এসেছি।", 34, 35),
    ("রাকিব", "left", "বাবা, এত টাকা পাঠাই, এখনো চাল ঠিক করোনি?", 38, 39),
    ("বাবা", "right", "আরে বাবা, এই বয়সে আর কতদিন থাকব? আমাদের কিছু লাগবে না।", 40, 41),
    ("বাবা", "right", "তুই নিজের দিকে খেয়াল রাখ।", 41, 41),
    ("আত্মীয়", "right", "রাকিব, তোর বাবা তো এখনো পরের জমিতে কাজ করে।", 43, 44),
    ("রাকিব", "left", "আর টাকা পাঠাব না!", 45, 45),
    ("মা", "right", "ছেলেকে ফোন করি।", 53, 53),
    ("বাবা", "left", "না, রহিমা।", 54, 54),
    ("বাবা", "left", "ওকে ফোন দিস না। ওখানে অনেক কষ্ট করে।", 54, 54),
    ("বাবা", "left", "আমার জন্য ওর মন খারাপ হোক, আমি চাই না।", 55, 55),
    ("মা", "right", "কিন্তু ছেলেটা তো তোমারই।", 56, 56),
    ("বাবা", "left", "সন্তানকে বড় করার সময় বাবা-মা হিসাব করে না।", 57, 57),
    ("বাবা", "left", "তাহলে এখন কষ্টের হিসাব ওকে কেন দেব?", 58, 58),
    # Part 2 (cues 59..116)
    ("প্রতিবেশী", "right", "রাকিব, তোর বাবা খুব অসুস্থ, যত তাড়াতাড়ি পারিস বাড়ি আয়।", 59, 60),
    ("মা (মনে মনে)", "left", "আমার ছেলেটা একদিন দেশে ফিরবে। তখন ওকে আর বিদেশে যেতে হবে না।", 67, 68),
    ("রাকিব", "right", "বাবা, আমাকে মাফ করে দাও। আমি তোমাকে অনেক ভুল বুঝেছি।", 74, 75),
    ("বাবা", "left", "পাগল ছেলে। তুই বাড়ি এসেছিস, এটাই আমার সবচেয়ে বড় পাওয়া।", 76, 77),
    ("বাবা", "left", "রহিমা, ওকে বাক্সটা দেখাস।", 78, 78),
    ("রাকিব", "right", "মা, তুমি নিজের জন্য কিছু রাখোনি কেন?", 96, 96),
    ("মা", "left", "বাবা, মা-বাবা কি কখনও সন্তানের কাছে নিজের কষ্টের হিসাব চায়?", 99, 99),
    ("মা", "left", "বাবা, তুই আবার বিদেশে যাবি না তো?", 107, 107),
    ("রাকিব", "right", "না মা, অনেকদিন তো তোমাদের ছেড়ে ছিলাম। এবার তোমাদের পাশেই থাকব।", 108, 109),
    ("মা", "left", "তোর বাবা থাকলে আজ খুব খুশি হত রে।", 110, 110),
    ("রাকিব", "right", "মা, খেয়েছ? বাবা, শরীর কেমন আছে?", 114, 115),
]

bubbles = []
for speaker, side, phrase, c1, c2 in QUOTE_SPECS:
    t0, t1, seg = find_phrase(phrase, c1, c2)
    verbatim = " ".join(w["word"] for w in seg)
    bubbles.append({
        "speaker": speaker,
        "side": side,
        "text": verbatim,
        "start": t0,
        "end": t1,
        "first_word": seg[0]["word"],
        "first_word_audio_start": seg[0]["start"],
    })

# Letter word-by-word spans (Part 2 cues 84..95)
_, _, letter_seg = find_phrase(
    "বাবা, রাকিব, তুই যখন এই চিঠি পড়বি, তখন হয়তো আমি তোর পাশে থাকব, আবার হয়তো থাকব না। তুই বিদেশ যাওয়ার সময় যে জমিটুকু বিক্রি করেছিলাম, সেটা ছিল আমার বাবার দেওয়া শেষ স্মৃতি। কিন্তু আমি একটুও কষ্ট পাইনি, কারণ ভেবেছিলাম আমার ছেলে একদিন নিজের পায়ে দাঁড়াবে। তুই যে টাকা পাঠাস, তার সবটুকু আমরা খরচ করিনি; তোর মা প্রতিটি টাকা যত্ন করে জমিয়ে রেখেছে। আমি নিজের কাজ করে যতটুকু পেরেছি, সংসার চালিয়েছি। ভুলেও ভাবিস না, তোর পাঠানো টাকা আমাদের কাজে আসেনি। এই টাকায় পুরোনো ঋণ শোধ হয়েছে, আর বাকিটা তোর জন্য রাখা হয়েছে। বাবা, একটা কথা মনে রাখিস। আমরা তোকে বিদেশ পাঠিয়েছিলাম আমাদের ভালো রাখার জন্য নয়; আমরা চেয়েছিলাম তোর জীবনটা ভালো হোক। কিন্তু তুই যদি সারাজীবন বিদেশে থেকে আমাদের জন্য কষ্ট করিস, তাহলে সেই ভালো থাকার কোনো মানে নেই। যদি পারিস, একদিন বাড়ি ফিরে আসিস। তোর মায়ের পাশে বসে একটু ভাত খাস, আমার সঙ্গে উঠানে একটু বসিস। আমাদের আর কিছু লাগবে না। ইতি, তোর বাবা।",
    84, 95
)

letter_start = letter_seg[0]["start"]
letter_end = letter_seg[-1]["end"]

def ch(img, x, y=1400, scale=0.85, flip=False, anim="idle", propInHand=None):
    d = {"img": img, "x": x, "y": y, "scale": scale, "flip": flip, "anim": anim}
    if propInHand:
        d["propInHand"] = propInHand
    return d

def cs(cid): return CUES[cid - 1]["start"]
def ce(cid): return CUES[cid - 1]["end"]

t_baba_lead, _, _ = find_phrase("বাবা বললেন", 24, 24)
t_chinta_lead, _, _ = find_phrase("রাকিব হেসে বলল", 25, 25)
t_na_rahima, _, _ = find_phrase("না, রহিমা", 54, 54)

scenes = [
    # HOOK (cues 1-2): Split-screen phone call! Relative in village <-> Rakib in Saudi
    {"start": 0.0, "end": cs(3), "set": "split-phone", "split": {"leftSet": "saudi-worksite", "rightSet": "yard", "rightChar": "chacha-stand.png"}},
    # Cue 3-7: Rakib calls Mother (split-screen)
    {"start": cs(3), "end": cs(8), "set": "split-phone", "split": {"leftSet": "saudi-room", "rightSet": "home-day", "rightChar": "mother-stand.png"}},
    # Cue 8-10: Rakib calls Father (split-screen)
    {"start": cs(8), "end": cs(11), "set": "split-phone", "split": {"leftSet": "saudi-room", "rightSet": "yard", "rightChar": "father-phone.png"}},
    # Cue 11: Mother crying at night, Father comforting
    {"start": cs(11), "end": cs(12), "set": "home-night", "vignette": True, "camera": "ots_right",
     "chars": [ch("mother-sit-ground.png", 350, 1410, 0.85, False, "tremble"), ch("father-stand.png", 720, 1400, 0.85, True, "speak")]},
    # Cue 12-13: Tin box close-up
    {"start": cs(12), "end": cs(14), "set": "vignette", "vignette": True, "camera": "push_in",
     "insert": {"type": "object_closeup", "label": "মায়ের পুরনো একটি টিনের বাক্স"},
     "chars": [ch("mother-stand.png", 540, 1480, 0.74, False, "idle", "tin_box")]},
    # Cue 14-15: Flashback — village family (Father, Mother, Rakib, Mitu with braids & dress)
    {"start": cs(14), "end": cs(16), "set": "yard", "camera": "static",
     "chars": [ch("father-stand.png", 210, 1400, 0.80), ch("mother-stand.png", 440, 1400, 0.80),
               ch("son-stand.png", 680, 1400, 0.82, True), ch("mitu-stand.png", 890, 1400, 0.70, True)]},
    # Cue 16: Father working & Mother sewing
    {"start": cs(16), "end": cs(17), "set": "home-day", "camera": "closeup",
     "sfx": {"text": "খটখট খটখট", "x": 660, "y": 980},
     "chars": [ch("mother-sit-ground.png", 540, 1410, 0.85, False, "bob")]},
    # Cue 17-18: Rakib's childhood dream -> child puppet!
    {"start": cs(17), "end": cs(19), "set": "yard", "camera": "push_in",
     "chars": [ch("child-stand.png", 480, 1400, 0.82, False, "bob")]},
    # Cue 19: Broker arrangement
    {"start": cs(19), "end": cs(20), "set": "yard", "camera": "static",
     "chars": [ch("son-stand.png", 350, 1400, 0.85), ch("chacha-stand.png", 730, 1400, 0.85, True)]},
    # Cue 20: Land plot map insert when father sells land
    {"start": cs(20), "end": cs(21), "set": "vignette", "vignette": True,
     "insert": {"type": "land_map"},
     "chars": [ch("father-chest.png", 540, 1480, 0.72)]},
    # Cue 21-22: Father & Mother face-to-face
    {"start": cs(21), "end": cs(23), "set": "home-day", "camera": "ots_left",
     "chars": [ch("father-stand.png", 350, 1400, 0.85, False, "speak"), ch("mother-stand.png", 730, 1400, 0.85, True)]},
    # Cue 23-24 (before বাবা বললেন): Mother packing dry food & prayer mat
    {"start": cs(23), "end": t_baba_lead, "set": "home-night", "vignette": True, "camera": "closeup",
     "chars": [ch("mother-sit-ground.png", 540, 1410, 0.85, False, "bob", "bag")]},
    # Farewell: Father & Rakib face-to-face
    {"start": t_baba_lead, "end": cs(27), "set": "yard", "camera": "static",
     "chars": [ch("father-stand.png", 350, 1400, 0.85, False, "speak"), ch("son-stand.png", 730, 1400, 0.85, True)]},
    # Cue 27-28: Saudi worksite
    {"start": cs(27), "end": cs(29), "set": "saudi-worksite", "camera": "push_in",
     "chars": [ch("son-chest.png", 540, 1400, 0.85, False, "bob")]},
    # Cue 29-30: Cramped Saudi labour room
    {"start": cs(29), "end": cs(31), "set": "saudi-room", "camera": "ots_right",
     "chars": [ch("son-sit-bench.png", 360, 1380, 0.82, False, "bob", "bread"), ch("chacha-stand.png", 730, 1400, 0.82, True)]},
    # Cue 31-32: Split-screen phone call with Mother
    {"start": cs(31), "end": cs(33), "set": "split-phone", "split": {"leftSet": "saudi-room", "rightSet": "home-night", "rightChar": "mother-stand.png"}},
    # Cue 33-35: Split-screen phone call (first salary)
    {"start": cs(33), "end": cs(36), "set": "split-phone", "split": {"leftSet": "saudi-room", "rightSet": "home-day", "rightChar": "mother-stand.png"}},
    # Cue 36-37: Years pass — leaky roof & old clothes at home
    {"start": cs(36), "end": cs(38), "set": "home-day", "camera": "static",
     "chars": [ch("father-stand.png", 360, 1400, 0.82), ch("mother-stand.png", 720, 1400, 0.82, True)]},
    # Cue 38-41: Split-screen video call with Father
    {"start": cs(38), "end": cs(42), "set": "split-phone", "split": {"leftSet": "saudi-room", "rightSet": "home-day", "rightChar": "father-phone.png"}},
    # Cue 42: Rakib worried in Saudi room
    {"start": cs(42), "end": cs(43), "set": "saudi-room", "camera": "push_in",
     "chars": [ch("son-chest.png", 540, 1400, 0.86, False, "bob")]},
    # Cue 43-45: Split-screen relative call + anger
    {"start": cs(43), "end": cs(46), "set": "split-phone", "split": {"leftSet": "saudi-room", "rightSet": "yard", "rightChar": "chacha-stand.png"}},
    # Cue 46-48: Father waking up early & working on others' land
    {"start": cs(46), "end": cs(49), "set": "yard", "camera": "ots_left",
     "chars": [ch("father-chest.png", 540, 1400, 0.85, False, "walk_in_left")]},
    # Cue 49-51: Debt + savings icon row
    {"start": cs(49), "end": cs(51), "set": "vignette", "vignette": True,
     "insert": {"type": "icon_row", "items": [{"icon": "debt", "label": "পুরনো ঋণ শোধ"}, {"icon": "tin_box", "label": "ছেলের জন্য সঞ্চয়"}]}},
    # Cue 51-52: Father falls ill in field
    {"start": cs(51), "end": cs(52), "set": "yard", "camera": "push_in",
     "chars": [ch("father-chest.png", 540, 1400, 0.88, False, "tremble")]},
    # Cue 52-58: Father lying ON bed + Mother crying beside him
    {"start": cs(52), "end": cs(59), "set": "home-day", "bed": True, "camera": "static",
     "chars": [ch("father-stand.png", 440, 1180, 0.78, False, "lie_bed"), ch("mother-sit-ground.png", 780, 1410, 0.82, True, "tremble")]},

    # PART 2 (cues 59..116)
    # Cue 59-60: Midnight phone call -> split-screen
    {"start": cs(59), "end": cs(61), "set": "split-phone", "split": {"leftSet": "saudi-room", "rightSet": "home-night", "rightChar": "chacha-stand.png"}},
    # Cue 61-63: Mother's tin box under bed
    {"start": cs(61), "end": cs(64), "set": "home-day", "bed": True, "camera": "ots_left",
     "chars": [ch("mother-sit-ground.png", 760, 1410, 0.85, True, "bob", "tin_box")]},
    # Cue 64-65: Savings measure bar
    {"start": cs(64), "end": cs(65), "set": "vignette", "vignette": True,
     "insert": {"type": "measure_bar", "label": "টিনের বাক্সে সঞ্চয়", "fill": 0.82}},
    # Cue 65-66: No new sari / Eid dress / medicine
    {"start": cs(65), "end": cs(66), "set": "vignette", "vignette": True,
     "insert": {"type": "icon_row", "items": [{"icon": "sari", "label": "নতুন শাড়ি নয়"}, {"icon": "medicine", "label": "ওষুধও নয়"}]}},
    # Cue 66-67: Calendar/date slips insert
    {"start": cs(66), "end": cs(67), "set": "vignette", "vignette": True,
     "insert": {"type": "calendar_slips"}},
    # Cue 67-68: Mother's quiet wish
    {"start": cs(67), "end": cs(69), "set": "home-night", "vignette": True, "camera": "closeup",
     "chars": [ch("mother-sit-ground.png", 540, 1410, 0.85, False, "speak")]},
    # Cue 69-70: Village bazaar dream
    {"start": cs(69), "end": cs(70), "set": "village-bazaar", "camera": "static",
     "chars": [ch("son-stand.png", 540, 1400, 0.85)]},
    # Cue 70-71: Sitting in yard with parents
    {"start": cs(70), "end": cs(72), "set": "yard", "camera": "static",
     "chars": [ch("father-sit-bench.png", 330, 1380, 0.82), ch("son-sit-bench.png", 560, 1380, 0.82, True), ch("mother-stand.png", 800, 1400, 0.82, True)]},
    # Cue 72-73: Rakib returns home (crowd in front of house)
    {"start": cs(72), "end": cs(73), "set": "yard", "camera": "static",
     "chars": [ch("son-stand.png", 250, 1400, 0.85, False, "walk_in_left"), ch("chacha-stand.png", 620, 1400, 0.82, True), ch("mitu-stand.png", 840, 1400, 0.72, True)]},
    # Cue 73-77: Sickbed reconciliation
    {"start": cs(73), "end": cs(78), "set": "home-day", "bed": True, "camera": "push_in",
     "chars": [ch("father-stand.png", 440, 1180, 0.78, False, "lie_bed"), ch("son-sit-ground.png", 760, 1410, 0.82, True, "tremble")]},
    # Cue 78-79: Father tells Mother to show the box
    {"start": cs(78), "end": cs(80), "set": "home-day", "bed": True, "camera": "ots_right",
     "chars": [ch("father-stand.png", 440, 1180, 0.78, False, "lie_bed"), ch("mother-stand.png", 780, 1400, 0.82, True)]},
    # Cue 80-81: Bank slip close-up
    {"start": cs(80), "end": cs(81), "set": "vignette", "vignette": True,
     "insert": {"type": "bank_slip"}},
    # Cue 81-82: White envelope "আমার রাকিবের জন্য"
    {"start": cs(81), "end": cs(83), "set": "vignette", "vignette": True, "camera": "push_in",
     "insert": {"type": "envelope_rakib"}},
    # Cue 83 -> letter_start: Opening the letter
    {"start": cs(83), "end": letter_start, "set": "home-night", "vignette": True, "camera": "closeup",
     "chars": [ch("son-chest.png", 540, 1400, 0.88, False, "tremble", "letter")]},
]

# Letter scene: word-by-word karaoke interleaved with flashback mini-scenes every 4.5s
chunk_size = 18
chunks = [letter_seg[i : i + chunk_size] for i in range(0, len(letter_seg), chunk_size)]
flashbacks = [
    ("yard", "push_in", [ch("father-chest.png", 540, 1400, 0.85, False, "bob")], {"type": "land_map"}),
    ("home-night", "closeup", [ch("mother-sit-ground.png", 540, 1410, 0.85, False, "bob", "tin_box")], None),
    ("yard", "ots_left", [ch("father-stand.png", 540, 1400, 0.85, False, "bob")], None),
    ("home-night", "closeup", [ch("son-chest.png", 540, 1400, 0.88, False, "tremble", "letter")], None),
]
for idx, chk in enumerate(chunks):
    s_t = chk[0]["start"]
    e_t = chk[-1]["end"]
    split_t = s_t + 4.5
    scenes.append({
        "start": s_t,
        "end": e_t if (e_t - s_t) < 4.5 else split_t,
        "set": "vignette",
        "vignette": True,
        "camera": "push_in",
        "insert": {"type": "letter_karaoke", "title": "বাবার চিঠি", "words": chk},
        "chars": [ch("son-chest.png", 260, 1480, 0.65, False, "tremble", "letter")],
    })
    if (e_t - s_t) >= 4.5:
        fb_set, fb_cam, fb_chars, fb_ins = flashbacks[idx % len(flashbacks)]
        sc = {"start": split_t, "end": e_t, "set": fb_set, "vignette": True, "camera": fb_cam, "chars": fb_chars}
        if fb_ins:
            sc["insert"] = fb_ins
        scenes.append(sc)

scenes.extend([
    # Post-letter: crying with Mother
    {"start": letter_end, "end": cs(100), "set": "home-day", "camera": "push_in",
     "chars": [ch("mother-stand.png", 360, 1400, 0.85, False, "speak"), ch("son-sit-ground.png", 700, 1410, 0.85, True, "tremble")]},
    # Beef cooking note
    {"start": cs(100), "end": cs(102), "set": "vignette", "vignette": True,
     "insert": {"type": "object_closeup", "label": "রাকিব দেশে ফিরলে গরুর মাংস রান্না করব"}},
    {"start": cs(102), "end": cs(104), "set": "home-day", "camera": "closeup",
     "chars": [ch("son-chest.png", 360, 1400, 0.85, False, "tremble", "note"), ch("mother-stand.png", 720, 1400, 0.82, True, "bob")]},
    # Village bazaar shop ("গ্রামের বাজারে ছোট একটা দোকান")
    {"start": cs(104), "end": cs(105), "set": "village-bazaar", "camera": "static",
     "chars": [ch("son-stand.png", 540, 1400, 0.85, False, "bob")]},
    # Father's grave ("বাবার কবরের পাশে")
    {"start": cs(105), "end": cs(106), "set": "grave-day", "camera": "push_in",
     "chars": [ch("son-sit-ground.png", 540, 1410, 0.85, False, "bob")]},
    # Medicine for Mother in yard
    {"start": cs(106), "end": cs(111), "set": "yard", "camera": "ots_left",
     "chars": [ch("mother-sit-bench.png", 350, 1380, 0.85), ch("son-stand.png", 730, 1400, 0.85, True, "idle", "medicine")]},
    # Moral at grave dusk
    {"start": cs(111), "end": cs(114), "set": "grave-dusk", "vignette": True, "camera": "push_in",
     "chars": [ch("son-sit-ground.png", 540, 1410, 0.85, False, "bob")]},
    # Care scene ("মা, খেয়েছ? বাবা, শরীর কেমন আছে?")
    {"start": cs(114), "end": cs(115), "set": "yard", "camera": "closeup",
     "chars": [ch("mother-sit-bench.png", 350, 1380, 0.85), ch("son-stand.png", 720, 1400, 0.85, True, "speak", "plate")]},
    # Walk away + slow fade
    {"start": cs(115), "end": 584.2, "set": "grave-dusk", "vignette": True, "camera": "static", "fadeOut": True,
     "chars": [ch("son-stand.png", 540, 1400, 0.85, False, "walk_away")]},
    # End card "সমাপ্ত"
    {"start": 584.2, "end": 585.43, "set": "vignette", "vignette": True,
     "insert": {"type": "end_card", "text": "সমাপ্ত"}},
])

timeline = {
    "scenes": scenes,
    "bubbles": bubbles,
    "chapters": [],
}

with open("remotion-app/src/timeline.json", "w", encoding="utf-8") as f:
    json.dump(timeline, f, ensure_ascii=False, indent=2)

max_diff = max(abs(b["start"] - b["first_word_audio_start"]) for b in bubbles)
print(f"Built v3 timeline.json: {len(scenes)} scenes, {len(bubbles)} word-synced bubbles. Max diff: {max_diff:.4f}s")
