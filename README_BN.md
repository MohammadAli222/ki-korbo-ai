# কী করবো? — বাংলা AI সিদ্ধান্ত সহায়ক (MVP)

## এই সংস্করণে
- মোবাইল-ফ্রেন্ডলি বাংলা UI
- সমস্যা লিখে AI বিশ্লেষণ
- ৩টি সম্ভাব্য সিদ্ধান্ত, সুবিধা-অসুবিধা, ঝুঁকি ও কর্মপরিকল্পনা
- Cloudflare Worker ব্যাকএন্ডে Gemini API কল
- API Key ফ্রন্টএন্ডে প্রকাশ পায় না
- সাধারণ ইনপুট যাচাই ও দৈনিক IP-ভিত্তিক সীমা (বেসিক)

## দরকার হবে
- GitHub অ্যাকাউন্ট
- Cloudflare অ্যাকাউন্ট
- Google AI Studio থেকে Gemini API key
- মোবাইল Chrome

## ১) GitHub-এ আপলোড
এই ZIP আনজিপ করে ফাইলগুলো GitHub-এর নতুন repository-তে আপলোড করো।
Repository-র নাম রাখতে পারো `ki-korbo-ai`.

## ২) Gemini API Key
Google AI Studio-তে API key তৈরি করো। কী-টি কখনো `src/` ফোল্ডারে বা public GitHub কোডে বসাবে না।

## ৩) Worker ব্যাকএন্ড প্রকাশ
Cloudflare Dashboard → Workers & Pages → Create → Worker.
Worker-এর নাম `ki-korbo-api` রাখো।
`worker/src/index.js` ফাইলের কোড Worker editor-এ বসিয়ে Deploy করো।

Deploy করার পরে Worker → Settings → Variables and Secrets:
- Secret: `GEMINI_API_KEY` = তোমার API key
- Variable: `GEMINI_MODEL` = `gemini-2.5-flash` (মডেল/উপলভ্যতা পরিবর্তিত হতে পারে)
তারপর Save/Deploy.

Worker URL হবে যেমন:
`https://ki-korbo-api.<তোমার-account>.workers.dev`

## ৪) Frontend প্রকাশ
Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
GitHub repository নির্বাচন করো।
Build command: `npm run build`
Build output directory: `dist`

Deploy হলে সাইটের URL পাবে।

## ৫) Worker URL বসানো
GitHub repository-তে `src/config.ts` খুলে:
`API_BASE_URL`-এর মান তোমার Worker URL দিয়ে বদলাও।
Commit করলে Cloudflare Pages আবার build/deploy করবে।

## ৬) লোকাল/ব্রাউজার পরীক্ষা
- খালি সমস্যা দিলে যেন সতর্ক করে
- বাংলায় সমস্যা লিখে বিশ্লেষণ করো
- API key ভুল হলে পরিষ্কার error দেখায়
- Worker URL সঠিক কি না পরীক্ষা করো

## নিরাপত্তা নোট
এই MVP-তে IP-ভিত্তিক সীমা একটি সাধারণ বাধা, পূর্ণাঙ্গ abuse protection নয়। Production-এ Cloudflare Rate Limiting/WAF, Turnstile, logging/monitoring এবং Supabase Auth যুক্ত করা উচিত।
এই সাইট চিকিৎসা, আইন, বিনিয়োগ বা জরুরি নিরাপত্তার সিদ্ধান্তে পেশাদারের বিকল্প নয়।
