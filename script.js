// Data Cerita Awal (Contoh cerita penghuni asrama yang suportif)
const defaultStories = [
    {
        id: 1,
        alias: "Beruang Kangen Ibu",
        avatar: "🐻",
        avatarBg: "#fef3c7",
        category: "homesick",
        categoryLabel: "🏡 Rindu Rumah",
        mood: "🥺 Kangen Masakan Rumah",
        time: "15 menit lalu",
        content: "Malam ini di asrama hujan deras banget, tiba-tiba keinget rumah dan masakan ibu. Kadang suka nahan nangis di kasur biar teman sekamar nggak khawatir. Ada yang lagi ngerasain hal sama nggak?",
        hugs: 24,
        advices: [
            {
                advisor: "Kakak Awan",
                time: "10 menit lalu",
                text: "Peluk jauh dari kamar sebelah! Wajar banget kok ngerasa kangen rumah, itu tandanya kamu sayang keluarga. Nggak apa-apa nangis sebentar biar lega ya 🤗"
            },
            {
                advisor: "Kelinci Pastel",
                time: "5 menit lalu",
                text: "Aku juga sering gitu kalau lagi hujan! Biasanya aku bikin teh hangat terus dengerin lagu tenang. Semangat ya, kita berjuang bareng di sini 🤍"
            }
        ]
    },
    {
        id: 2,
        alias: "Pejuang Ujian",
        avatar: "🐱",
        avatarBg: "#e0f2fe",
        category: "akademik",
        categoryLabel: "📚 Tekanan Belajar",
        mood: "📚 Kepala Penuh Tugas",
        time: "1 jam lalu",
        content: "Minggu ini jadwal padat banget, tugas numpuk dan rasanya otak udah ngebul. Takut banget kalau nilaiku turun padahal udah usaha semaksimal mungkin.",
        hugs: 19,
        advices: [
            {
                advisor: "Panda Santuy",
                time: "40 menit lalu",
                text: "Usahamu udah keren banget kok! Nilai bukan satu-satunya penentu masa depanmu. Istirahat 15 menit dulu yuk biar pikiranmu segar lagi 🌱"
            }
        ]
    },
    {
        id: 3,
        alias: "Bintang Kecil",
        avatar: "🐰",
        avatarBg: "#d8f8e8",
        category: "pertemanan",
        categoryLabel: "🤝 Pertemanan",
        mood: "🌧️ Bingung Cari Teman Ngobrol",
        time: "3 jam lalu",
        content: "Sebagai anak baru di asrama, aku masih suka canggung kalau mau gabung obrolan teman-teman. Takut dikira sok akrab, jadinya sering diem sendiri.",
        hugs: 31,
        advices: [
            {
                advisor: "Rubah Ramah",
                time: "2 jam lalu",
                text: "Nggak usah takut dianggap sok akrab! Coba mulai dari sapaan kecil atau nawarin camilan ke teman sekamar. Banyak kok yang sebenarnya pengen kenalan sama kamu juga ✨"
            }
        ]
    },
    {
        id: 4,
        alias: "Tunas Harapan",
        avatar: "🐥",
        avatarBg: "#ede9fe",
        category: "selflove",
        categoryLabel: "🌷 Pengembangan Diri",
        mood: "🌱 Lagi Belajar Percaya Diri",
        time: "5 jam lalu",
        content: "Hari ini aku berhasil beraniin diri maju presentasi di depan kelas tanpa gemetar berlebihan! Kecil sih, tapi buat aku ini pencapaian besar.",
        hugs: 42,
        advices: [
            {
                advisor: "Bunga Matahari",
                time: "4 jam lalu",
                text: "Keren banget!! Itu bukan hal kecil, itu langkah berani yang patut dirayakan. Bangga sama kamu! 🎉🌻"
            }
        ]
    }
];

// Akun Contoh Bawaan (bisa login pakai email atau nama panggilan)
const defaultUsers = [
    {
        name: "Naura",
        email: "naura@asrama.id",
        dorm: "Asrama Melati",
        avatar: "🐰",
        password: "123456"
    }
];

