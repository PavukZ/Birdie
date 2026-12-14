const BIRDS = window.BIRDS || [];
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
    ]
};

const CHICKEN_SVG = `
<svg class="chicken-svg" viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <radialGradient id="bodyGrad" cx="40%" cy="35%" r="70%"><stop offset="0%" stop-color="#fff176"/><stop offset="50%" stop-color="#fdd835"/><stop offset="100%" stop-color="#f9a825"/></radialGradient>
        <radialGradient id="headGrad" cx="45%" cy="40%" r="65%"><stop offset="0%" stop-color="#fff59d"/><stop offset="100%" stop-color="#fbc02d"/></radialGradient>
    </defs>
    <path d="M38 110 L36 126 L30 128 M36 126 L38 129 M36 126 L42 128" stroke="#c62828" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M62 110 L64 126 L58 128 M64 126 L62 129 M64 126 L70 128" stroke="#c62828" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="50" cy="85" rx="26" ry="30" fill="url(#bodyGrad)"/>
    <circle cx="38" cy="78" r="1.2" fill="#f57f17" opacity="0.5"/><circle cx="45" cy="72" r="1.2" fill="#f57f17" opacity="0.5"/><circle cx="55" cy="70" r="1.2" fill="#f57f17" opacity="0.5"/><circle cx="62" cy="78" r="1.2" fill="#f57f17" opacity="0.5"/><circle cx="42" cy="88" r="1.2" fill="#f57f17" opacity="0.5"/><circle cx="58" cy="88" r="1.2" fill="#f57f17" opacity="0.5"/><circle cx="50" cy="95" r="1.2" fill="#f57f17" opacity="0.5"/><circle cx="35" cy="85" r="1.2" fill="#f57f17" opacity="0.5"/><circle cx="65" cy="85" r="1.2" fill="#f57f17" opacity="0.5"/>
    <path d="M26 80 Q20 85 24 95 Q30 92 30 85 Z" fill="url(#bodyGrad)" stroke="#f57f17" stroke-width="0.8"/>
    <path d="M74 80 Q80 85 76 95 Q70 92 70 85 Z" fill="url(#bodyGrad)" stroke="#f57f17" stroke-width="0.8"/>
    <path d="M42 62 Q42 48 45 38 L55 38 Q58 48 58 62 Z" fill="url(#headGrad)"/>
    <ellipse cx="50" cy="28" rx="18" ry="16" fill="url(#headGrad)"/>
    <path d="M42 16 Q44 6 48 10 Q50 4 52 10 Q56 6 58 16 Z" fill="#d32f2f"/>
    <circle cx="50" cy="11" r="2.5" fill="#ef5350"/>
    <circle cx="44" cy="25" r="4" fill="#fff"/><circle cx="56" cy="25" r="4" fill="#fff"/>
    <circle cx="44" cy="26" r="2" fill="#1a1a1a"/><circle cx="56" cy="26" r="2" fill="#1a1a1a"/>
    <circle cx="45" cy="25" r="0.8" fill="#fff"/><circle cx="57" cy="25" r="0.8" fill="#fff"/>
    <circle cx="50" cy="34" r="5" fill="#c62828"/><circle cx="50" cy="34" r="3" fill="#7f1d1d"/>
    <ellipse cx="40" cy="34" rx="2.5" ry="3.5" fill="#d32f2f"/><ellipse cx="60" cy="34" rx="2.5" ry="3.5" fill="#d32f2f"/>
    <path d="M42 58 L50 62 L58 58 L56 64 L50 62 L44 64 Z" fill="#d32f2f"/>
    <circle cx="50" cy="61" r="1.8" fill="#ef5350"/>
</svg>`;

