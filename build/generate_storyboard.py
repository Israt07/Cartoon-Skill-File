import json

with open('build/cues.json', 'r', encoding='utf-8') as f:
    cues = json.load(f)

# Helper to build a cue visual entry
# All coordinates are in 1080x1920 9:16 space.
# Ground line for standing characters in 9:16: y_bottom ~ 1420 (feet on ground band of the 16:9 stage placed at y=580..1260 or extended)
# Let's define our 9:16 stage layout:
# - Top sky extension: y = 0..540
# - 16:9 Set (1280x720 scaled to 1080x607.5) or pan-able stage at y = 540..1148?
# Wait: if set is 1080x608 at y=540..1148, and ground extends from y=1148..1920,
# then characters (600x900) scaled ~0.85 (510x765) standing with feet at y=1400 will overlap the set nicely (head at y=635, feet at y=1400)!
# Let's make sure every character's feet sit on the ground band, and sit-bench / sit-ground / bed are positioned consistently.

def c_char(img, x, y=1400, scale=0.85, flip=False, anim="idle", role="listener"):
    return {
        "img": img,
        "x": x,       # center x (0..1080)
        "y": y,       # bottom y (feet)
        "scale": scale,
        "flip": flip,
        "anim": anim, # idle, speak, walk_in_left, walk_in_right, walk_away, bob, tremble, lie_bed
        "role": role
    }

events = {}

def set_ev(cid, **kwargs):
    events[cid] = kwargs

# ---------------- PART 1 (Cues 1..64) ----------------
# Cues 1-5: HOOK (stacked motion in first seconds: tin box drop + kinetic words + cash icon + emotional characters)
set_ev(1, set="vignette", insert={"type": "hook_tin_box", "title": "মায়ের টিনের বাক্স", "amount": "৫,০০,০০০ টাকা"},
       kinetic=["মায়ের টিনের বাক্সে", "লুকানো", "শেষ পাঁচ লাখ টাকা"],
       chars=[c_char("mother-stand.png", 540, 1460, 0.78, False, "idle")],
       camera="push_in", vignette=True)

set_ev(2, set="vignette", insert={"type": "icon_row", "items": [{"icon": "tear", "label": "নীরব কষ্ট"}, {"icon": "family", "label": "পরিবারের মায়া"}]},
       kinetic=["কষ্টের কথা", "কাউকে বলে না"],
       chars=[c_char("father-chest.png", 340, 1420, 0.82, False, "bob"), c_char("mother-stand.png", 740, 1420, 0.82, True, "idle")],
       vignette=True)

set_ev(3, set="vignette", insert={"type": "icon_row", "items": [{"icon": "heart_crack", "label": "পাবে"}]},
       kinetic=["আরও কষ্ট পাবে"],
       chars=[c_char("father-chest.png", 540, 1420, 0.88, False, "tremble")],
       camera="push_in", vignette=True)

set_ev(4, set="yard", chapter="বাবার জীবন",
       chars=[c_char("father-stand.png", 350, 1400, 0.85, False, "walk_in_left"), c_char("son-stand.png", 730, 1400, 0.85, True, "idle")],
       kinetic=["সারা জীবন পরিশ্রম"], camera="static")

set_ev(5, set="yard",
       chars=[c_char("father-chest.png", 350, 1400, 0.85, False, "bob"), c_char("son-gesture.png", 730, 1400, 0.85, True, "speak")],
       kinetic=["ভুল বোঝাবুঝির শিকার"], camera="push_in")

# Cues 6-10: Intro to Rakib, Mother, Father, and the Tin Box
set_ev(6, set="home-day",
       chars=[c_char("mother-sit-ground.png", 540, 1410, 0.85, False, "bob")],
       kinetic=["ছেলেটা বাড়ি ফিরবে"], vignette=True)

set_ev(7, set="office",
       chars=[c_char("son-stand.png", 540, 1400, 0.85, False, "bob")],
       insert={"type": "split_distance", "left": "প্রবাস", "right": "গ্রাম"},
       kinetic=["হাজার হাজার মাইল দূরে"])

set_ev(8, set="home-day",
       chars=[c_char("father-sit-bench.png", 360, 1380, 0.82, False, "idle"), c_char("mother-sit-bench.png", 720, 1380, 0.82, True, "bob")],
       kinetic=["বাবা-মা কতটা ত্যাগ"])

set_ev(9, set="yard", chapter="গল্প: রাকিব",
       chars=[c_char("son-stand.png", 540, 1400, 0.88, False, "walk_in_left")],
       kinetic=["আজকের গল্প রাকিবকে নিয়ে"])

set_ev(10, set="home-night",
       insert={"type": "object_closeup", "obj": "tin_box", "label": "মায়ের পুরনো টিনের বাক্স"},
       chars=[c_char("son-chest.png", 540, 1420, 0.82, False, "bob")],
       vignette=True)

