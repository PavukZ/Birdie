const BIRDS = window.BIRDS || [];
const AUTHORS = window.AUTHORS || {};
const MY_EMAIL = "pauk.birdie@yandex.ru";
let currentAudio = new Audio();
currentAudio.preload = 'none';
let toastTimeout = null;

const DECORATIONS = {
    'BIRDS': [
        `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23d4a373"/><stop offset="100%" stop-color="%23a0522d"/></linearGradient></defs><path d="M80 15 C 50 5, 20 40, 15 70 L 40 55 C 60 40, 75 25, 80 15 Z" fill="url(%23g1)"/><path d="M80 15 L 15 70" stroke="%236b4423" stroke-width="2"/></svg>`,
        `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23ffffff"/><stop offset="100%" stop-color="%23808080"/></linearGradient></defs><path d="M80 15 C 50 5, 20 40, 15 70 L 40 55 C 60 40, 75 25, 80 15 Z" fill="url(%23g2)"/><path d="M80 15 L 15 70" stroke="%23aaaaaa" stroke-width="2"/></svg>`
    ],
    'MAMMALS': [
        `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><ellipse cx="50" cy="58" rx="22" ry="18" fill="%23c89b6a"/><circle cx="28" cy="36" r="9" fill="%23c89b6a"/><circle cx="42" cy="28" r="9" fill="%23c89b6a"/><circle cx="58" cy="28" r="9" fill="%23c89b6a"/><circle cx="72" cy="36" r="9" fill="%23c89b6a"/><ellipse cx="50" cy="66" rx="10" ry="7" fill="%23e0b685"/></svg>`,
        `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><ellipse cx="50" cy="58" rx="22" ry="18" fill="%238b5e3c"/><circle cx="28" cy="36" r="9" fill="%238b5e3c"/><circle cx="42" cy="28" r="9" fill="%238b5e3c"/><circle cx="58" cy="28" r="9" fill="%238b5e3c"/><circle cx="72" cy="36" r="9" fill="%238b5e3c"/><ellipse cx="50" cy="66" rx="10" ry="7" fill="%23a8734a"/></svg>`
    ],
    'FISH': [
        `data:image/svg+xml;utf8,<svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="koiRedBody" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23ffffff"/><stop offset="100%" stop-color="%23e5e7eb"/></linearGradient></defs><path d="M20 30 C 30 14, 60 14, 76 30 C 60 46, 30 46, 20 30 Z" fill="url(%23koiRedBody)"/><path d="M20 30 L6 18 L6 42 Z" fill="%23f3f4f6"/><ellipse cx="48" cy="26" rx="9" ry="6" fill="%23ef4444"/><ellipse cx="62" cy="34" rx="7" ry="5" fill="%23ef4444"/><ellipse cx="36" cy="34" rx="6" ry="4" fill="%23dc2626"/><circle cx="72" cy="27" r="2.5" fill="%231e293b"/><path d="M58 30 Q64 34 58 38" stroke="%239ca3af" stroke-width="1" fill="none" opacity="0.6"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="koiGoldBody" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23fde68a"/><stop offset="100%" stop-color="%23d97706"/></linearGradient></defs><path d="M20 30 C 30 14, 60 14, 76 30 C 60 46, 30 46, 20 30 Z" fill="url(%23koiGoldBody)"/><path d="M20 30 L6 18 L6 42 Z" fill="%23fbbf24"/><ellipse cx="50" cy="28" rx="8" ry="5" fill="%23f97316" opacity="0.55"/><ellipse cx="38" cy="34" rx="6" ry="4" fill="%23f59e0b" opacity="0.6"/><circle cx="72" cy="27" r="2.5" fill="%231e293b"/><path d="M58 30 Q64 34 58 38" stroke="%23b45309" stroke-width="1" fill="none" opacity="0.5"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="koiOrangeBody" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23fed7aa"/><stop offset="100%" stop-color="%23ea580c"/></linearGradient></defs><path d="M20 30 C 30 14, 60 14, 76 30 C 60 46, 30 46, 20 30 Z" fill="url(%23koiOrangeBody)"/><path d="M20 30 L6 18 L6 42 Z" fill="%23fb923c"/><ellipse cx="48" cy="26" rx="8" ry="5" fill="%23dc2626" opacity="0.5"/><ellipse cx="62" cy="34" rx="6" ry="4" fill="%23f97316" opacity="0.6"/><circle cx="72" cy="27" r="2.5" fill="%231e293b"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="koiShowaBody" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23ffffff"/><stop offset="100%" stop-color="%23d1d5db"/></linearGradient></defs><path d="M20 30 C 30 14, 60 14, 76 30 C 60 46, 30 46, 20 30 Z" fill="url(%23koiShowaBody)"/><path d="M20 30 L6 18 L6 42 Z" fill="%23e5e7eb"/><ellipse cx="44" cy="24" rx="8" ry="5" fill="%231f2937"/><ellipse cx="60" cy="32" rx="7" ry="5" fill="%23ef4444"/><ellipse cx="36" cy="36" rx="6" ry="4" fill="%23dc2626"/><ellipse cx="68" cy="24" rx="5" ry="4" fill="%23111827"/><circle cx="72" cy="27" r="2.5" fill="%230f172a"/><path d="M58 30 Q64 34 58 38" stroke="%236b7280" stroke-width="1" fill="none" opacity="0.6"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="koiShiroBody" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23ffffff"/><stop offset="100%" stop-color="%23cbd5e1"/></linearGradient></defs><path d="M20 30 C 30 14, 60 14, 76 30 C 60 46, 30 46, 20 30 Z" fill="url(%23koiShiroBody)"/><path d="M20 30 L6 18 L6 42 Z" fill="%23e2e8f0"/><ellipse cx="46" cy="26" rx="9" ry="6" fill="%231f2937"/><ellipse cx="62" cy="34" rx="7" ry="5" fill="%23111827"/><ellipse cx="36" cy="34" rx="5" ry="4" fill="%23374151"/><circle cx="72" cy="27" r="2.5" fill="%230f172a"/><path d="M58 30 Q64 34 58 38" stroke="%236b7280" stroke-width="1" fill="none" opacity="0.6"/></svg>`
    ],
    'LEAVES_TREES': [
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="leafG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%2386efac"/><stop offset="100%" stop-color="%2315803d"/></linearGradient></defs><path d="M30 6 Q52 24 50 52 Q44 70 30 76 Q16 70 10 52 Q8 24 30 6 Z" fill="url(%23leafG)"/><path d="M30 10 L30 74" stroke="%23166534" stroke-width="1.2"/><path d="M30 24 L20 30 M30 38 L18 44 M30 52 L20 58 M30 64 L24 68" stroke="%23166534" stroke-width="0.7" opacity="0.6"/><path d="M30 24 L40 30 M30 38 L42 44 M30 52 L40 58 M30 64 L36 68" stroke="%23166534" stroke-width="0.7" opacity="0.6"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="leafL" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23d9f99d"/><stop offset="100%" stop-color="%2365a30d"/></linearGradient></defs><path d="M30 6 Q52 24 50 52 Q44 70 30 76 Q16 70 10 52 Q8 24 30 6 Z" fill="url(%23leafL)"/><path d="M30 10 L30 74" stroke="%233f6212" stroke-width="1.2"/><path d="M30 24 L20 30 M30 38 L18 44 M30 52 L20 58 M30 64 L24 68" stroke="%233f6212" stroke-width="0.7" opacity="0.5"/><path d="M30 24 L40 30 M30 38 L42 44 M30 52 L40 58 M30 64 L36 68" stroke="%233f6212" stroke-width="0.7" opacity="0.5"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="leafY" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23fef08a"/><stop offset="100%" stop-color="%23ca8a04"/></linearGradient></defs><path d="M30 6 Q52 24 50 52 Q44 70 30 76 Q16 70 10 52 Q8 24 30 6 Z" fill="url(%23leafY)"/><path d="M30 10 L30 74" stroke="%23854d0e" stroke-width="1.2"/><path d="M30 24 L20 30 M30 38 L18 44 M30 52 L20 58 M30 64 L24 68" stroke="%23854d0e" stroke-width="0.7" opacity="0.5"/><path d="M30 24 L40 30 M30 38 L42 44 M30 52 L40 58 M30 64 L36 68" stroke="%23854d0e" stroke-width="0.7" opacity="0.5"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="leafO" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23fdba74"/><stop offset="100%" stop-color="%23c2410c"/></linearGradient></defs><path d="M30 4 L38 18 L48 14 L44 28 L56 32 L46 42 L52 54 L38 50 L36 66 L30 76 L24 66 L22 50 L8 54 L14 42 L4 32 L16 28 L12 14 L22 18 Z" fill="url(%23leafO)"/><path d="M30 12 L30 74" stroke="%237c2d12" stroke-width="1"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="leafR" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23fca5a5"/><stop offset="100%" stop-color="%23991b1b"/></linearGradient></defs><path d="M30 6 Q50 26 46 54 Q40 72 30 76 Q20 72 14 54 Q10 26 30 6 Z" fill="url(%23leafR)"/><path d="M30 10 L30 74" stroke="%237f1d1d" stroke-width="1.2"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="leafC" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23dc2626"/><stop offset="100%" stop-color="%23450a0a"/></linearGradient></defs><path d="M30 6 Q50 26 46 54 Q40 72 30 76 Q20 72 14 54 Q10 26 30 6 Z" fill="url(%23leafC)"/><path d="M30 10 L30 74" stroke="%23450a0a" stroke-width="1.2"/></svg>`
    ],
    'LEAVES_OTHER': [
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 100" xmlns="http://www.w3.org/2000/svg"><path d="M30 4 L30 96" stroke="%2315803d" stroke-width="1.5"/><g fill="%2322c55e"><path d="M30 14 L16 20 L30 22 Z"/><path d="M30 14 L44 20 L30 22 Z"/><path d="M30 28 L14 34 L30 36 Z"/><path d="M30 28 L46 34 L30 36 Z"/><path d="M30 42 L14 48 L30 50 Z"/><path d="M30 42 L46 48 L30 50 Z"/><path d="M30 56 L16 62 L30 64 Z"/><path d="M30 56 L44 62 L30 64 Z"/><path d="M30 70 L18 76 L30 78 Z"/><path d="M30 70 L42 76 L30 78 Z"/><path d="M30 84 L22 90 L30 92 Z"/><path d="M30 84 L38 90 L30 92 Z"/></g></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 100" xmlns="http://www.w3.org/2000/svg"><path d="M30 4 L30 96" stroke="%23a16207" stroke-width="1.5"/><g fill="%23eab308"><path d="M30 14 L16 20 L30 22 Z"/><path d="M30 14 L44 20 L30 22 Z"/><path d="M30 28 L14 34 L30 36 Z"/><path d="M30 28 L46 34 L30 36 Z"/><path d="M30 42 L14 48 L30 50 Z"/><path d="M30 42 L46 48 L30 50 Z"/><path d="M30 56 L16 62 L30 64 Z"/><path d="M30 56 L44 62 L30 64 Z"/><path d="M30 70 L18 76 L30 78 Z"/><path d="M30 70 L42 76 L30 78 Z"/><path d="M30 84 L22 90 L30 92 Z"/><path d="M30 84 L38 90 L30 92 Z"/></g></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="oak" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23f59e0b"/><stop offset="100%" stop-color="%2392400e"/></linearGradient></defs><path d="M30 5 Q42 12 40 20 Q50 22 46 32 Q56 36 50 46 Q58 54 48 60 Q52 70 40 72 Q34 78 30 76 Q26 78 20 72 Q8 70 12 60 Q2 54 10 46 Q4 36 14 32 Q10 22 20 20 Q18 12 30 5 Z" fill="url(%23oak)"/><path d="M30 10 L30 74" stroke="%237c2d12" stroke-width="1.2"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="oakB" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23b45309"/><stop offset="100%" stop-color="%23451a03"/></linearGradient></defs><path d="M30 5 Q42 12 40 20 Q50 22 46 32 Q56 36 50 46 Q58 54 48 60 Q52 70 40 72 Q34 78 30 76 Q26 78 20 72 Q8 70 12 60 Q2 54 10 46 Q4 36 14 32 Q10 22 20 20 Q18 12 30 5 Z" fill="url(%23oakB)"/><path d="M30 10 L30 74" stroke="%23451a03" stroke-width="1.2"/></svg>`
    ],
    'FLOWERS': [
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="flowerPink" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="%23fbcfe8"/><stop offset="100%" stop-color="%23ec4899"/></radialGradient></defs><circle cx="30" cy="18" r="10" fill="url(%23flowerPink)"/><circle cx="42" cy="30" r="10" fill="url(%23flowerPink)"/><circle cx="30" cy="42" r="10" fill="url(%23flowerPink)"/><circle cx="18" cy="30" r="10" fill="url(%23flowerPink)"/><circle cx="30" cy="30" r="6" fill="%23fbbf24"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="lotus" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23fce7f3"/><stop offset="100%" stop-color="%23db2777"/></linearGradient></defs><path d="M30 50 Q14 40 12 24 Q22 30 30 36 Z" fill="url(%23lotus)"/><path d="M30 50 Q46 40 48 24 Q38 30 30 36 Z" fill="url(%23lotus)"/><path d="M30 50 Q20 34 22 16 Q28 26 30 34 Z" fill="url(%23lotus)"/><path d="M30 50 Q40 34 38 16 Q32 26 30 34 Z" fill="url(%23lotus)"/><path d="M30 50 Q30 30 30 12 Q34 30 30 50 Z" fill="%23fbcfe8"/><circle cx="30" cy="46" r="4" fill="%23fbbf24"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="sakura" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="%23fdf2f8"/><stop offset="100%" stop-color="%23f9a8d4"/></radialGradient></defs><g fill="url(%23sakura)"><ellipse cx="30" cy="14" rx="6" ry="10"/><ellipse cx="44" cy="24" rx="10" ry="6" transform="rotate(36 44 24)"/><ellipse cx="44" cy="40" rx="10" ry="6" transform="rotate(-36 44 40)"/><ellipse cx="16" cy="40" rx="10" ry="6" transform="rotate(36 16 40)"/><ellipse cx="16" cy="24" rx="10" ry="6" transform="rotate(-36 16 24)"/></g><circle cx="30" cy="30" r="4" fill="%23f472b6"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="rose" cx="45%" cy="40%" r="60%"><stop offset="0%" stop-color="%23fda4af"/><stop offset="100%" stop-color="%239f1239"/></radialGradient></defs><circle cx="30" cy="30" r="22" fill="url(%23rose)"/><path d="M30 14 Q40 22 36 30 Q44 38 34 44 Q26 50 20 42 Q12 34 20 26 Q24 18 30 14 Z" fill="none" stroke="%237f1d1d" stroke-width="1.2" opacity="0.6"/><path d="M30 22 Q34 26 32 30 Q36 34 30 36 Q24 36 26 30 Q26 26 30 22 Z" fill="%23fb7185"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="flowerW" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23ffffff"/><stop offset="100%" stop-color="%23e5e7eb"/></linearGradient></defs><g fill="url(%23flowerW)"><ellipse cx="30" cy="12" rx="5" ry="10"/><ellipse cx="46" cy="22" rx="10" ry="5" transform="rotate(30 46 22)"/><ellipse cx="46" cy="38" rx="10" ry="5" transform="rotate(-30 46 38)"/><ellipse cx="14" cy="38" rx="10" ry="5" transform="rotate(30 14 38)"/><ellipse cx="14" cy="22" rx="10" ry="5" transform="rotate(-30 14 22)"/></g><circle cx="30" cy="30" r="6" fill="%23fbbf24"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="flowerY" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="%23fef08a"/><stop offset="100%" stop-color="%23eab308"/></radialGradient></defs><g fill="url(%23flowerY)"><ellipse cx="30" cy="12" rx="5" ry="10"/><ellipse cx="46" cy="22" rx="10" ry="5" transform="rotate(30 46 22)"/><ellipse cx="46" cy="38" rx="10" ry="5" transform="rotate(-30 46 38)"/><ellipse cx="14" cy="38" rx="10" ry="5" transform="rotate(30 14 38)"/><ellipse cx="14" cy="22" rx="10" ry="5" transform="rotate(-30 14 22)"/></g><circle cx="30" cy="30" r="6" fill="%23d97706"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="flowerV" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="%23e9d5ff"/><stop offset="100%" stop-color="%237e22ce"/></radialGradient></defs><g fill="url(%23flowerV)"><ellipse cx="30" cy="12" rx="5" ry="10"/><ellipse cx="46" cy="22" rx="10" ry="5" transform="rotate(30 46 22)"/><ellipse cx="46" cy="38" rx="10" ry="5" transform="rotate(-30 46 38)"/><ellipse cx="14" cy="38" rx="10" ry="5" transform="rotate(30 14 38)"/><ellipse cx="14" cy="22" rx="10" ry="5" transform="rotate(-30 14 22)"/></g><circle cx="30" cy="30" r="6" fill="%23fbbf24"/></svg>`
    ],
    'PETALS': [
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="petPink" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23fdf2f8"/><stop offset="100%" stop-color="%23f472b6"/></linearGradient></defs><path d="M18 20 Q26 12 30 20 Q26 28 18 20 Z" fill="url(%23petPink)"/><path d="M36 14 Q46 18 42 26 Q34 24 36 14 Z" fill="url(%23petPink)" opacity="0.85"/><path d="M40 36 Q48 42 42 48 Q36 42 40 36 Z" fill="url(%23petPink)" opacity="0.75"/><path d="M16 40 Q24 48 18 52 Q12 46 16 40 Z" fill="url(%23petPink)" opacity="0.8"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="petLotus" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23fff1f2"/><stop offset="100%" stop-color="%23f472b6"/></linearGradient></defs><path d="M20 16 Q28 10 30 18 Q24 24 20 16 Z" fill="url(%23petLotus)"/><path d="M38 20 Q46 24 40 32 Q34 28 38 20 Z" fill="url(%23petLotus)" opacity="0.85"/><path d="M34 40 Q42 46 36 52 Q30 46 34 40 Z" fill="url(%23petLotus)" opacity="0.75"/><path d="M18 36 Q24 44 18 48 Q12 42 18 36 Z" fill="url(%23petLotus)" opacity="0.8"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="petSakura" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23ffffff"/><stop offset="100%" stop-color="%23f9a8d4"/></linearGradient></defs><path d="M16 18 Q24 12 28 20 Q22 26 16 18 Z" fill="url(%23petSakura)"/><path d="M36 14 Q44 18 40 26 Q32 22 36 14 Z" fill="url(%23petSakura)" opacity="0.9"/><path d="M42 34 Q48 40 42 46 Q36 40 42 34 Z" fill="url(%23petSakura)" opacity="0.85"/><path d="M20 40 Q26 48 20 52 Q14 46 20 40 Z" fill="url(%23petSakura)" opacity="0.9"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="petRose" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23fecdd3"/><stop offset="100%" stop-color="%23be123c"/></linearGradient></defs><path d="M18 20 Q26 14 30 22 Q24 28 18 20 Z" fill="url(%23petRose)"/><path d="M38 16 Q46 20 42 28 Q34 24 38 16 Z" fill="url(%23petRose)" opacity="0.85"/><path d="M42 38 Q48 44 42 50 Q36 44 42 38 Z" fill="url(%23petRose)" opacity="0.8"/><path d="M18 40 Q24 48 18 52 Q12 46 18 40 Z" fill="url(%23petRose)" opacity="0.85"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="petWhite" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23ffffff"/><stop offset="100%" stop-color="%23d1d5db"/></linearGradient></defs><path d="M18 18 Q26 12 30 20 Q24 26 18 18 Z" fill="url(%23petWhite)"/><path d="M38 14 Q46 18 42 26 Q34 22 38 14 Z" fill="url(%23petWhite)" opacity="0.9"/><path d="M42 36 Q48 42 42 48 Q36 42 42 36 Z" fill="url(%23petWhite)" opacity="0.85"/><path d="M18 40 Q24 48 18 52 Q12 46 18 40 Z" fill="url(%23petWhite)" opacity="0.9"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="petYellow" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23fef9c3"/><stop offset="100%" stop-color="%23eab308"/></linearGradient></defs><path d="M18 18 Q26 12 30 20 Q24 26 18 18 Z" fill="url(%23petYellow)"/><path d="M38 14 Q46 18 42 26 Q34 22 38 14 Z" fill="url(%23petYellow)" opacity="0.9"/><path d="M42 36 Q48 42 42 48 Q36 42 42 36 Z" fill="url(%23petYellow)" opacity="0.85"/><path d="M18 40 Q24 48 18 52 Q12 46 18 40 Z" fill="url(%23petYellow)" opacity="0.9"/></svg>`,
        `data:image/svg+xml;utf8,<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="petViolet" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23f3e8ff"/><stop offset="100%" stop-color="%238b5cf6"/></linearGradient></defs><path d="M18 18 Q26 12 30 20 Q24 26 18 18 Z" fill="url(%23petViolet)"/><path d="M38 14 Q46 18 42 26 Q34 22 38 14 Z" fill="url(%23petViolet)" opacity="0.9"/><path d="M42 36 Q48 42 42 48 Q36 42 42 36 Z" fill="url(%23petViolet)" opacity="0.85"/><path d="M18 40 Q24 48 18 52 Q12 46 18 40 Z" fill="url(%23petViolet)" opacity="0.9"/></svg>`
    ]
};