const PIG_SVG = `
<svg class="pig-svg" viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <radialGradient id="pigBody" cx="40%" cy="35%" r="70%">
            <stop offset="0%" stop-color="#ffd1dc"/>
            <stop offset="50%" stop-color="#ff9fb5"/>
            <stop offset="100%" stop-color="#ff6f91"/>
        </radialGradient>
        <radialGradient id="pigHead" cx="45%" cy="40%" r="65%">
            <stop offset="0%" stop-color="#ffe0e8"/>
            <stop offset="100%" stop-color="#ff9fb5"/>
        </radialGradient>
    </defs>
    <path d="M35 112 L33 126 L28 128 M33 126 L35 129 M33 126 L39 128" stroke="#c2185b" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M65 112 L67 126 L62 128 M67 126 L65 129 M67 126 L72 128" stroke="#c2185b" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="50" cy="85" rx="30" ry="28" fill="url(#pigBody)"/>
    <ellipse cx="50" cy="68" rx="12" ry="9" fill="url(#pigHead)" stroke="#e91e63" stroke-width="1"/>
    <circle cx="46" cy="68" r="2" fill="#c2185b"/>
    <circle cx="54" cy="68" r="2" fill="#c2185b"/>
    <ellipse cx="50" cy="34" rx="22" ry="20" fill="url(#pigHead)"/>
    <path d="M30 22 Q26 8 38 14 Z" fill="#ff6f91" stroke="#e91e63" stroke-width="1"/>
    <path d="M70 22 Q74 8 62 14 Z" fill="#ff6f91" stroke="#e91e63" stroke-width="1"/>
    <circle cx="42" cy="30" r="3" fill="#fff"/>
    <circle cx="58" cy="30" r="3" fill="#fff"/>
    <circle cx="42" cy="31" r="1.5" fill="#1a1a1a"/>
    <circle cx="58" cy="31" r="1.5" fill="#1a1a1a"/>
    <path d="M46 40 Q50 44 54 40" stroke="#c2185b" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M42 56 L50 60 L58 56 L56 62 L50 60 L44 62 Z" fill="#e91e63"/>
    <circle cx="50" cy="59" r="1.8" fill="#ff6f91"/>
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
    'MAMMALS': { name: "Млекопитающие", items: window.MAMMALS || [] }
};
let ALL_ITEMS = [];
for (let key in CATEGORIES) { ALL_ITEMS = ALL_ITEMS.concat(CATEGORIES[key].items); }

let progress = JSON.parse(localStorage.getItem('natureAppProgress')) || {};
let adminNotes = JSON.parse(localStorage.getItem('natureAppNotes')) || {};

let currentCategory = 'BIRDS';
let currentTestItems = [];
let currentIndex = 0;
let score = 0;
let testMode = 'ru';
let isReviewMode = false;
let answered = false;
let currentCardIndex = 0;

function showScreen(id, saveToStorage = true) {
    stopAudio();
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    if (saveToStorage) localStorage.setItem('natureAppCurrentScreen', id);
    if (id !== 'screen-card') window.scrollTo(0, 0);

    if (id === 'screen-birds') {
        const titleEl = document.getElementById('category-title');
        if (titleEl) titleEl.innerText = currentCategory === 'MAMMALS' ? 'Млекопитающие' : 'Птицы';
        initFilters();
    }
}

function restoreLastScreen() {
    const lastScreen = localStorage.getItem('natureAppCurrentScreen');
    if (lastScreen) {
        if (lastScreen === 'screen-glossary') {
            openGlossary(false);
        } else if (lastScreen === 'screen-card') {
            const grid = document.getElementById('glossary-grid');
            grid.innerHTML = '';
            CATEGORIES[currentCategory].items.forEach((bird, index) => {
                let div = document.createElement('div');
                div.className = 'mini-card';
                div.onclick = () => openFullCard(index);
                div.innerHTML = `<div class="mini-card-img-box"><img src="${bird.photos[0]}" onerror="this.style.display='none'"></div><div class="mini-card-info"><div class="mini-card-title">${bird.ru}</div></div>`;
                grid.appendChild(div);
            });
            const savedIndex = parseInt(localStorage.getItem('natureAppCardIndex')) || 0;
            openFullCard(savedIndex, false);
        } else if (lastScreen === 'screen-test') {
            showScreen('screen-birds', true);
        } else {
            showScreen(lastScreen, false);
        }
    }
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
    img.style.display = 'block';
    img.src = bird.photos[0];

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
    const grid = document.getElementById('glossary-grid'); grid.innerHTML = '';
    CATEGORIES[currentCategory].items.forEach((bird, index) => {
        let div = document.createElement('div'); div.className = 'mini-card'; div.onclick = () => openFullCard(index);
        div.innerHTML = `<div class="mini-card-img-box"><img src="${bird.photos[0]}" onerror="this.style.display='none'"></div><div class="mini-card-info"><div class="mini-card-title">${bird.ru}</div></div>`;
        grid.appendChild(div);
    });
    showScreen('screen-glossary', save);
}

function openFullCard(index, save = true) {
    const container = document.getElementById('full-card-container'); container.innerHTML = '';
    const items = CATEGORIES[currentCategory].items;
    const audioFolder = currentCategory === 'MAMMALS' ? 'mammals' : 'birds';

    items.forEach((bird, i) => {
        let note = adminNotes[bird.id] || "";
        let kkHtml = '';
        if (bird.kk) {
            let trendClass = bird.trend === 'up' ? 'trend-up' : (bird.trend === 'down' ? 'trend-down' : '');
            let trendHtml = trendClass ? `<div class="trend-icon ${trendClass}"></div>` : '';
            kkHtml = `<div class="kk-container btn-interactive" onclick="event.stopPropagation(); showKkInfo('${bird.kk}')">${trendHtml}<div class="kk-shield kk-${bird.kk}">${bird.kk}</div></div>`;
        }

        let carouselHtml = `<div class="photo-carousel" onscroll="updateDots(this)">`;
        bird.photos.forEach(p => { carouselHtml += `<img src="${p}" onerror="this.style.display='none'">`; });
        carouselHtml += `</div>`;
        let dotsHtml = '';
        if (bird.photos.length > 1) {
            dotsHtml = `<div class="carousel-dots">`;
            bird.photos.forEach((_, idx) => { dotsHtml += `<div class="dot ${idx === 0 ? 'active' : ''}"></div>`; });
            dotsHtml += `</div>`;
        }

        let mailtoLink = `mailto:${MY_EMAIL}?subject=Правка для ${bird.ru}&body=Вид: ${bird.ru}`;

        let card = document.createElement('div'); card.className = 'full-card';
        card.innerHTML = `
            <div class="full-card-img-wrapper" style="--bg-img: url('${bird.photos[0]}')">
                <style>.full-card:nth-child(${i+1}) .full-card-img-wrapper::before { background-image: url('${bird.photos[0]}'); }</style>
                ${carouselHtml}
                ${dotsHtml}
                ${kkHtml}
            </div>
            <div class="full-card-content">
                <div class="card-name">${bird.ru}</div>
                <div class="card-latin">${bird.latin}</div>
                <div class="admin-notes"><i>Семейство · ${bird.family}</i><br>${note ? note : ''}</div>
                <div class="action-btns">
                    <a href="${mailtoLink}" class="round-btn mail btn-interactive" title="Сообщить об ошибке">✉️</a>
                    <button class="animal-btn animal-btn--${currentCategory === 'MAMMALS' ? 'pig' : 'chicken'} btn-interactive" data-id="${bird.id}" onclick="playAudio('${bird.id}', this)" title="Голос животного">
                        ${currentCategory === 'MAMMALS' ? PIG_SVG : CHICKEN_SVG}
                        ${HAND_SVG}
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);

        // Правка №2: отключаем кнопку, если аудио нет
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
    });

    setTimeout(() => { const cards = container.querySelectorAll('.full-card'); if(cards[index]) cards[index].scrollIntoView({ behavior: 'instant', inline: 'start' }); }, 50);
    currentCardIndex = index; localStorage.setItem('natureAppCardIndex', currentCardIndex); showScreen('screen-card', save);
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
        "5": "Категория 5 — Восстанавливаемые и восстанавливающиеся."
    };
    titleEl.innerText = `Красная книга РФ · Категория ${category}`;
    textEl.innerHTML = categories[category] || "Информация уточняется.";
    document.getElementById('kk-info-popup').style.display = 'flex';
}

