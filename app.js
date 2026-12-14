const BIRDS = window.BIRDS || [];
const MY_EMAIL = "pauk.birdie@yandex.ru";

        const DECORATIONS = {
            'BIRDS': [
                `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23d4a373"/><stop offset="100%" stop-color="%23a0522d"/></linearGradient></defs><path d="M80 15 C 50 5, 20 40, 15 70 L 40 55 C 60 40, 75 25, 80 15 Z" fill="url(%23g1)"/><path d="M80 15 L 15 70" stroke="%236b4423" stroke-width="2"/></svg>`,
                `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23ffffff"/><stop offset="100%" stop-color="%23808080"/></linearGradient></defs><path d="M80 15 C 50 5, 20 40, 15 70 L 40 55 C 60 40, 75 25, 80 15 Z" fill="url(%23g2)"/><path d="M80 15 L 15 70" stroke="%23aaaaaa" stroke-width="2"/></svg>`
            ],
            'MAMMALS': [`data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="60" r="25" fill="%238B4513"/><circle cx="25" cy="35" r="10" fill="%238B4513"/><circle cx="50" cy="25" r="10" fill="%238B4513"/><circle cx="75" cy="35" r="10" fill="%238B4513"/></svg>`],
            'TREES': [`data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M50 10 C 80 20, 90 50, 50 90 C 10 50, 20 20, 50 10 Z" fill="%234caf50"/><path d="M50 10 L 50 90" stroke="%232e7d32" stroke-width="3"/></svg>`],
            'PLANTS': [`data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="15" fill="%23ffeb3b"/><circle cx="50" cy="25" r="15" fill="%23e91e63"/><circle cx="50" cy="75" r="15" fill="%23e91e63"/><circle cx="25" cy="50" r="15" fill="%23e91e63"/><circle cx="75" cy="50" r="15" fill="%23e91e63"/></svg>`],
            'AMPHIBIANS': [`data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><ellipse cx="50" cy="60" rx="30" ry="20" fill="%234caf50"/><circle cx="30" cy="40" r="10" fill="%234caf50"/><circle cx="70" cy="40" r="10" fill="%234caf50"/><circle cx="30" cy="40" r="5" fill="%23000"/><circle cx="70" cy="40" r="5" fill="%23000"/></svg>`],
            'FISH': [`data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M20 50 C 40 20, 80 20, 90 50 C 80 80, 40 80, 20 50 Z" fill="%2303a9f4"/><path d="M20 50 L 5 30 L 5 70 Z" fill="%2303a9f4"/><circle cx="70" cy="45" r="4" fill="%23000"/></svg>`]
        };

        const CATEGORIES = { 'BIRDS': { name: "Птицы", items: window.BIRDS || [] } };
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
            document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
            document.getElementById(id).classList.add('active');
            if (saveToStorage) sessionStorage.setItem('natureAppCurrentScreen', id);
            if (id !== 'screen-card') window.scrollTo(0, 0);
        }

        function restoreLastScreen() {
            const lastScreen = sessionStorage.getItem('natureAppCurrentScreen');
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
                        div.innerHTML = `<div class="mini-card-img-box"><img src="${bird.photo}" onerror="this.style.display='none'"></div><div class="mini-card-info"><div class="mini-card-title">${bird.ru}</div></div>`;
                        grid.appendChild(div);
                    });
                    const savedIndex = parseInt(sessionStorage.getItem('natureAppCardIndex')) || 0;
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
            const families = [...new Set(CATEGORIES['BIRDS'].items.map(b => b.family))].sort();
            const filter = document.getElementById('family-filter');
            families.forEach(f => { if(!f) return; let opt = document.createElement('option'); opt.value = f; opt.innerText = f; filter.appendChild(opt); });
            updateMenuStats();
        }

        function startTest(mode) {
            if (mode !== 'ALL') currentCategory = 'BIRDS';
            testMode = mode === 'ALL' ? 'mixed' : mode; isReviewMode = false;
            let pool = currentCategory === 'ALL' ? [...ALL_ITEMS] : (document.getElementById('family-filter').value === 'all' ? [...CATEGORIES[currentCategory].items] : CATEGORIES[currentCategory].items.filter(b => b.family === document.getElementById('family-filter').value));
            let targetLength = Math.max(100, Math.ceil(pool.length / 10) * 10);
            let testItems = pool.length >= targetLength ? pool.sort(() => Math.random() - 0.5).slice(0, targetLength) : [...pool];
            while (testItems.length < targetLength) testItems.push(pool[Math.floor(Math.random() * pool.length)]);
            currentTestItems = testItems.sort(() => Math.random() - 0.5);
            currentIndex = 0; score = 0; showScreen('screen-test', true); showQuestion();
        }

        function startReview() {
            isReviewMode = true;
            let pool = CATEGORIES[currentCategory].items.filter(b => progress[b.id] && progress[b.id].inMistakes);
            if (pool.length === 0) { alert("Нет птиц с ошибками!"); return; }
            let targetLength = Math.max(100, Math.ceil(pool.length / 10) * 10);
            let testItems = [...pool];
            while (testItems.length < targetLength) testItems.push(pool[Math.floor(Math.random() * pool.length)]);
            currentTestItems = testItems.sort(() => Math.random() - 0.5); currentIndex = 0; score = 0; testMode = 'mixed'; showScreen('screen-test', true); showQuestion();
        }

        function showQuestion() {
            document.getElementById('error-popup').style.display = 'none';
            if (currentIndex >= currentTestItems.length) { showScreen(currentCategory === 'ALL' ? 'screen-main' : 'screen-birds', true); alert(`Тест завершен! Правильно: ${score} из ${currentTestItems.length}`); return; }
            answered = false;
            const bird = currentTestItems[currentIndex];
            document.getElementById('progress-bar').innerText = `Вопрос ${currentIndex + 1} из ${currentTestItems.length} · ✓ ${score}`;
            const img = document.getElementById('test-photo'); img.style.display = 'block'; img.src = bird.photo;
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
                if (isReviewMode) { progress[bird.id].reviewStreak = (progress[bird.id].reviewStreak || 0) + 1; if (progress[bird.id].reviewStreak >= 2) { progress[bird.id].inMistakes = false; progress[bird.id].reviewStreak = 0; } }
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
                div.innerHTML = `<div class="mini-card-img-box"><img src="${bird.photo}" onerror="this.style.display='none'"></div><div class="mini-card-info"><div class="mini-card-title">${bird.ru}</div></div>`;
                grid.appendChild(div);
            });
            showScreen('screen-glossary', save);
        }

        function openFullCard(index, save = true) {
            const container = document.getElementById('full-card-container'); container.innerHTML = '';
            const items = CATEGORIES[currentCategory].items;

            items.forEach((bird, i) => {
                let note = adminNotes[bird.id] || "";

                let kkHtml = '';
                if (bird.kk) {
                    let trendClass = bird.trend === 'up' ? 'trend-up' : (bird.trend === 'down' ? 'trend-down' : '');
                    let trendHtml = trendClass ? `<div class="trend-icon ${trendClass}"></div>` : '';
                    kkHtml = `
                        <div class="kk-container">
                            ${trendHtml}
                            <div class="kk-shield kk-${bird.kk}" title="Красная книга: Категория ${bird.kk}">${bird.kk}</div>
                        </div>
                    `;
                }

                let subject = encodeURIComponent(`Правка для ${bird.ru} (${bird.latin})`);
                let body = encodeURIComponent(`Птица: ${bird.ru} (${bird.latin})\n\nОшибка/Предложение:\n`);
                let mailtoLink = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;

                let card = document.createElement('div'); card.className = 'full-card';
                card.innerHTML = `
                    <div class="full-card-img-wrapper" style="--bg-img: url('${bird.photo}')">
                        <style>.full-card:nth-child(${i+1}) .full-card-img-wrapper::before { background-image: url('${bird.photo}'); }</style>
                        <img src="${bird.photo}" onerror="this.style.display='none'">
                        ${kkHtml}
                    </div>
                    <div class="full-card-content">
                        <div class="card-name">${bird.ru}</div>
                        <div class="card-latin">${bird.latin}</div>
                        <div class="admin-notes"><i>Семейство · ${bird.family}</i><br>${note ? note : ''}</div>
                        <div class="action-btns">
                            <a href="${mailtoLink}" class="round-btn mail" title="Сообщить об ошибке">✉️</a>
                            <button class="chicken-btn" onclick="playAudio('${bird.id}', this)" title="Голос птицы">🐔</button>
                        </div>
                    </div>
                `;
                container.appendChild(card);
            });

            setTimeout(() => { const cards = container.querySelectorAll('.full-card'); if(cards[index]) cards[index].scrollIntoView({ behavior: 'instant', inline: 'start' }); }, 50);
            currentCardIndex = index; sessionStorage.setItem('natureAppCardIndex', currentCardIndex); showScreen('screen-card', save);
        }

        function playAudio(id, btn) {
            if (btn) {
                btn.classList.remove('playing');
                void btn.offsetWidth;
                btn.classList.add('playing');
                setTimeout(() => btn.classList.remove('playing'), 600);
            }
            alert("Включаю голос птицы! Файл: audio/birds/" + id + ".mp3");
        }

        function triggerParticles(x, y, direction) {
            let icons = DECORATIONS[currentCategory] || DECORATIONS['BIRDS'];

            for (let i = 0; i < 18; i++) {
                let particle = document.createElement('div');
                particle.className = 'particle-burst';
                particle.style.backgroundImage = `url('${icons[Math.floor(Math.random() * icons.length)]}')`;
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';

                let size = Math.random() * 36 + 22;
                particle.style.width = size + 'px';
                particle.style.height = size + 'px';
                particle.style.opacity = (Math.random() * 0.5 + 0.3).toFixed(2);
                particle.style.animationDelay = (Math.random() * 0.15) + 's';

                let tx, ty;
                if (direction === 'right') { tx = -(Math.random() * 320 + 120); ty = (Math.random() - 0.5) * 320; }
                else if (direction === 'left') { tx = (Math.random() * 320 + 120); ty = (Math.random() - 0.5) * 320; }
                else { tx = (Math.random() - 0.5) * 420; ty = (Math.random() - 0.5) * 420; }

                let rot = (Math.random() - 0.5) * 900;
                particle.style.setProperty('--tx', tx + 'px');
                particle.style.setProperty('--ty', ty + 'px');
                particle.style.setProperty('--rot', rot + 'deg');

                document.body.appendChild(particle);
                setTimeout(() => particle.remove(), 2600);
            }
        }

        const container = document.getElementById('full-card-container');
        let startX = 0, startY = 0, lastTap = 0;

        function handleStart(e) {
            let clientX, clientY;
            if (e.type === 'touchstart') { clientX = e.touches[0].clientX; clientY = e.touches[0].clientY; }
            else { clientX = e.clientX; clientY = e.clientY; }
            startX = clientX; startY = clientY;
        }

        function handleEnd(e) {
            let clientX, clientY;
            if (e.type === 'touchend' || e.type === 'touchcancel') { clientX = e.changedTouches[0].clientX; clientY = e.changedTouches[0].clientY; }
            else { clientX = e.clientX; clientY = e.clientY; }

            const diffX = startX - clientX;
            const diffY = startY - clientY;
            const rect = container.getBoundingClientRect();
            const tapX = clientX - rect.left;

            if (Math.abs(diffX) > 40 && Math.abs(diffY) < 80) {
                let direction = diffX > 0 ? 'right' : 'left';
                triggerParticles(startX, startY, direction);
            }
            else if (Math.abs(diffX) < 10 && Math.abs(diffY) < 10) {
                const now = Date.now();
                const timesince = now - lastTap;
                if (timesince < 300 && timesince > 0) {
                    let direction = null;
                    if (tapX < rect.width * 0.3) direction = 'left';
                    else if (tapX > rect.width * 0.7) direction = 'right';

                    if (direction) {
                        swipeCard(direction === 'left' ? -1 : 1, clientX, clientY, direction);
                    }
                    lastTap = 0;
                } else {
                    lastTap = now;
                }
            }
        }

        container.addEventListener('touchstart', handleStart, { passive: true });
        container.addEventListener('touchend', handleEnd);
        container.addEventListener('mousedown', handleStart);
        container.addEventListener('mouseup', handleEnd);

        function swipeCard(direction, x, y, featherDir) {
            currentCardIndex += direction;
            const cards = container.querySelectorAll('.full-card');
            if (currentCardIndex < 0) currentCardIndex = 0;
            if (currentCardIndex >= cards.length) currentCardIndex = cards.length - 1;

            cards[currentCardIndex].scrollIntoView({ behavior: 'smooth', inline: 'start' });
            sessionStorage.setItem('natureAppCardIndex', currentCardIndex);
            triggerParticles(x, y, featherDir);
        }

        function updateCardIndex() {
            const cardWidth = container.offsetWidth;
            currentCardIndex = Math.round(container.scrollLeft / cardWidth);
            sessionStorage.setItem('natureAppCardIndex', currentCardIndex);
        }

        initFilters();
        container.addEventListener('scroll', updateCardIndex);
        restoreLastScreen();