const PARTICLE_GROUP_BY_CATEGORY = {
    'BIRDS': 'BIRDS',
    'MAMMALS': 'MAMMALS',
    'FISH': 'FISH',
    'TREES': 'LEAVES_TREES',
    'PLANTS': 'FLOWERS'
};

const PIG_SVG = `
<svg class="pig-svg" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <defs>
        <radialGradient id="pigFace" cx="35%" cy="28%" r="80%">
            <stop offset="0%" stop-color="#ffd6e6"/>
            <stop offset="45%" stop-color="#ff9cc2"/>
            <stop offset="100%" stop-color="#ff5c99"/>
        </radialGradient>
        <linearGradient id="pigEar" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffb3d1"/>
            <stop offset="100%" stop-color="#ff6fa5"/>
        </linearGradient>
        <radialGradient id="pigSnout" cx="45%" cy="35%" r="70%">
            <stop offset="0%" stop-color="#ffc2d9"/>
            <stop offset="70%" stop-color="#ff6f9f"/>
            <stop offset="100%" stop-color="#e8437a"/>
        </radialGradient>
    </defs>
    <path d="M22 34 L14 12 Q13 8 18 10 L38 22 Z" fill="url(#pigEar)" stroke="#273c8f" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M78 34 L86 12 Q87 8 82 10 L62 22 Z" fill="url(#pigEar)" stroke="#273c8f" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M24 30 L19 17 L33 24 Z" fill="#e8437a" opacity=".45"/>
    <path d="M76 30 L81 17 L67 24 Z" fill="#e8437a" opacity=".45"/>
    <path d="M50 18 C72 18 86 34 86 55 C86 76 70 90 50 90 C30 90 14 76 14 55 C14 34 28 18 50 18 Z" fill="url(#pigFace)" stroke="#273c8f" stroke-width="4"/>
    <ellipse cx="35" cy="34" rx="9" ry="5" fill="#fff" opacity=".55" transform="rotate(-25 35 34)"/>
    <ellipse cx="68" cy="70" rx="7" ry="4" fill="#fff" opacity=".25" transform="rotate(20 68 70)"/>
    <circle cx="35" cy="48" r="5.5" fill="#1b2559"/>
    <circle cx="65" cy="48" r="5.5" fill="#1b2559"/>
    <circle cx="36.8" cy="46" r="1.8" fill="#fff"/>
    <circle cx="66.8" cy="46" r="1.8" fill="#fff"/>
    <ellipse cx="50" cy="66" rx="18" ry="13" fill="url(#pigSnout)" stroke="#b92b62" stroke-width="2"/>
    <ellipse cx="50" cy="64" rx="12" ry="6" fill="#fff" opacity=".18"/>
    <ellipse cx="43" cy="67" rx="3" ry="4.5" fill="#5b1238"/>
    <ellipse cx="57" cy="67" rx="3" ry="4.5" fill="#5b1238"/>
    <path d="M38 82 Q50 89 62 82" fill="none" stroke="#273c8f" stroke-width="3.2" stroke-linecap="round"/>
</svg>`;