function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        document.body.appendChild(toast);
    }
    toast.innerText = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => { toast.classList.remove('show'); }, 2500);
}

function stopAudio() {
    if (currentAudio && !currentAudio.paused) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }
}

function playAudio(id, btn) {
    if (btn) {
        btn.classList.remove('squeezing');
        void btn.offsetWidth;
        btn.classList.add('squeezing');
        setTimeout(() => btn.classList.remove('squeezing'), 700);
    }
    stopAudio();

    const folder = currentCategory === 'MAMMALS' ? 'mammals' : 'birds';
    const url = `audio/${folder}/${id}.mp3`;

    if (currentAudio.src && currentAudio.src.endsWith(url)) {
        currentAudio.currentTime = 0;
        currentAudio.play().catch(() => showToast("🔇 Голос животного пока не загружен"));
        return;
    }

    currentAudio.src = url;
    currentAudio.load();
    currentAudio.play().catch(e => {
        console.log("Аудио не найдено:", url);
        showToast("🔇 Голос животного пока не загружен");
    });
}

function triggerParticles(x, y, direction) {
    let icons = DECORATIONS[currentCategory] || DECORATIONS['BIRDS'];
    for (let i = 0; i < 18; i++) {
        let particle = document.createElement('div');
        particle.className = 'particle-burst';
        particle.style.backgroundImage = `url('${icons[Math.floor(Math.random() * icons.length)]}')`;
        particle.style.left = x + 'px'; particle.style.top = y + 'px';
        let size = Math.random() * 36 + 22; particle.style.width = size + 'px'; particle.style.height = size + 'px';
        particle.style.opacity = (Math.random() * 0.5 + 0.3).toFixed(2); particle.style.animationDelay = (Math.random() * 0.15) + 's';
        let tx, ty;
        if (direction === 'right') { tx = -(Math.random() * 320 + 120); ty = (Math.random() - 0.5) * 320; }
        else if (direction === 'left') { tx = (Math.random() * 320 + 120); ty = (Math.random() - 0.5) * 320; }
        else { tx = (Math.random() - 0.5) * 420; ty = (Math.random() - 0.5) * 420; }
        let rot = (Math.random() - 0.5) * 900;
        particle.style.setProperty('--tx', tx + 'px'); particle.style.setProperty('--ty', ty + 'px'); particle.style.setProperty('--rot', rot + 'deg');
        document.body.appendChild(particle); setTimeout(() => particle.remove(), 2600);
    }
}