# Cues 11-16: Village life, father farming, mother sewing, Rakib's dream, broker/Saudi
set_ev(11, set="yard", chapter="বাংলাদেশের ছোট্ট গ্রাম",
       chars=[c_char("father-stand.png", 260, 1400, 0.82, False, "idle"),
              c_char("mother-stand.png", 520, 1400, 0.82, False, "idle"),
              c_char("son-stand.png", 760, 1400, 0.82, True, "bob"),
              c_char("child-stand.png", 920, 1400, 0.72, True, "bob")])

set_ev(12, set="yard",
       chars=[c_char("father-stand.png", 540, 1400, 0.85, False, "bob")],
       prop={"type": "farm_tools", "label": "চাষাবাদ"},
       kinetic=["সামান্য জমিতে চাষাবাদ"])

set_ev(13, set="home-day",
       chars=[c_char("mother-sit-ground.png", 540, 1410, 0.88, False, "bob")],
       sfx={"text": "খটখট খটখট", "x": 680, "y": 980},
       kinetic=["সেলাইয়ের কাজ"])

set_ev(14, set="yard",
       chars=[c_char("son-stand.png", 380, 1400, 0.85, False, "bob")],
       thought={"x": 680, "y": 760, "text": "বিদেশ যাব, অনেক টাকা!", "icon": "plane"})

set_ev(15, set="yard",
       chars=[c_char("son-stand.png", 380, 1400, 0.85, False, "bob")],
       thought={"x": 680, "y": 760, "text": "পাকা বাড়ি ও শাড়ি", "icon": "house"})

set_ev(16, set="yard", chapter="সৌদি আরব যাওয়ার সুযোগ",
       chars=[c_char("son-stand.png", 350, 1400, 0.85, False, "bob"), c_char("chacha-stand.png", 730, 1400, 0.85, True, "speak")],
       bubble={"speaker": "দালাল", "text": "সৌদি আরবে যাওয়ার ব্যবস্থা হলো!", "side": "right"})

# Cues 17-24: Selling land, packing, farewell advice
set_ev(17, set="home-day",
       chars=[c_char("father-chest.png", 540, 1400, 0.85, False, "bob")],
       insert={"type": "measure_bar", "label": "বিদেশ যাওয়ার খরচ", "fill": 0.9})

set_ev(18, set="yard",
       chars=[c_char("father-stand.png", 350, 1400, 0.85, False, "bob"), c_char("chacha-stand.png", 730, 1400, 0.85, True, "idle")],
       prop={"type": "land_deed", "label": "জমি বিক্রি"},
       kinetic=["নিজের জমি বিক্রি"])

set_ev(19, set="home-day",
       chars=[c_char("father-stand.png", 350, 1400, 0.85, False, "speak"), c_char("mother-stand.png", 730, 1400, 0.85, True, "idle")],
       bubble={"speaker": "বাবা", "text": "ছেলেটা বিদেশ যাক, ওর জীবনটা অন্তত ভালো হোক।", "side": "left"})

set_ev(20, set="home-night",
       chars=[c_char("father-chest.png", 540, 1400, 0.88, False, "bob")],
       camera="push_in", vignette=True, kinetic=["শেষ সম্বলটুকুও বিক্রি"])

set_ev(21, set="home-night",
       chars=[c_char("mother-sit-ground.png", 540, 1410, 0.85, False, "bob")],
       prop={"type": "bag_prayer_mat", "label": "শুকনো খাবার ও জায়নামাজ"},
       vignette=True)

set_ev(22, set="yard",
       chars=[c_char("father-stand.png", 340, 1400, 0.85, False, "speak"), c_char("son-stand.png", 740, 1400, 0.85, True, "idle")],
       bubble={"speaker": "বাবা", "text": "বিদেশে গিয়ে টাকা কামানোর আগে মানুষ হইস...", "side": "left"})

set_ev(23, set="yard",
       chars=[c_char("father-stand.png", 340, 1400, 0.85, False, "idle"), c_char("son-gesture.png", 740, 1400, 0.85, True, "speak")],
       bubble={"speaker": "রাকিব", "text": "চিন্তা করো না বাবা!", "side": "right"})

set_ev(24, set="yard",
       chars=[c_char("father-stand.png", 340, 1400, 0.85, False, "idle"), c_char("son-stand.png", 740, 1400, 0.85, True, "walk_away")],
       bubble={"speaker": "রাকিব", "text": "এবার তোমাদের আর কোনো কষ্ট থাকবে না।", "side": "right"})

# Cues 25-39: Life abroad (প্রবাসের জীবন), hardship, first salary, video call
set_ev(25, set="vignette", chapter="প্রবাসের জীবন",
       insert={"type": "chapter_card_big", "title": "প্রবাসের জীবন", "sub": "সৌদি আরব"}, vignette=True)