const CHICKEN_SVG = `
<svg class="chicken-svg" viewBox="0 0 100 118" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <defs>
        <radialGradient id="chickBody" cx="40%" cy="30%" r="80%">
            <stop offset="0%" stop-color="#fff6c2"/>
            <stop offset="45%" stop-color="#fcd34d"/>
            <stop offset="100%" stop-color="#e08a00"/>
        </radialGradient>
        <radialGradient id="chickHead" cx="45%" cy="35%" r="75%">
            <stop offset="0%" stop-color="#fffbe0"/>
            <stop offset="55%" stop-color="#fde047"/>
            <stop offset="100%" stop-color="#eab308"/>
        </radialGradient>
        <linearGradient id="chickBeak" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fed7aa"/>
            <stop offset="100%" stop-color="#ea580c"/>
        </linearGradient>
    </defs>
    <path d="M38 98 L36 111 M36 111 L30 114 M36 111 L40 115 M36 111 L42 110" stroke="#c2410c" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M62 98 L64 111 M64 111 L58 114 M64 111 L68 115 M64 111 L70 110" stroke="#c2410c" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="50" cy="72" rx="30" ry="31" fill="url(#chickBody)"/>
    <path d="M22 68 Q15 72 21 78 M78 68 Q85 72 79 78" stroke="#fbbf24" stroke-width="2" fill="none" opacity=".7"/>
    <ellipse cx="23" cy="72" rx="9" ry="13" fill="#fbbf24" stroke="#d97706" stroke-width="1.5" transform="rotate(18 23 72)"/>
    <ellipse cx="77" cy="72" rx="9" ry="13" fill="#fbbf24" stroke="#d97706" stroke-width="1.5" transform="rotate(-18 77 72)"/>
    <circle cx="50" cy="38" r="22" fill="url(#chickHead)"/>
    <path d="M44 18 Q46 8 50 12 Q54 6 56 18" fill="#fde047" stroke="#d97706" stroke-width="1.5" stroke-linejoin="round"/>
    <ellipse cx="40" cy="27" rx="7" ry="4" fill="#fff" opacity=".55" transform="rotate(-25 40 27)"/>
    <circle cx="40" cy="38" r="4.8" fill="#1f2937"/>
    <circle cx="60" cy="38" r="4.8" fill="#1f2937"/>
    <circle cx="41.6" cy="36.4" r="1.6" fill="#fff"/>
    <circle cx="61.6" cy="36.4" r="1.6" fill="#fff"/>
    <circle cx="32" cy="47" r="4" fill="#fb923c" opacity=".25"/>
    <circle cx="68" cy="47" r="4" fill="#fb923c" opacity=".25"/>
    <path d="M44 47 Q50 43 56 47 Q54 55 50 57 Q46 55 44 47 Z" fill="url(#chickBeak)" stroke="#b45309" stroke-width="1.5"/>
    <path d="M42 60 Q50 64 58 60" stroke="#fff" stroke-width="1.5" opacity=".35" fill="none"/>
</svg>`;