// Kata-kata yang bersifat menghakimi / kasar (Filter Anti-Judgmental)
const judgmentalWords = [
    "lebay", "baper", "lemah", "cengeng", "bodoh", "tolol", "goblok",
    "salah sendiri", "makanya", "gitu aja", "norak", "drama", "alay"
];

if (!localStorage.getItem('pelukkata_users')) {
    localStorage.setItem('pelukkata_users', JSON.stringify(defaultUsers));
}

// State Aplikasi
let currentUser = JSON.parse(localStorage.getItem('pelukkata_current_user')) || null;
let stories = JSON.parse(localStorage.getItem('pelukkata_stories')) || defaultStories;
let huggedIds = JSON.parse(localStorage.getItem('pelukkata_hugs')) || [];
let currentCategory = 'all';
let searchQuery = '';
let sortOrder = 'newest';
let activeStoryId = null;

// ================= LOGIN & DAFTAR AKUN =================
function updateAuthUI() {
    const authArea = document.getElementById('authArea');
    if (!authArea) return;

    if (currentUser) {
        authArea.innerHTML = `
            <div class="user-pill">
                <span>${escapeHTML(currentUser.avatar || '🧸')} Hai, ${escapeHTML(currentUser.name)}</span>
                <button type="button" class="logout-mini-btn" onclick="logoutUser()">Keluar</button>
            </div>
        `;
    } else {
        authArea.innerHTML = `
            <button type="button" class="btn btn-outline-primary" onclick="openAuthModal('login')">
                <i data-lucide="log-in"></i> <span>Masuk / Daftar</span>
            </button>
        `;
        lucide.createIcons();
    }
}

function openAuthModal(tab = 'login') {
    closeAllModals();
    switchAuthTab(tab);
    document.getElementById('authModal').classList.add('open');
    document.getElementById('overlay').classList.add('active');
}

function switchAuthTab(tab) {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const tabLogin = document.getElementById('tabLogin');
    const tabRegister = document.getElementById('tabRegister');

    if (tab === 'login') {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
        tabLogin.classList.add('active');
        tabRegister.classList.remove('active');
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        tabLogin.classList.remove('active');
        tabRegister.classList.add('active');
    }
}

document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const identifier = document.getElementById('loginIdentifier').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;

    const users = JSON.parse(localStorage.getItem('pelukkata_users')) || [];
    const foundUser = users.find(u =>
        (u.email.toLowerCase() === identifier || u.name.toLowerCase() === identifier) &&
        u.password === password
    );

    if (!foundUser) {
        showToast('❌ Email/nama atau kata sandi belum sesuai!');
        return;
    }

    currentUser = foundUser;
    localStorage.setItem('pelukkata_current_user', JSON.stringify(currentUser));
    updateAuthUI();
    closeAllModals();
    showToast(`🌈 Selamat datang kembali, ${currentUser.name}!`);
});

document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const dorm = document.getElementById('regDorm').value.trim();
    const avatar = document.getElementById('regAvatar').value;
    const password = document.getElementById('regPassword').value;

    const users = JSON.parse(localStorage.getItem('pelukkata_users')) || [];
    if (users.some(u => u.email.toLowerCase() === email)) {
        showToast('⚠️ Email ini sudah terdaftar. Silakan masuk!');
        switchAuthTab('login');
        return;
    }

    const newUser = { name, email, dorm, avatar, password };
    users.push(newUser);
    localStorage.setItem('pelukkata_users', JSON.stringify(users));

    currentUser = newUser;
    localStorage.setItem('pelukkata_current_user', JSON.stringify(currentUser));
    updateAuthUI();
    document.getElementById('registerForm').reset();
    closeAllModals();
    showToast(`🎉 Akun berhasil dibuat! Halo, ${name}!`);
});

function logoutUser() {
    currentUser = null;
    localStorage.removeItem('pelukkata_current_user');
    updateAuthUI();
    showToast('👋 Kamu sudah keluar dari akun.');
}

// ================= CERITA & NASIhat =================
function saveStories() {
    localStorage.setItem('pelukkata_stories', JSON.stringify(stories));
}

