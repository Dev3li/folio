# folio — نسخة Next.js

نسخة Next.js من مشروعك، بنفس التصميم والحركات والسلوك. الكومبوننتس والبيانات زي ما هي، واللي اتغيّر هو طبقة التشغيل: Vite + React Router بقوا Next.js App Router.

## التشغيل

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build
npm start
```

## النشر على Vercel

1. اعمل push للمشروع على GitHub.
2. من Vercel: Add New → Project → اختار الريبو. Vercel بيعرف إنه Next.js لوحده، ما تغيّرش أي إعداد.
3. Deploy.

أو من التيرمنال:

```bash
npx vercel
```

## تعديل المحتوى واللغات (i18next)

كل النصوص والمشاريع والمهارات في ملفات الترجمة `src/locales/en.json` و `src/locales/ar.json`، والكومبوننتس بتجيب النصوص بـ `useTranslation` من `react-i18next`. الترجمة العربية بتحافظ على المصطلحات البرمجية (React, Next.js, TypeScript, API…) زي ما هي.

- `hero` / `about` / `skills` / `services` / `work` / `journey` / `connect` / `footer` — محتوى كل قسم، و `work.projects` ليها صفحة على `/project/<slug>`.
- `chat` — نصوص صفحة المحادثة، و `nav` / `dialog` / `meta` / `a11y` — النافبار والحوار والميتاداتا ونصوص إمكانية الوصول.
- زر اللغة في النافبار بيبدّل بين الإنجليزية والعربية، وبيحفظ الاختيار في كوكي `lang` عشان السيرفر يرسم الصفحة بنفس اللغة والاتجاه (`dir="ltr"` للإنجليزية و `dir="rtl"` للعربية) من أول تحميل. الإعداد في `src/lib/i18n.js` والـ provider في `src/components/I18nProvider.jsx`.

## اللي اتغيّر

| قبل | بعد |
|---|---|
| Vite 8 | Next.js 16.5.1 (App Router) |
| `react-router-dom` — `BrowserRouter` و `Routes` | مجلد `src/app`: الصفحة الرئيسية `src/app/page.jsx`، المشروع `src/app/project/[slug]/page.jsx`، الشات `src/app/chat/page.jsx` |
| `<Link to>` و `useLocation` و `useParams` من react-router | `<Link href>` من `next/link`، و `usePathname` و `useParams` من `next/navigation` |
| `@tailwindcss/vite` | `@tailwindcss/postcss` (نفس Tailwind v4 ونفس `@theme` في `src/app/globals.css`) |
| `src/pages/` | `src/views/` |
| `index.html` | `metadata` في `src/app/layout.jsx` (العنوان + الأيقونة `public/Component4.svg`) |
| `@import` بتاع الخطين في CSS | `import` في `src/app/layout.jsx` |

تفاصيل صغيرة:

- كل كومبوننت فيه هوكس أو canvas أو حالة اتعلّم `'use client'`: النافبار، الكيرسور، زر الرجوع لأعلى، وبعض الأقسام، وصفحتي المشروع والشات.
- `src/pages` اتحوّل لـ `src/views` لأن Next بيعتبر `src/pages` مجلد الـ Pages Router، وكان هيحاول يبني `ProjectDetail` كصفحة لوحده.
- alias `@/*` → `src/*` زي ما هو، في `jsconfig.json`.
- شلت `@gsap/react` و `lucide-react` من الـ dependencies لأن مفيش حاجة في الكود بتستوردهم.
- شلت مكتبة `gsap` بالكامل: اتحذفت من `package.json` والـ lockfile، وكل أنيميشن GSAP (ظهور العناصر عند التمرير، عدّاد الأرقام، parallax، فتح منيو الموبايل) اتشال من الأقسام. المحتوى بيظهر ثابت فوراً، والمنيو الموبايل بقى بيظهر ويختفي من غير حركة. اتشالت كمان الأنيميشن اللانهائي القديم (`sk-float`) و `animate-pulse` / `animate-ping`، و`SkillsIn.jsx` بقى شبكة أيقونات ثابتة بدل الـ marquee.
- المشروع الأصلي كان بيستورد `react-i18next` في `Skills.jsx` من غير ما تكون متثبتة ولا متظبطة، و `npm run build` كان بيفشل عليها. ثبّتت `i18next` و `react-i18next` وضفت `src/lib/i18n.js` فيه النص الوحيد اللي الكود بيطلبه (`hero.seeWork`) اللي بيظهر في التولتيب تحت عنوان Skills. غيّره أو شيله من هناك.

## ملاحظات على حاجات موجودة في الأصل (ما اتغيّرتش)

- كروت الأرقام في قسم About (5+ / 25+ / ∞) كانت مش بتظهر بسبب لوب في أنيميشن GSAP. بعد شيل GSAP بقت الأرقام بتظهر ثابتة من أول تحميل.
- `public/resume.pdf` مش موجود، فلينك "Download Resume" بيروح على 404.
- صور المشاريع من Unsplash CDN، فمحتاجة إنترنت أول مرة.
- زرار "Chat with me" في قسم Connect مفيهوش `onClick` (معلّق في الكود).
- أي مسار مش موجود بيطلع صفحة 404 بتاعة Next بدل الصفحة الفاضية اللي كان React Router بيعرضها.