const HAND_SVG = `
<svg class="squeezing-hand" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fde0c8"/><stop offset="100%" stop-color="#e8b896"/></linearGradient></defs>
    <path d="M10 30 Q8 20 18 18 Q22 10 30 12 Q34 6 42 10 Q48 14 46 24 L50 32 Q52 42 42 46 L20 50 Q8 50 8 40 Z" fill="url(#skinGrad)" stroke="#c9967a" stroke-width="1"/>
    <path d="M18 18 Q16 10 22 8 Q26 10 24 18" fill="url(#skinGrad)" stroke="#c9967a" stroke-width="0.8"/>
    <path d="M26 14 Q26 6 32 6 Q36 8 34 16" fill="url(#skinGrad)" stroke="#c9967a" stroke-width="0.8"/>
    <path d="M34 12 Q36 5 42 7 Q45 10 42 18" fill="url(#skinGrad)" stroke="#c9967a" stroke-width="0.8"/>
    <path d="M10 30 Q4 28 6 34 Q8 40 14 40" fill="url(#skinGrad)" stroke="#c9967a" stroke-width="0.8"/>
    <ellipse cx="22" cy="9" rx="2" ry="1.5" fill="#f5d5c0"/><ellipse cx="32" cy="7" rx="2" ry="1.5" fill="#f5d5c0"/><ellipse cx="42" cy="8" rx="2" ry="1.5" fill="#f5d5c0"/>
</svg>`;