set_ev(26, set="office", chapter="সৌদি আরব",
       chars=[c_char("son-chest.png", 540, 1400, 0.85, False, "bob")],
       kinetic=["সকাল থেকে রাত পর্যন্ত কাজ"])

set_ev(27, set="office",
       chars=[c_char("son-chest.png", 380, 1400, 0.82, False, "tremble"), c_char("chacha-stand.png", 720, 1400, 0.82, True, "idle")],
       insert={"type": "icon_row", "items": [{"icon": "sun", "label": "প্রচণ্ড গরম"}, {"icon": "room", "label": "ছোট্ট ঘর"}]})

set_ev(28, set="office",
       chars=[c_char("son-sit-bench.png", 540, 1380, 0.85, False, "bob")],
       insert={"type": "measure_bar", "label": "খাবারের হিসাব", "fill": 0.25})

set_ev(29, set="home-night",
       chars=[c_char("son-phone.png", 340, 1400, 0.85, False, "idle"), c_char("mother-stand.png", 740, 1400, 0.85, True, "speak")],
       bubble={"speaker": "মা", "text": "বাবা ঠিকমতো খেয়েছিস?", "side": "right"}, vignette=True)

set_ev(30, set="home-night",
       chars=[c_char("son-phone.png", 340, 1400, 0.85, False, "speak"), c_char("mother-stand.png", 740, 1400, 0.85, True, "idle")],
       bubble={"speaker": "রাকিব", "text": "হ্যাঁ মা, অনেক ভালো আছি।", "side": "left"}, vignette=True)

set_ev(31, set="office",
       chars=[c_char("son-sit-bench.png", 540, 1380, 0.85, False, "bob")],
       prop={"type": "bread", "label": "এক টুকরো রুটি"},
       kinetic=["শুধু এক টুকরো রুটি"])

set_ev(32, set="home-day",
       chars=[c_char("mother-stand.png", 350, 1400, 0.85, False, "speak"), c_char("son-phone.png", 730, 1400, 0.85, True, "idle")],
       bubble={"speaker": "মা", "text": "তুই নিজের জন্য কিছু রাখিস, সব পাঠানোর দরকার নেই।", "side": "left"})

set_ev(33, set="home-day",
       chars=[c_char("mother-stand.png", 350, 1400, 0.85, False, "idle"), c_char("son-phone.png", 730, 1400, 0.85, True, "speak")],
       bubble={"speaker": "রাকিব", "text": "না মা, তোমাদের জন্যই তো বিদেশে এসেছি।", "side": "right"})

set_ev(34, set="yard", chapter="কয়েক বছর পর",
       chars=[c_char("father-stand.png", 360, 1400, 0.82, False, "idle"), c_char("mother-stand.png", 700, 1400, 0.82, True, "idle")],
       kinetic=["টিনের চাল আগের মতোই ফুটো"])

set_ev(35, set="home-day",
       chars=[c_char("father-stand.png", 360, 1400, 0.85, False, "bob"), c_char("mother-stand.png", 700, 1400, 0.85, True, "bob")],
       kinetic=["পুরনো লুঙ্গি, পুরনো শাড়ি"])

set_ev(36, set="home-day",
       insert={"type": "phone_screen", "caller": "ভিডিও কল — বাবা", "sub": "ঘরের ভেতরে বৃষ্টির পানি"},
       chars=[c_char("son-phone.png", 340, 1400, 0.85, False, "speak"), c_char("father-phone.png", 740, 1400, 0.85, True, "idle")],
       bubble={"speaker": "রাকিব", "text": "বাবা আমি এত টাকা পাঠাই, এখনো চাল ঠিক করোনি কেন?", "side": "left"})

set_ev(37, set="home-day",
       chars=[c_char("son-phone.png", 340, 1400, 0.85, False, "idle"), c_char("father-phone.png", 740, 1400, 0.85, True, "speak")],
       bubble={"speaker": "বাবা", "text": "এই বয়সে আর কতদিন থাকব? আমাদের কিছু লাগবে না।", "side": "right"})

set_ev(38, set="home-day",
       chars=[c_char("son-phone.png", 340, 1400, 0.85, False, "idle"), c_char("father-phone.png", 740, 1400, 0.85, True, "speak")],
       bubble={"speaker": "বাবা", "text": "তুই নিজের দিকে খেয়াল রাখ।", "side": "right"})

set_ev(39, set="office",
       chars=[c_char("son-chest.png", 540, 1400, 0.88, False, "bob")],
       thought={"x": 650, "y": 760, "text": "টাকাগুলো গেল কোথায়?", "icon": "question"},
       camera="push_in")

# Cues 40-52: Misunderstanding (ভুল বোঝাবুঝি)
set_ev(40, set="vignette", chapter="ভুল বোঝাবুঝি",
       insert={"type": "phone_screen", "caller": "গ্রামের আত্মীয়", "sub": "ইনকামিং কল"},
       chars=[c_char("son-phone.png", 540, 1420, 0.82, False, "bob")], vignette=True)