const container = document.getElementById('full-card-container');
let startX = 0, startY = 0;

function handleStart(e) {
    if (e.target.closest('.btn-interactive')) return;
    let clientX, clientY;
    if (e.type === 'touchstart') { clientX = e.touches[0].clientX; clientY = e.touches[0].clientY; }
    else { clientX = e.clientX; clientY = e.clientY; }
    startX = clientX; startY = clientY;
}

function handleEnd(e) {
    if (e.target.closest('.btn-interactive')) return;
    stopAudio();
    let clientX, clientY;
    if (e.type === 'touchend' || e.type === 'touchcancel') { clientX = e.changedTouches[0].clientX; clientY = e.changedTouches[0].clientY; }
    else { clientX = e.clientX; clientY = e.clientY; }

    const diffX = startX - clientX;
    const diffY = startY - clientY;

    if (Math.abs(diffX) > 40 && Math.abs(diffY) < 80) {
        let direction = diffX > 0 ? 'right' : 'left';
        triggerParticles(startX, startY, direction);
    }
}

container.addEventListener('touchstart', handleStart, { passive: true });
container.addEventListener('touchend', handleEnd);
container.addEventListener('mousedown', handleStart);
container.addEventListener('mouseup', handleEnd);

// Правка №3: закрытие плашки КК по тапу в любом месте
document.getElementById('kk-info-popup').addEventListener('click', () => {
    document.getElementById('kk-info-popup').style.display = 'none';
});

initFilters();
container.addEventListener('scroll', updateCardIndex);
restoreLastScreen();