const CATEGORIES = {
    'BIRDS': { name: "Птицы", items: window.BIRDS || [] },
    'MAMMALS': { name: "Млекопитающие", items: window.MAMMALS || [] },
    'FISH': { name: "Рыбы", items: window.FISH || [] },
    'TREES': { name: "Деревья", items: window.TREES || [] },
    'PLANTS': { name: "Растения", items: window.PLANTS || [] }
};
let ALL_ITEMS = [];
for (let key in CATEGORIES) { ALL_ITEMS = ALL_ITEMS.concat(CATEGORIES[key].items); }

let progress = JSON.parse(localStorage.getItem('natureAppProgress')) || {};
let adminNotes = JSON.parse(localStorage.getItem('natureAppNotes')) || {};

let currentCategory = localStorage.getItem('natureAppCurrentCategory') || 'BIRDS';
let currentTestItems = [];
let currentIndex = 0;
let score = 0;
let testMode = 'ru';
let isReviewMode = false;
let answered = false;
let currentCardIndex = 0;

// === ПАТЧ 1: getPhotoAuthor → null (не 'unknown') ===
function getPhotoSrc(p) {
    if (typeof p === 'string') return p;
    if (p && typeof p === 'object') return p.src || p.url || p.path || '';
    return '';
}

function getPhotoAuthor(p) {
    if (p && typeof p === 'object' && p.author) return p.author;
    return null;
}

function getAuthorData(authorId) {
    if (!authorId) return null;
    if (AUTHORS[authorId]) return AUTHORS[authorId];
    console.warn("Автор не найден в AUTHORS:", authorId);
    return null;
}

// === ПАТЧ 2: renderCreditHtml — tag как label, noreferrer, без дубля имени ===
function renderCreditHtml(authorId) {
    // Контейнер рендерим всегда — он резервирует высоту полосы под фото,
    // чтобы картинка не «прыгала» при перелистывании между слайдами.
    if (!authorId || authorId === 'unknown') return '<div class="photo-credit"></div>';
    const a = getAuthorData(authorId);
    if (!a || !a.name) return '<div class="photo-credit"></div>';
    const label = a.tag || a.community || a.name;
    const link = a.url
        ? `<a href="${a.url}" target="_blank" rel="noopener noreferrer">${label}</a>`
        : `<span>${label}</span>`;
    const prefix = (a.tag || a.community) ? `Фото: ${a.name} · ` : 'Фото: ';
    return `<div class="photo-credit">${prefix}${link}</div>`;
}

function showScreen(id, saveToStorage = true) {
    stopAudio();

    if (id === 'screen-main') {
        document.body.removeAttribute('data-section');
    } else if (CATEGORIES[currentCategory]) {
        document.body.dataset.section = currentCategory.toLowerCase();
    }

    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    if (saveToStorage) localStorage.setItem('natureAppCurrentScreen', id);
    if (id !== 'screen-card') window.scrollTo(0, 0);

    if (id === 'screen-birds') {
        const titleEl = document.getElementById('category-title');
        if (titleEl) titleEl.innerText = CATEGORIES[currentCategory] ? CATEGORIES[currentCategory].name : 'Раздел';
        initFilters();
    }
}