function renderStories() {
    const grid = document.getElementById('storiesGrid');

    let filtered = stories.filter(s => {
        const matchCat = currentCategory === 'all' || s.category === currentCategory;
        const matchSearch = s.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            s.alias.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            s.mood.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCat && matchSearch;
    });

    if (sortOrder === 'most-hugged') {
        filtered.sort((a, b) => b.hugs - a.hugs);
    }

    if (filtered.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 50px 20px; background: white; border-radius: 24px; border: 2px dashed #f3e4ec;">
            <div style="font-size: 3rem; margin-bottom: 10px;">🧸</div>
            <p style="color: #6c667a;">Belum ada cerita di kategori atau pencarian ini. Yuk jadi yang pertama berbagi cerita!</p>
        </div>`;
        return;
    }

    grid.innerHTML = filtered.map(story => {
        const isHugged = huggedIds.includes(story.id);
        return `
            <article class="story-card">
                <div class="story-top">
                    <div class="author-box">
                        <div class="avatar-circle" style="background-color: ${story.avatarBg}">
                            ${story.avatar}
                        </div>
                        <div class="author-meta">
                            <h4>${escapeHTML(story.alias)}</h4>
                            <span>${story.time}</span>
                        </div>
                    </div>
                    <span class="cat-badge cat-${story.category}">${story.categoryLabel}</span>
                </div>

                <span class="mood-pill">${escapeHTML(story.mood)}</span>
                <p class="story-body">${escapeHTML(story.content)}</p>

                <div class="story-footer">
                    <button type="button" class="hug-btn ${isHugged ? 'hugged' : ''}" onclick="toggleHug(${story.id})">
                        🤗 Peluk (${story.hugs})
                    </button>
                    <button type="button" class="reply-btn" onclick="openAdviceModal(${story.id})">
                        💌 ${story.advices.length} Nasihat
                    </button>
                </div>
            </article>
        `;
    }).join('');
}

function toggleHug(id) {
    const story = stories.find(s => s.id === id);
    if (!story) return;

    if (huggedIds.includes(id)) {
        huggedIds = huggedIds.filter(item => item !== id);
        story.hugs = Math.max(0, story.hugs - 1);
    } else {
        huggedIds.push(id);
        story.hugs += 1;
        showToast('🤗 Pelukan virtual terkirim untuk pencerita!');
    }

    localStorage.setItem('pelukkata_hugs', JSON.stringify(huggedIds));
    saveStories();
    renderStories();
}

function openStoryModal(prefillMood = '') {
    closeAllModals();
    if (prefillMood) {
        document.getElementById('storyMood').value = prefillMood;
    }
    if (currentUser) {
        document.getElementById('authorAlias').value = currentUser.name;
        document.getElementById('authorAvatar').value = currentUser.avatar || '🐻';
    }
    document.getElementById('storyModal').classList.add('open');
    document.getElementById('overlay').classList.add('active');
}

function quickMood(moodText) {
    openStoryModal(moodText);
}

document.getElementById('storyForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const isAnon = document.getElementById('postAnonymously').checked;
    const aliasInput = document.getElementById('authorAlias').value.trim();
    const avatar = document.getElementById('authorAvatar').value;
    const category = document.getElementById('storyCategory').value;
    const mood = document.getElementById('storyMood').value.trim();
    const content = document.getElementById('storyContent').value.trim();

    const categoryMap = {
        homesick: { label: "🏡 Rindu Rumah", bg: "#fef3c7" },
        akademik: { label: "📚 Tekanan Belajar", bg: "#e0f2fe" },
        pertemanan: { label: "🤝 Pertemanan", bg: "#d8f8e8" },
        selflove: { label: "🌷 Pengembangan Diri", bg: "#ede9fe" }
    };

    const displayAlias = isAnon
        ? "Anonim"
        : (aliasInput || (currentUser ? currentUser.name : "Penghuni Asrama"));

    const newStory = {
        id: Date.now(),
        alias: displayAlias,
        avatar: avatar,
        avatarBg: categoryMap[category].bg,
        category: category,
        categoryLabel: categoryMap[category].label,
        mood: mood,
        time: "Baru saja",
        content: content,
        hugs: 1,
        advices: []
    };

    stories.unshift(newStory);
    saveStories();
    renderStories();
    document.getElementById('storyForm').reset();
    closeAllModals();
    showToast('✨ Ceritamu berhasil diposting dengan aman!');
});

function openAdviceModal(id) {
    closeAllModals();
    activeStoryId = id;
    const story = stories.find(s => s.id === id);
    if (!story) return;

    if (currentUser && !document.getElementById('advisorName').value) {
        document.getElementById('advisorName').value = currentUser.name;
    }

    const detailEl = document.getElementById('selectedStoryDetail');
    detailEl.innerHTML = `
        <div class="selected-story-box">
            <div class="story-top">
                <div class="author-box">
                    <div class="avatar-circle" style="background-color: ${story.avatarBg}">${story.avatar}</div>
                    <div class="author-meta">
                        <h4>${escapeHTML(story.alias)}</h4>
                        <span>${story.time} • ${story.categoryLabel}</span>
                    </div>
                </div>
                <span class="mood-pill" style="margin-bottom:0;">${escapeHTML(story.mood)}</span>
            </div>
            <p style="margin-top: 10px; font-size: 0.96rem; white-space: pre-line;">${escapeHTML(story.content)}</p>
        </div>
    `;

    renderAdviceList(story);
    document.getElementById('adviceModal').classList.add('open');
    document.getElementById('overlay').classList.add('active');
}

function renderAdviceList(story) {
    document.getElementById('adviceCount').textContent = story.advices.length;
    const listEl = document.getElementById('adviceList');

    if (story.advices.length === 0) {
        listEl.innerHTML = `<p style="text-align:center; color:#6c667a; font-size:0.88rem; padding:16px;">Belum ada balasan. Jadilah teman pertama yang memberi dukungan hangat! 🤍</p>`;
        return;
    }

    listEl.innerHTML = story.advices.map(adv => `
        <div class="advice-item">
            <div class="advice-item-head">
                <strong>🌷 ${escapeHTML(adv.advisor)}</strong>
                <span>${adv.time}</span>
            </div>
            <p>${escapeHTML(adv.text)}</p>
        </div>
    `).join('');
}

function insertTemplate(text) {
    const textarea = document.getElementById('adviceText');
    textarea.value = text;
    textarea.focus();
}

document.getElementById('adviceForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const story = stories.find(s => s.id === activeStoryId);
    if (!story) return;

    const advisor = document.getElementById('advisorName').value.trim() ||
                    (currentUser ? currentUser.name : "Teman Asrama Baik");
    const text = document.getElementById('adviceText').value.trim();

    const lowerText = text.toLowerCase();
    const foundBadWord = judgmentalWords.find(word => lowerText.includes(word));

    if (foundBadWord) {
        showToast(`🛡️ Yuk perhalus bahasamu! Hindari kata "${foundBadWord}" agar tetap suportif.`);
        return;
    }

    story.advices.unshift({
        advisor: advisor,
        time: "Baru saja",
        text: text
    });

    saveStories();
    renderAdviceList(story);
    renderStories();
    document.getElementById('adviceForm').reset();
    showToast('💌 Nasihat hangatmu telah terkirim!');
});

function openGuidelinesModal() {
    closeAllModals();
    document.getElementById('guidelinesModal').classList.add('open');
    document.getElementById('overlay').classList.add('active');
}

function closeAllModals() {
    document.getElementById('authModal').classList.remove('open');
    document.getElementById('storyModal').classList.remove('open');
    document.getElementById('adviceModal').classList.remove('open');
    document.getElementById('guidelinesModal').classList.remove('open');
    document.getElementById('overlay').classList.remove('active');
}

document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        renderStories();
    });
});

document.getElementById('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderStories();
});

document.getElementById('sortSelect').addEventListener('change', (e) => {
    sortOrder = e.target.value;
    renderStories();
});

function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    updateAuthUI();
    renderStories();
});