set_ev(41, set="yard",
       chars=[c_char("chacha-stand.png", 340, 1400, 0.85, False, "speak"), c_char("son-phone.png", 740, 1400, 0.85, True, "idle")],
       bubble={"speaker": "আত্মীয়", "text": "তোর বাবা তো এখনো মানুষের জমিতে কাজ করে!", "side": "left"})

set_ev(42, set="office",
       chars=[c_char("son-chest.png", 540, 1400, 0.85, False, "tremble")],
       kinetic=["কথাটা মাথায় ঘুরতে লাগল"], camera="push_in")

set_ev(43, set="office",
       chars=[c_char("son-phone.png", 540, 1400, 0.85, False, "speak")],
       bubble={"speaker": "রাকিব", "text": "মা, আমি প্রতি মাসে টাকা পাঠাই...", "side": "left"})

set_ev(44, set="home-day",
       chars=[c_char("son-phone.png", 340, 1400, 0.85, False, "speak"), c_char("mother-stand.png", 740, 1400, 0.85, True, "idle")],
       bubble={"speaker": "রাকিব", "text": "তোমাদের অবস্থার কোনো পরিবর্তন দেখি না কেন?", "side": "left"})

set_ev(45, set="home-day",
       chars=[c_char("son-phone.png", 340, 1400, 0.85, False, "idle"), c_char("mother-stand.png", 740, 1400, 0.85, True, "speak")],
       bubble={"speaker": "মা", "text": "আমরা ভালো আছি। তোর বাবা যেমন ছিলেন তেমনই আছেন।", "side": "right"})

set_ev(46, set="office",
       chars=[c_char("son-gesture.png", 340, 1400, 0.85, False, "speak"), c_char("mother-stand.png", 740, 1400, 0.85, True, "idle")],
       bubble={"speaker": "রাকিব", "text": "আমি কি সারাদিন কষ্ট করি শুধু টাকা পাঠানোর জন্য?", "side": "left"})

set_ev(47, set="home-day",
       chars=[c_char("son-gesture.png", 340, 1400, 0.85, False, "idle"), c_char("mother-stand.png", 740, 1400, 0.85, True, "speak")],
       bubble={"speaker": "মা", "text": "তুই রাগ করিস না বাবা।", "side": "right"})

set_ev(48, set="yard",
       chars=[c_char("son-phone.png", 340, 1400, 0.85, False, "speak"), c_char("father-phone.png", 740, 1400, 0.85, True, "idle")],
       bubble={"speaker": "রাকিব", "text": "বাবা আমার পাঠানো টাকা কোথায় খরচ করেছ?", "side": "left"})

set_ev(49, set="yard",
       chars=[c_char("son-phone.png", 340, 1400, 0.85, False, "idle"), c_char("father-phone.png", 740, 1400, 0.85, True, "speak")],
       bubble={"speaker": "বাবা", "text": "বাবা হিসাব চাইলে তোকে দিতে পারব না।", "side": "right"})

set_ev(50, set="office",
       chars=[c_char("son-gesture.png", 540, 1400, 0.85, False, "speak")],
       bubble={"speaker": "রাকিব", "text": "তাহলে আর টাকা পাঠাব না! তোমরা নিজেদের মতো থাকো।", "side": "left"},
       sfx={"text": "খট!", "x": 680, "y": 900})

set_ev(51, set="home-night",
       chars=[c_char("mother-sit-ground.png", 340, 1410, 0.85, False, "tremble"), c_char("father-stand.png", 720, 1400, 0.85, True, "speak")],
       bubble={"speaker": "বাবা", "text": "কাঁদিস না রহিমা। ছেলেটা অনেক কষ্ট করে।", "side": "right"}, vignette=True)

set_ev(52, set="home-night",
       chars=[c_char("mother-sit-ground.png", 340, 1410, 0.85, False, "idle"), c_char("father-stand.png", 720, 1400, 0.85, True, "speak")],
       bubble={"speaker": "বাবা", "text": "হয়তো রাগের মাথায় বলেছে।", "side": "right"}, vignette=True)

# Cues 53-64: Father's silent sacrifice (বাবার নীরব ত্যাগ)
set_ev(53, set="vignette", chapter="বাবার নীরব ত্যাগ",
       insert={"type": "chapter_card_big", "title": "বাবার নীরব ত্যাগ", "sub": "প্রতিদিন ভোরবেলা"}, vignette=True)

set_ev(54, set="yard", chapter="ভোরবেলা",
       chars=[c_char("father-chest.png", 540, 1400, 0.85, False, "walk_in_left")],
       kinetic=["বয়স হয়েছে, হাঁটতে কষ্ট হয়"])

set_ev(55, set="yard",
       chars=[c_char("father-stand.png", 540, 1400, 0.85, False, "bob")],
       prop={"type": "farm_tools", "label": "অন্যের জমিতে কাজ"})

