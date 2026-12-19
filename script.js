let splashDismissed = false;
let splashCleanupTimer = null;
let orbBurstTimer = null;

function playFourOrbsTransition(onComplete) {
    clearTimeout(orbBurstTimer);
    const existingLayer = document.getElementById('four-orbs-layer');
    if (existingLayer) existingLayer.remove();

    const orbConfigs = [
        { cls: 'orb-burst-1', bg: 'from-blue-600 to-cyan-500', icon: '🤖', label: 'الوحدة الأولى' },
        { cls: 'orb-burst-2', bg: 'from-emerald-600 to-teal-500', icon: '🛡️', label: 'الوحدة الثانية' },
        { cls: 'orb-burst-3', bg: 'from-violet-600 to-purple-500', icon: '🌐', label: 'الوحدة الثالثة' },
        { cls: 'orb-burst-4', bg: 'from-amber-500 to-orange-500', icon: '🎨', label: 'الوحدة الرابعة' }
    ];

    const layer = document.createElement('div');
    layer.id = 'four-orbs-layer';
    layer.className = 'fixed inset-0 z-[95] pointer-events-none overflow-hidden';

    layer.innerHTML = orbConfigs.map((orb, idx) => `
        <div class="fixed left-1/2 top-1/2 w-28 h-28 rounded-full bg-gradient-to-br ${orb.bg} shadow-2xl flex items-center justify-center gap-2 text-white border-2 border-white/40 ${orb.cls}" style="z-index: ${20 - idx};">
            <span class="text-2xl sm:text-3xl shrink-0">${orb.icon}</span>
            <span class="text-xs sm:text-sm font-black whitespace-nowrap opacity-95">${orb.label}</span>
        </div>
    `).join('');

    document.body.appendChild(layer);

    if (typeof onComplete === 'function') {
        setTimeout(onComplete, 480);
    }

    orbBurstTimer = setTimeout(() => {
        layer.remove();
    }, 680);
}

function showWelcomeSplash() {
    clearTimeout(splashCleanupTimer);
    splashDismissed = false;

    const existingSplash = document.getElementById('welcome-splash');
    if (existingSplash) {
        existingSplash.remove();
    }

    const splash = document.createElement('div');
    splash.id = 'welcome-splash';
    splash.className = 'fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white px-4 overflow-hidden select-none';
    splash.innerHTML = `
        <div class="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-blue-500/20 blur-3xl animate-pulse-glow"></div>
        <div class="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-indigo-500/25 blur-3xl animate-pulse-glow"></div>

        <div class="relative z-10 max-w-xl w-full text-center bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-8 sm:p-11 shadow-2xl fade-in">
            <div class="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-cyan-400 flex items-center justify-center text-4xl shadow-lg shadow-blue-500/30 animate-float-slow">
                🤖
            </div>

            <h2 class="animate-welcome-line text-lg sm:text-2xl font-bold leading-relaxed text-blue-100/95 mb-3">
                مرحباً بك في موقع لتعلم البرمجة والذكاء الاصطناعي
            </h2>

            <p class="animate-teacher-line text-3xl sm:text-5xl font-black leading-tight bg-gradient-to-l from-cyan-300 via-white to-blue-200 bg-clip-text text-transparent mb-3">
                أستاذ/ خالد طعيمة
            </p>

            <p class="animate-grade-line text-sm sm:text-lg font-extrabold text-blue-200/90 tracking-wide mb-8">
                للصف الثاني البكالوريا
            </p>

            <button type="button" onclick="dismissWelcomeSplash()" class="animate-start-cta w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-l from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-black text-base sm:text-lg shadow-xl shadow-blue-600/30 hover:scale-[1.02] active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 cursor-pointer">
                <span>ابدأ التعلم</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M15 19l-7-7 7-7"></path></svg>
            </button>
        </div>
    `;

    document.body.prepend(splash);
}

function replayWelcomeSplash() {
    showWelcomeSplash();
}

function dismissWelcomeSplash() {
    if (splashDismissed) return;
    splashDismissed = true;
    clearTimeout(splashCleanupTimer);

    const whiteScreen = document.createElement('div');
    whiteScreen.id = 'white-canvas-flash';
    whiteScreen.className = 'fixed inset-0 z-[92] bg-white dark:bg-slate-950 transition-opacity duration-500 pointer-events-none';
    document.body.appendChild(whiteScreen);

    const splash = document.getElementById('welcome-splash');
    if (splash) {
        splash.classList.add('splash-exit');
        splashCleanupTimer = setTimeout(() => {
            splash.remove();
        }, 320);
    }

    setTimeout(() => {
        playFourOrbsTransition(() => {
            renderUnits(true);
            whiteScreen.style.opacity = '0';
            setTimeout(() => whiteScreen.remove(), 500);
        });
    }, 180);
}