# Character Studio — নতুন ক্যারেক্টার বানানো ও সেভ করা

## একবার সেটআপ (নিজের কম্পিউটারে)
```
cd studio
npm install        # শুধু playwright লাগে (PNG export-এর জন্য)
npx playwright install chromium
node server.js     # http://localhost:8000/ খুলবে
```
ffmpeg/অন্য কিছু লাগে না।

## নতুন ক্যারেক্টার বানানো
1. http://localhost:8000/ (= characters.html) খোলো → নতুন ক্যারেক্টার যোগ করো: key (ছোট হাতের ইংরেজি/সংখ্যা/_ , যেমন `bulbul`), নাম (বাংলা), বর্ণনা (ইংরেজিতে, যেমন "woman with light skin in a red saree with a kolshi"), দরকারে রং।
2. চেহারা পছন্দ না হলে `Character Studio.html` (স্টুডিও) খুলে বদলাও — পছন্দ হলে সেই desc/রং library-তে বসাও।
3. **Save** চাপো → তিনটা জিনিস নিজে নিজে হয়:
   - `studio/characters.json`-এ নতুন ক্যারেক্টার সেভ
   - `remotion-app/public/assets/characters/bulbul-stand.png`, `-sit`, `-mat`, `-stand-sad` … transparent PNG তৈরি
   - `ASSET-MAP-STUDIO.md` আপডেট
4. পরের ভিডিওতে SKILL + `assets/` + `ASSET-MAP-STUDIO.md` AI-কে দিলেই নতুন ক্যারেক্টার ব্যবহার হবে।

Save বাটন ধূসর থাকলে বুঝবে `node server.js` চলছে না (শুধু ফাইল খুলেছ)।