function restoreLastScreen() {
    const lastScreen = localStorage.getItem('natureAppCurrentScreen');
    if (!lastScreen || lastScreen === 'screen-main') return;

    if (lastScreen === 'screen-birds') {
        showScreen('screen-birds', false);
        return;
    }

    if (lastScreen === 'screen-glossary') {
        if (!CATEGORIES[currentCategory] || !CATEGORIES[currentCategory].items.length) {
            showScreen('screen-main', true);
            return;
        }
        openGlossary(false);
        return;
    }

    if (lastScreen === 'screen-card') {
        if (!CATEGORIES[currentCategory] || !CATEGORIES[currentCategory].items.length) {
            showScreen('screen-main', true);
            return;
        }
        const grid = document.getElementById('glossary-grid');
        grid.innerHTML = '';
        CATEGORIES[currentCategory].items.forEach((bird, index) => {
            let div = document.createElement('div');
            div.className = 'mini-card';
            div.onclick = () => openFullCard(index);
            const firstSrc = getPhotoSrc(bird.photos && bird.photos[0]);
            div.innerHTML = `<div class="mini-card-img-box"><img src="${firstSrc}" class="loading" onload="this.classList.remove('loading');this.classList.add('loaded')" onerror="this.style.display='none'"></div><div class="mini-card-info"><div class="mini-card-title">${bird.ru}</div></div>`;
            grid.appendChild(div);
        });
        // === ПАТЧ 3: клампинг индекса ===
        const savedIndex = parseInt(localStorage.getItem('natureAppCardIndex')) || 0;
        const maxIdx = CATEGORIES[currentCategory].items.length - 1;
        openFullCard(Math.min(Math.max(savedIndex, 0), maxIdx), false);
        return;
    }

    if (lastScreen === 'screen-test') {
        showScreen('screen-birds', false);
        return;
    }

    showScreen('screen-main', true);
}

function saveData() { localStorage.setItem('natureAppProgress', JSON.stringify(progress)); localStorage.setItem('natureAppNotes', JSON.stringify(adminNotes)); updateMenuStats(); }
function updateMenuStats() { let m = 0; for (let id in progress) if (progress[id].inMistakes) m++; const el = document.getElementById('mistakes-count'); if (el) el.innerText = m; }

function initFilters() {
    const filter = document.getElementById('family-filter');
    if (!filter) return;
    filter.innerHTML = '<option value="all">Все семейства</option>';
    const families = [...new Set(CATEGORIES[currentCategory].items.map(b => b.family))].sort();
    families.forEach(f => {
        if (!f) return;
        let opt = document.createElement('option');
        opt.value = f;
        opt.innerText = f;
        filter.appendChild(opt);
    });
    updateMenuStats();
}

function startTest(mode) {
    localStorage.setItem('natureAppCurrentCategory', currentCategory);
    testMode = mode === 'ALL' ? 'mixed' : mode;
    isReviewMode = false;
    let pool = currentCategory === 'ALL'
        ? [...ALL_ITEMS]
        : (document.getElementById('family-filter').value === 'all'
            ? [...CATEGORIES[currentCategory].items]
            : CATEGORIES[currentCategory].items.filter(b => b.family === document.getElementById('family-filter').value));
    let targetLength = Math.max(100, Math.ceil(pool.length / 10) * 10);
    let testItems = pool.length >= targetLength ? pool.sort(() => Math.random() - 0.5).slice(0, targetLength) : [...pool];
    while (testItems.length < targetLength) testItems.push(pool[Math.floor(Math.random() * pool.length)]);
    currentTestItems = testItems.sort(() => Math.random() - 0.5);
    currentIndex = 0; score = 0; showScreen('screen-test', true); showQuestion();
}

function startReview() {
    isReviewMode = true;
    let pool = CATEGORIES[currentCategory].items.filter(b => progress[b.id] && progress[b.id].inMistakes);
    if (pool.length === 0) { alert("Нет видов с ошибками!"); return; }
    let targetLength = Math.max(100, Math.ceil(pool.length / 10) * 10);
    let testItems = [...pool];
    while (testItems.length < targetLength) testItems.push(pool[Math.floor(Math.random() * pool.length)]);
    currentTestItems = testItems.sort(() => Math.random() - 0.5); currentIndex = 0; score = 0; testMode = 'mixed'; showScreen('screen-test', true); showQuestion();
}

function showQuestion() {
    document.getElementById('error-popup').style.display = 'none';
    if (currentIndex >= currentTestItems.length) {
        showScreen(currentCategory === 'ALL' ? 'screen-main' : 'screen-birds', true);
        alert(`Тест завершен! Правильно: ${score} из ${currentTestItems.length}`);
        return;
    }
    answered = false;
    const bird = currentTestItems[currentIndex];
    document.getElementById('progress-bar').innerText = `Вопрос ${currentIndex + 1} из ${currentTestItems.length} · ✓ ${score}`;
    const img = document.getElementById('test-photo');
    img.classList.add('loading');
    img.onload = () => { img.classList.remove('loading'); img.classList.add('loaded'); };
    img.style.display = 'block';
    // === ПАТЧ 4: защита bird.photos ===
    img.src = getPhotoSrc(bird.photos && bird.photos[0]);

    let askLatin = testMode === 'latin' || (testMode === 'mixed' && Math.random() > 0.5);
    let correctAnswer = askLatin ? bird.latin : bird.ru;
    let options = [correctAnswer];
    let optionPool = [...(currentCategory === 'ALL' ? ALL_ITEMS : CATEGORIES[currentCategory].items)].filter(b => b.id !== bird.id);
    while (options.length < 4 && optionPool.length > 0) {
        let randBird = optionPool.splice(Math.floor(Math.random() * optionPool.length), 1)[0];
        let randAnswer = askLatin ? randBird.latin : randBird.ru;
        if (!options.includes(randAnswer)) options.push(randAnswer);
    }
    options.sort(() => Math.random() - 0.5);
    const container = document.getElementById('options-container'); container.innerHTML = '';
    options.forEach(opt => {
        let btn = document.createElement('button'); btn.className = 'option'; btn.innerText = opt;
        btn.onclick = () => checkAnswer(btn, opt, correctAnswer, bird); container.appendChild(btn);
    });
}