set_ev(56, set="home-day",
       chars=[c_char("father-sit-bench.png", 350, 1380, 0.82, False, "idle"), c_char("mother-sit-bench.png", 730, 1380, 0.82, True, "idle")],
       kinetic=["নিজেদের জন্য খরচ করতেন না"])

set_ev(57, set="home-day",
       insert={"type": "object_closeup", "obj": "tin_box", "label": "বাবা-মায়ের সিদ্ধান্ত"},
       chars=[c_char("father-stand.png", 350, 1400, 0.82, False, "bob")], vignette=True)

set_ev(58, set="vignette",
       insert={"type": "icon_row", "items": [{"icon": "debt", "label": "পুরনো ঋণ শোধ"}, {"icon": "tin_box", "label": "ছেলের জন্য সঞ্চয়"}]},
       vignette=True)

set_ev(59, set="yard",
       chars=[c_char("father-stand.png", 540, 1400, 0.85, False, "bob")],
       thought={"x": 660, "y": 760, "text": "দেশে ফিরে দোকান দেবে", "icon": "shop"})

set_ev(60, set="yard",
       chars=[c_char("father-chest.png", 540, 1400, 0.88, False, "tremble")],
       camera="push_in", kinetic=["জমিতে কাজ করতে গিয়ে অসুস্থ"])

set_ev(61, set="home-day",
       chars=[c_char("father-stand.png", 440, 1180, 0.78, False, "lie_bed"),
              c_char("mother-sit-ground.png", 780, 1410, 0.82, True, "tremble"),
              c_char("chacha-stand.png", 200, 1400, 0.80, False, "idle")],
       bed=True, bubble={"speaker": "বাবা", "text": "না রহিমা, ওকে ফোন দিস না।", "side": "left"})

set_ev(62, set="home-day",
       chars=[c_char("father-stand.png", 440, 1180, 0.78, False, "lie_bed"),
              c_char("mother-sit-ground.png", 780, 1410, 0.82, True, "idle")],
       bed=True, bubble={"speaker": "বাবা", "text": "আমার জন্য ওর মন খারাপ হোক এটা চাই না।", "side": "left"})

set_ev(63, set="home-day",
       chars=[c_char("father-stand.png", 440, 1180, 0.78, False, "lie_bed"),
              c_char("mother-sit-ground.png", 780, 1410, 0.82, True, "speak")],
       bed=True, bubble={"speaker": "মা", "text": "কিন্তু ছেলেটা তো তোমারই!", "side": "right"})

set_ev(64, set="home-night",
       chars=[c_char("father-stand.png", 440, 1180, 0.78, False, "lie_bed"),
              c_char("mother-sit-ground.png", 780, 1410, 0.82, True, "idle")],
       bed=True, bubble={"speaker": "বাবা", "text": "সন্তানকে বড় করার সময় বাবা-মা হিসাব করে না...", "side": "left"}, vignette=True)

# ---------------- PART 2 (Cues 65..127) ----------------
# Cues 65-76: Mother's Tin Box (মায়ের টিনের বাক্স)
set_ev(65, set="vignette", chapter="মায়ের টিনের বাক্স",
       insert={"type": "object_closeup", "obj": "tin_box", "label": "মায়ের টিনের বাক্স"}, vignette=True)

set_ev(66, set="vignette",
       insert={"type": "chapter_card_big", "title": "মায়ের টিনের বাক্স", "sub": "বিছানার নিচে লুকানো"}, vignette=True)

set_ev(67, set="home-day",
       chars=[c_char("mother-sit-ground.png", 540, 1410, 0.85, False, "bob")],
       bed=True, prop={"type": "tin_box_under_bed", "label": "বিছানার নিচে বাক্স"})

set_ev(68, set="home-day",
       chars=[c_char("mother-sit-ground.png", 540, 1410, 0.85, False, "bob")],
       kinetic=["কেউ কখনো খুলতে পারত না"])

set_ev(69, set="home-day",
       insert={"type": "measure_bar", "label": "সংসার ও সঞ্চয়", "fill": 0.75},
       chars=[c_char("mother-stand.png", 340, 1400, 0.82, False, "bob")])

set_ev(70, set="home-day",
       insert={"type": "icon_row", "items": [{"icon": "sari", "label": "নতুন শাড়ি নয়"}, {"icon": "eid", "label": "ঈদের জামা নয়"}]},
       chars=[c_char("mother-stand.png", 540, 1400, 0.80, False, "idle")])

set_ev(71, set="home-night",
       insert={"type": "icon_row", "items": [{"icon": "medicine", "label": "ওষুধও কেনেননি"}, {"icon": "date_note", "label": "কাগজে তারিখ"}]},
       chars=[c_char("mother-sit-ground.png", 540, 1410, 0.80, False, "bob")], vignette=True)

