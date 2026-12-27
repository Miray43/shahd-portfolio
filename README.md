# Shahd Babalghaith — Portfolio · ملف أعمال شهد بابلغيث

An interactive Arabic (RTL) portfolio website: a WebGL night-sky background, a draggable physics-based ID badge, achievement cards with a detail view, an experience page, a certificates stage and a contact page.

موقع ملف أعمال تفاعلي بالعربية (من اليمين لليسار): خلفية سماء بـ WebGL، وبطاقة هوية معلّقة تُسحب بالفيزياء، وبطاقات إنجازات، وصفحة خبرات، ومسرح شهادات، وصفحة تواصل.

**Designed and developed by [Mira Alharbi](https://github.com/Miray43)** for Shahd Babalghaith.
**تصميم وتطوير [ميرا الحربي](https://github.com/Miray43)** لصالح شهد بابلغيث.

> Contact details in `src/data.ts` are placeholders in this public version.
> بيانات التواصل في `src/data.ts` مؤقتة في هذه النسخة العلنية.

## Stack · التقنيات

TypeScript · React 19 · GLSL (WebGL background shader) · SCSS · esbuild · single-file build

## Project structure · هيكل المشروع

- `src/data.ts` — all texts and images (edit here) · كل النصوص والصور
- `src/index.html` — HTML shell · صفحة HTML الأساسية
- `src/styles/main.scss` — styling · التصميم
- `src/shaders/sky.frag` — night-sky background shader · خلفية النجوم والضوء
- `src/Lanyard.tsx` — badge physics · فيزياء البطاقة
- `src/Certificates.tsx` — certificates stage (drag) · مسرح الشهادات
- `src/Experience.tsx` — experience cards · بطاقات الخبرات
- `src/Contact.tsx` — contact page · التواصل

## Run · التشغيل

```bash
npm install
npm run build   # output: dist/index.html (one self-contained file)
```

The site deploys to GitHub Pages automatically on every push to `main` (Settings → Pages → Source: **GitHub Actions**).