function checkAnswer(btn, selected, correct, bird) {
    if (answered) return; answered = true;
    document.querySelectorAll('.option').forEach(b => { if (b.innerText === correct) b.classList.add('correct'); b.style.pointerEvents = 'none'; });
    if (!progress[bird.id]) progress[bird.id] = { correct: 0, wrong: 0, inMistakes: false, reviewStreak: 0 };
    if (selected === correct) {
        score++; btn.classList.add('correct'); progress[bird.id].correct++;
        if (isReviewMode) {
            progress[bird.id].reviewStreak = (progress[bird.id].reviewStreak || 0) + 1;
            if (progress[bird.id].reviewStreak >= 2) { progress[bird.id].inMistakes = false; progress[bird.id].reviewStreak = 0; }
        }
        saveData();
        const sticker = document.getElementById('success-sticker');
        sticker.style.display = 'block'; sticker.style.animation = 'none'; sticker.offsetHeight;
        sticker.style.animation = 'popHeart 0.9s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards';
        setTimeout(() => { sticker.style.display = 'none'; currentIndex++; showQuestion(); }, 1000);
    } else {
        btn.classList.add('wrong'); progress[bird.id].wrong++; progress[bird.id].inMistakes = true; progress[bird.id].reviewStreak = 0;
        let mistakePool = CATEGORIES[currentCategory === 'ALL' ? 'BIRDS' : currentCategory].items.filter(b => progress[b.id] && progress[b.id].inMistakes);
        if (mistakePool.length === 0) mistakePool = [bird];
        for (let i = 0; i < 2; i++) {
            let extraBird = mistakePool[Math.floor(Math.random() * mistakePool.length)];
            let remaining = currentTestItems.slice(currentIndex + 1, currentIndex + 6);
            let attempts = 0;
            while (remaining.includes(extraBird) && attempts < 15) { extraBird = mistakePool[Math.floor(Math.random() * mistakePool.length)]; attempts++; }
            let remainingLength = currentTestItems.length - currentIndex;
            let insertPos = currentIndex + 1 + Math.floor(Math.random() * remainingLength);
            currentTestItems.splice(insertPos, 0, extraBird);
        }
        document.getElementById('error-correct-answer').innerHTML = `Правильный ответ:<br><strong>${bird.ru}</strong><br><i>${bird.latin}</i>`;
        document.getElementById('error-popup').style.display = 'flex'; saveData();
    }
}

function nextQuestionManual() { currentIndex++; showQuestion(); }

function openGlossary(save = true) {
    localStorage.setItem('natureAppCurrentCategory', currentCategory);
    const grid = document.getElementById('glossary-grid'); grid.innerHTML = '';
    CATEGORIES[currentCategory].items.forEach((bird, index) => {
        let div = document.createElement('div'); div.className = 'mini-card'; div.onclick = () => openFullCard(index);
        const firstSrc = getPhotoSrc(bird.photos && bird.photos[0]);
        div.innerHTML = `<div class="mini-card-img-box"><img src="${firstSrc}" class="loading" onload="this.classList.remove('loading');this.classList.add('loaded')" onerror="this.style.display='none'"></div><div class="mini-card-info"><div class="mini-card-title">${bird.ru}</div></div>`;
        grid.appendChild(div);
    });
    showScreen('screen-glossary', save);
}

function openFullCard(index, save = true) {
    const container = document.getElementById('full-card-container'); container.innerHTML = '';
    const items = CATEGORIES[currentCategory].items;
    const audioFolder = currentCategory === 'MAMMALS' ? 'mammals' : 'birds';
    const hasAudioCategory = currentCategory === 'BIRDS' || currentCategory === 'MAMMALS';

    if (CATEGORIES[currentCategory]) {
        document.body.dataset.section = currentCategory.toLowerCase();
    }

    items.forEach((bird, i) => {
        let note = adminNotes[bird.id] || "";
        let kkHtml = '';
        if (bird.kk) {
            let trendClass = bird.trend === 'up' ? 'trend-up' : (bird.trend === 'down' ? 'trend-down' : '');
            let trendHtml = trendClass ? `<div class="trend-icon ${trendClass}"></div>` : '';
            kkHtml = `<div class="kk-container btn-interactive" onclick="event.stopPropagation(); showKkInfo('${bird.kk}')">${trendHtml}<div class="kk-shield kk-${bird.kk}">${bird.kk}</div></div>`;
        }

        const photos = bird.photos || [];
        const firstSrc = getPhotoSrc(photos[0]);

        let carouselHtml = `<div class="photo-carousel" onscroll="updateDots(this)">`;
        photos.forEach((p) => {
            const src = getPhotoSrc(p);
            const authorId = getPhotoAuthor(p);
            const creditHtml = renderCreditHtml(authorId);
            carouselHtml += `
                <div class="photo-slide">
                    <img src="${src}" class="loading" onload="this.classList.remove('loading');this.classList.add('loaded')" onerror="this.style.display='none'">
                    ${creditHtml}
                </div>`;
        });
        carouselHtml += `</div>`;

        let dotsHtml = '';
        if (photos.length > 1) {
            dotsHtml = `<div class="carousel-dots">`;
            photos.forEach((_, idx) => { dotsHtml += `<div class="dot ${idx === 0 ? 'active' : ''}"></div>`; });
            dotsHtml += `</div>`;
        }

        let mailtoLink = `mailto:${MY_EMAIL}?subject=Правка для ${bird.ru}&body=Вид: ${bird.ru}`;

        let card = document.createElement('div'); card.className = 'full-card';
        card.innerHTML = `
            <div class="full-card-img-wrapper" style="--bg-img: url('${firstSrc}')">
                <style>.full-card:nth-child(${i+1}) .full-card-img-wrapper::before { background-image: url('${firstSrc}'); }</style>
                ${carouselHtml}
                ${dotsHtml}
                ${kkHtml}
            </div>
            <div class="full-card-content">
                <div class="card-head">
                    ${hasAudioCategory ? `
                    <div class="audio-control">
                        <button class="animal-btn animal-btn--${currentCategory === 'MAMMALS' ? 'pig' : 'chicken'} btn-interactive" data-id="${bird.id}" onclick="playAudio('${bird.id}', this)" title="Голос животного" aria-label="Прослушать голос">
                            ${currentCategory === 'MAMMALS' ? PIG_SVG : CHICKEN_SVG}
                            ${HAND_SVG}
                        </button>
                        <span class="audio-control-label">Прослушать голос</span>
                    </div>` : ''}
                    <div class="card-titles">
                        <div class="card-name">${bird.ru}</div>
                        <div class="card-latin">${bird.latin}</div>
                    </div>
                </div>
                <div class="admin-notes"><i>Семейство · ${bird.family}</i><br>${note ? note : ''}</div>
                <div class="action-btns">
                    <a href="${mailtoLink}" class="round-btn mail btn-interactive" title="Сообщить об ошибке">✉️</a>
                </div>
            </div>
        `;
        container.appendChild(card);

        if (hasAudioCategory) {
            const audioUrl = `audio/${audioFolder}/${bird.id}.mp3`;
            fetch(audioUrl, { method: 'HEAD' })
                .then(res => {
                    if (!res.ok) {
                        const btn = container.querySelector(`.animal-btn[data-id="${bird.id}"]`);
                        if (btn) {
                            btn.classList.add('disabled-audio');
                            btn.disabled = true;
                            btn.title = "Голос не загружен";
                        }
                    }
                })
                .catch(() => {});
        }
    });

    setTimeout(() => {
        const cards = container.querySelectorAll('.full-card');
        if (cards[index]) cards[index].scrollIntoView({ behavior: 'instant', inline: 'start' });
    }, 50);

    currentCardIndex = index;
    localStorage.setItem('natureAppCardIndex', currentCardIndex);
    showScreen('screen-card', save);
}