set_ev(72, set="home-night",
       chars=[c_char("mother-sit-ground.png", 540, 1410, 0.85, False, "speak")],
       thought={"x": 680, "y": 760, "text": "ছেলেটা একদিন দেশে ফিরবে", "icon": "son"}, vignette=True)

set_ev(73, set="home-night",
       chars=[c_char("mother-sit-ground.png", 540, 1410, 0.85, False, "bob")],
       thought={"x": 680, "y": 760, "text": "আর বিদেশে যেতে হবে না", "icon": "home"}, vignette=True)

set_ev(74, set="yard",
       chars=[c_char("mother-stand.png", 360, 1400, 0.82, False, "bob"), c_char("son-stand.png", 720, 1400, 0.82, True, "idle")],
       thought={"x": 540, "y": 740, "text": "গ্রামে ছোট একটা দোকান", "icon": "shop"})

set_ev(75, set="yard",
       chars=[c_char("father-sit-bench.png", 330, 1380, 0.82, False, "idle"),
              c_char("son-sit-bench.png", 560, 1380, 0.82, True, "bob"),
              c_char("mother-stand.png", 800, 1400, 0.82, True, "idle")],
       kinetic=["উঠানে বসে গল্প"])

set_ev(76, set="home-night",
       chars=[c_char("mother-stand.png", 540, 1400, 0.85, False, "bob")],
       kinetic=["পরিকল্পনার কথা বলেননি"], vignette=True)

# Cues 77-92: The Phone Call (সেই ফোন কল) & Return home
set_ev(77, set="vignette", chapter="সেই ফোন কল",
       insert={"type": "chapter_card_big", "title": "সেই ফোন কল", "sub": "গভীর রাত"}, vignette=True)

set_ev(78, set="office",
       insert={"type": "phone_screen", "caller": "প্রতিবেশী — গ্রাম", "sub": "রাত ২:০০টা"},
       sfx={"text": "ক্রিং ক্রিং!", "x": 540, "y": 840},
       chars=[c_char("son-phone.png", 540, 1420, 0.82, False, "tremble")], vignette=True)

set_ev(79, set="office",
       chars=[c_char("son-phone.png", 340, 1400, 0.85, False, "idle"), c_char("chacha-stand.png", 740, 1400, 0.85, True, "speak")],
       bubble={"speaker": "প্রতিবেশী", "text": "রাকিব তোর বাবা খুব অসুস্থ! তাড়াতাড়ি বাড়ি আয়।", "side": "right"}, vignette=True)

set_ev(80, set="office",
       chars=[c_char("son-chest.png", 540, 1400, 0.88, False, "tremble")],
       camera="push_in", kinetic=["রাকিবের বুকটা কেঁপে উঠল"], vignette=True)

set_ev(81, set="office",
       chars=[c_char("son-stand.png", 540, 1400, 0.85, False, "walk_in_right")],
       kinetic=["পরদিনই বাড়ি ফেরার ব্যবস্থা"])

set_ev(82, set="yard", chapter="গ্রামে ফেরা",
       chars=[c_char("son-stand.png", 250, 1400, 0.85, False, "walk_in_left"),
              c_char("chacha-stand.png", 620, 1400, 0.82, True, "idle"),
              c_char("child-stand.png", 840, 1400, 0.72, True, "idle")],
       kinetic=["বাড়ির সামনে মানুষের ভিড়"])

set_ev(83, set="home-day",
       chars=[c_char("father-stand.png", 440, 1180, 0.78, False, "lie_bed"),
              c_char("son-sit-ground.png", 760, 1410, 0.82, True, "tremble")],
       bed=True, camera="push_in")

set_ev(84, set="home-day",
       chars=[c_char("father-stand.png", 440, 1180, 0.78, False, "lie_bed"),
              c_char("son-sit-ground.png", 760, 1410, 0.82, True, "speak")],
       bed=True, bubble={"speaker": "রাকিব", "text": "বাবা, আমাকে মাফ করে দাও! আমি তোমাকে অনেক ভুল বুঝেছি।", "side": "right"})

set_ev(85, set="home-day",
       chars=[c_char("father-stand.png", 440, 1180, 0.78, False, "lie_bed"),
              c_char("son-sit-ground.png", 760, 1410, 0.82, True, "idle")],
       bed=True, kinetic=["ছেলের মাথায় হাত রাখলেন"])

set_ev(86, set="home-day",
       chars=[c_char("father-stand.png", 440, 1180, 0.78, False, "lie_bed"),
              c_char("son-sit-ground.png", 760, 1410, 0.82, True, "idle")],
       bed=True, bubble={"speaker": "বাবা", "text": "পাগল ছেলে...", "side": "left"})

set_ev(87, set="home-day",
       chars=[c_char("father-stand.png", 440, 1180, 0.78, False, "lie_bed"),
              c_char("son-sit-ground.png", 760, 1410, 0.82, True, "idle")],
       bed=True, bubble={"speaker": "বাবা", "text": "তুই বাড়ি এসেছিস এটাই আমার সবচেয়ে বড় পাওয়া।", "side": "left"})

set_ev(88, set="home-day",
       chars=[c_char("father-stand.png", 440, 1180, 0.78, False, "lie_bed"),
              c_char("mother-stand.png", 780, 1400, 0.82, True, "idle")],
       bed=True, bubble={"speaker": "বাবা", "text": "রহিমা, ওকে বাক্সটা দেখাস।", "side": "left"})

set_ev(89, set="home-day",
       chars=[c_char("mother-sit-ground.png", 360, 1410, 0.85, False, "bob"),
              c_char("son-stand.png", 720, 1400, 0.85, True, "idle")],
       prop={"type": "tin_box_open", "label": "পুরনো টিনের বাক্স"})

set_ev(90, set="vignette",
       insert={"type": "object_closeup", "obj": "bank_papers", "label": "ব্যাংকের কাগজ, রসিদ ও তারিখ"},
       vignette=True)

set_ev(91, set="vignette",
       insert={"type": "object_closeup", "obj": "envelope", "label": "আমার রাকিবের জন্য"},
       vignette=True, camera="push_in")

set_ev(92, set="home-night",
       chars=[c_char("son-chest.png", 540, 1400, 0.88, False, "tremble")],
       prop={"type": "letter_paper", "label": "বাবার চিঠি"}, vignette=True)

# Cues 93-103: Father's Letter (চিঠি)
letter_lines = [
    (93, "বাবা রাকিব, তুই যখন এই চিঠি পড়বি..."),
    (94, "জমিটুকু ছিল আমার বাবার দেওয়া শেষ স্মৃতি।"),
    (95, "ছেলে একদিন নিজের পায়ে দাঁড়াবে..."),
    (96, "তোর মা প্রতিটি টাকা জমিয়ে রেখেছে।"),
    (97, "সংসার চালিয়েছি নিজের কাজ করে।"),
    (98, "তোর পাঠানো টাকা কাজে আসেনি ভাবিস না।"),
    (99, "পুরনো ঋণ শোধ হয়েছে, বাকিটা তোর জন্য।"),
    (100, "চেয়েছিলাম তোর জীবনটা ভালো হোক।"),
    (101, "সারা জীবন বিদেশে কষ্ট করলে মানে নেই।"),
    (102, "একদিন বাড়ি ফিরে মায়ের পাশে ভাত খাস।"),
    (103, "আমার সঙ্গে উঠানে একটু বসিস। ইতি তোর বাবা।")
]
for cid, ltext in letter_lines:
    set_ev(cid, set="vignette",
           insert={"type": "letter_card", "title": "বাবার চিঠি", "line": ltext},
           chars=[c_char("father-stand.png", 260, 1440, 0.65, False, "idle")],
           vignette=True)

# Cues 104-119: Crying with Mother, Beef note, Father's grave, Village shop
set_ev(104, set="home-day",
       chars=[c_char("mother-stand.png", 360, 1400, 0.85, False, "idle"),
              c_char("son-sit-ground.png", 700, 1410, 0.85, True, "tremble")],
       camera="push_in", kinetic=["মায়ের পা জড়িয়ে ধরে কান্না"])

set_ev(105, set="home-day",
       chars=[c_char("mother-stand.png", 360, 1400, 0.85, False, "idle"),
              c_char("son-sit-ground.png", 700, 1410, 0.85, True, "speak")],
       bubble={"speaker": "রাকিব", "text": "মা!", "side": "right"})

set_ev(106, set="home-day",
       chars=[c_char("mother-stand.png", 360, 1400, 0.85, False, "idle"),
              c_char("son-sit-ground.png", 700, 1410, 0.85, True, "speak")],
       bubble={"speaker": "রাকিব", "text": "তুমি নিজের জন্য কিছু রাখোনি কেন?", "side": "right"})

set_ev(107, set="home-day",
       chars=[c_char("mother-stand.png", 360, 1400, 0.85, False, "speak"),
              c_char("son-sit-ground.png", 700, 1410, 0.85, True, "idle")],
       bubble={"speaker": "মা", "text": "বাবা, মা-বাবা কি কখনো সন্তানের কাছে কষ্টের হিসাব চায়?", "side": "left"})

set_ev(108, set="home-day",
       chars=[c_char("mother-stand.png", 360, 1400, 0.85, False, "speak"),
              c_char("son-sit-ground.png", 700, 1410, 0.85, True, "idle")],
       prop={"type": "small_note", "label": "রাকিবের পছন্দের রান্না"})

set_ev(109, set="vignette",
       insert={"type": "object_closeup", "obj": "note_beef", "label": "রাকিব ফিরলে গরুর মাংস রান্না করব"},
       vignette=True)

set_ev(110, set="home-day",
       chars=[c_char("son-chest.png", 360, 1400, 0.85, False, "tremble"),
              c_char("mother-stand.png", 720, 1400, 0.82, True, "bob")],
       camera="push_in")