function updateDots(carousel) {
    const scrollLeft = carousel.scrollLeft;
    const width = carousel.offsetWidth;
    const index = Math.round(scrollLeft / width);
    const dots = carousel.parentElement.querySelectorAll('.dot');
    dots.forEach((dot, i) => { dot.classList.toggle('active', i === index); });
}

function showKkInfo(category) {
    const titleEl = document.getElementById('kk-popup-title');
    const textEl = document.getElementById('kk-popup-text');
    const categories = {
        "0": "Категория 0 — Вероятно исчезнувшие.",
        "1": "Категория 1 — Находящиеся под угрозой исчезновения.",
        "2": "Категория 2 — Сокращающиеся в численности.",
        "3": "Категория 3 — Редкие.",
        "4": "Категория 4 — Неопределенные по статусу.",
        "5": "Категория 5 — Восстанавливаемые и восстанавливающиеся.",
        "6": "Категория 6 — Редкие с нерегулярным пребыванием.",
        "7": "Категория 7 — Вне опасности."
    };
    if (titleEl) titleEl.innerText = "Красная книга";
    if (textEl) textEl.innerText = categories[category] || "Информация отсутствует.";
    const popup = document.getElementById('kk-info-popup');
    if (popup) popup.style.display = 'flex';
}

function closeKkInfo() {
    const popup = document.getElementById('kk-info-popup');
    if (popup) popup.style.display = 'none';
}

// === АУДИО ===
function stopAudio() {
    if (currentAudio) {
        currentAudio.onended = null;
        currentAudio.removeEventListener('timeupdate', syncAudioPlayer);
        currentAudio.removeEventListener('loadedmetadata', syncAudioPlayer);
        currentAudio.pause();
        try { currentAudio.currentTime = 0; } catch (_) {}
    }
    if (activeAudioButton) activeAudioButton.classList.remove('squeezing');
    activeAudioButton = null;
    hideAudioPlayer();
}
function playAudio(birdId, btn) {
    if (!btn || btn.disabled || btn.classList.contains('disabled-audio')) return;
    const folder = currentCategory === 'MAMMALS' ? 'mammals' : 'birds';
    const url = `audio/${folder}/${birdId}.mp3`;
    if (currentAudio.src && currentAudio.src.endsWith(url)) {
        if (!currentAudio.paused) { stopAudio(); return; }
    }
    stopAudio();
    currentAudio = new Audio(url);
    currentAudio.preload = 'auto';
    btn.classList.add('squeezing');
    currentAudio.play().catch(() => {
        btn.classList.remove('squeezing');
        showToast("Голос не загружен");
    });
    currentAudio.onended = () => btn.classList.remove('squeezing');
}

// === TOAST ===
function showToast(msg) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        document.body.appendChild(toast);
    }
    toast.innerText = msg;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 2500);
}

// === ЧАСТИЦЫ ===
function launchParticles() {
    const groupKey = PARTICLE_GROUP_BY_CATEGORY[currentCategory] || 'BIRDS';
    const pool = DECORATIONS[groupKey] || DECORATIONS['BIRDS'];
    const count = 14;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = 'particle-burst';
        const size = 24 + Math.random() * 32;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = (50 + (Math.random() - 0.5) * 30) + 'vw';
        p.style.top = (50 + (Math.random() - 0.5) * 30) + 'vh';
        p.style.backgroundImage = `url("${pool[Math.floor(Math.random() * pool.length)]}")`;
        p.style.setProperty('--tx', (Math.random() - 0.5) * 80 + 'vw');
        p.style.setProperty('--ty', (Math.random() - 0.5) * 80 + 'vh');
        p.style.setProperty('--rot', (Math.random() - 0.5) * 720 + 'deg');
        p.style.animationDelay = (Math.random() * 0.4) + 's';
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 3200);
    }
}

// === ИНИЦИАЛИЗАЦИЯ ===
document.addEventListener('DOMContentLoaded', () => {
    restoreLastScreen();
    updateMenuStats();
});

document.addEventListener('click', (e) => {
    const popup = document.getElementById('kk-info-popup');
    if (popup && popup.style.display === 'flex' && e.target === popup) closeKkInfo();
});

// === Остановка звука при свайпе между карточками ===
function initCardScrollAudioStop() {
function initCardScrollAudioStop() {
    const container = document.getElementById('full-card-container');
    if (!container) return;

    let scrollTimer = null;
    container.addEventListener('scroll', () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
            const cards = container.querySelectorAll('.full-card');
            if (!cards.length) return;

            const containerRect = container.getBoundingClientRect();
            const containerCenter = containerRect.left + containerRect.width / 2;
            let closestIndex = 0;
            let minDist = Infinity;

            cards.forEach((card, idx) => {
                const rect = card.getBoundingClientRect();
                const cardCenter = rect.left + rect.width / 2;
                const dist = Math.abs(cardCenter - containerCenter);
                if (dist < minDist) { minDist = dist; closestIndex = idx; }
            });

            if (closestIndex !== currentCardIndex) {
                currentCardIndex = closestIndex;
                localStorage.setItem('natureAppCardIndex', currentCardIndex);

                const player = getAudioPlayer();
                const newBirdId = cards[closestIndex].querySelector('.animal-btn')?.dataset.id;
                const sameTrackAlreadyPlaying =
                    player?.dataset.trackId === newBirdId && !currentAudio.paused;

                if (!sameTrackAlreadyPlaying) stopAudio();
            }
        }, 120);
    }, { passive: true });
}

initCardScrollAudioStop();