set_ev(111, set="home-day",
       chars=[c_char("mother-stand.png", 540, 1400, 0.85, False, "bob")],
       kinetic=["আগের মতো শক্তি ছিল না"])

set_ev(112, set="office", chapter="কয়েক মাস পর — গ্রামের বাজার",
       chars=[c_char("son-stand.png", 540, 1400, 0.85, False, "bob")],
       prop={"type": "shop_sign", "label": "রাকিবের দোকান"})

set_ev(113, set="grave-day", chapter="প্রতিদিন সকালে",
       chars=[c_char("son-sit-ground.png", 540, 1410, 0.85, False, "bob")],
       kinetic=["বাবার কবরের পাশে"])

set_ev(114, set="yard",
       chars=[c_char("son-stand.png", 350, 1400, 0.85, False, "walk_in_left"),
              c_char("mother-sit-bench.png", 730, 1380, 0.82, True, "idle")],
       prop={"type": "medicine", "label": "মায়ের ওষুধ"})

set_ev(115, set="yard",
       chars=[c_char("mother-sit-bench.png", 350, 1380, 0.85, False, "speak"),
              c_char("son-stand.png", 730, 1400, 0.85, True, "idle")],
       bubble={"speaker": "মা", "text": "বাবা, তুই আবার বিদেশে যাবি না তো?", "side": "left"})

set_ev(116, set="yard",
       chars=[c_char("mother-sit-bench.png", 350, 1380, 0.85, False, "idle"),
              c_char("son-gesture.png", 730, 1400, 0.85, True, "speak")],
       bubble={"speaker": "রাকিব", "text": "না মা!", "side": "right"})

set_ev(117, set="yard",
       chars=[c_char("mother-sit-bench.png", 350, 1380, 0.85, False, "idle"),
              c_char("son-stand.png", 730, 1400, 0.85, True, "speak")],
       bubble={"speaker": "রাকিব", "text": "এবার তোমাদের পাশেই থাকব।", "side": "right"})

set_ev(118, set="yard",
       chars=[c_char("mother-sit-bench.png", 350, 1380, 0.85, False, "speak"),
              c_char("son-stand.png", 730, 1400, 0.85, True, "idle")],
       bubble={"speaker": "মা", "text": "তোর বাবা থাকলে আজ খুব খুশি হতো রে।", "side": "left"})

# Cues 119-127: Emotional Ending (Walk-away + Slow fade + সমাপ্ত)
set_ev(119, set="grave-dusk",
       chars=[c_char("son-sit-ground.png", 540, 1410, 0.85, False, "bob")],
       kinetic=["হারিয়ে যাওয়া সময় কেনা যায় না"], vignette=True)

set_ev(120, set="grave-dusk",
       chars=[c_char("son-stand.png", 540, 1400, 0.85, False, "bob")],
       kinetic=["একটা কথা মনে রেখো"], vignette=True)

set_ev(121, set="grave-dusk",
       chars=[c_char("son-stand.png", 540, 1400, 0.85, False, "bob")],
       kinetic=["ত্যাগের হিসাব চান না"], vignette=True)

set_ev(122, set="yard",
       chars=[c_char("mother-sit-bench.png", 350, 1380, 0.85, False, "idle"),
              c_char("son-stand.png", 720, 1400, 0.85, True, "speak")],
       bubble={"speaker": "রাকিব", "text": "মা খেয়েছ? বাবা শরীর কেমন আছে?", "side": "right"})

set_ev(123, set="grave-dusk",
       chars=[c_char("son-stand.png", 540, 1400, 0.85, False, "bob")],
       kinetic=["সবচেয়ে বড় সম্পদ টাকা নয়"], vignette=True)

set_ev(124, set="grave-dusk",
       chars=[c_char("son-stand.png", 540, 1400, 0.85, False, "walk_away")],
       kinetic=["একসঙ্গে থাকার সুযোগ"], vignette=True)

set_ev(125, set="grave-dusk",
       chars=[c_char("son-stand.png", 540, 1400, 0.85, False, "walk_away")],
       fadeOut=True, vignette=True)

set_ev(126, set="vignette",
       insert={"type": "end_card", "text": "সমাপ্ত"},
       vignette=True)

set_ev(127, set="vignette",
       insert={"type": "end_card", "text": "সমাপ্ত"},
       vignette=True)

storyboard = []
for c in cues:
    cid = c["id"]
    ev = events.get(cid, {"set": "yard", "chars": [c_char("son-stand.png", 540)]})
    storyboard.append({
        **c,
        **ev
    })

with open('build/storyboard.json', 'w', encoding='utf-8') as f:
    json.dump(storyboard, f, ensure_ascii=False, indent=2)

print(f"Storyboard generated with {len(storyboard)} cues. Missing: {[c['id'] for c in cues if c['id'] not in events]}")
