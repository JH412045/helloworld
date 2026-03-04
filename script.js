// 資料庫：多國語言設定
const translations = {
    "zh-TW": {
        hello: "你好，世界",
        morning: "早安，願你有個美好的一天",
        afternoon: "午安，休息一下喝杯茶吧",
        evening: "晚安，今天辛苦了",
        btn: "聆聽問候",
        locale: "zh-TW"
    },
    "en-US": {
        hello: "Hello, World",
        morning: "Good Morning, have a lovely day",
        afternoon: "Good Afternoon, time for a break",
        evening: "Good Evening, rest well",
        btn: "Listen",
        locale: "en-US"
    },
    "ja-JP": {
        hello: "こんにちは、世界",
        morning: "おはようございます、良い一日を",
        afternoon: "こんにちは、お茶でもいかがですか",
        evening: "こんばんは、お疲れ様でした",
        btn: "聞く",
        locale: "ja-JP"
    },
    "fr-FR": {
        hello: "Bonjour le monde",
        morning: "Bonjour, passez une belle journée",
        afternoon: "Bon après-midi, prenez une pause",
        evening: "Bonsoir, reposez-vous bien",
        btn: "Écouter",
        locale: "fr-FR"
    }
};

// DOM 元素
const els = {
    lang: document.getElementById('langSelect'),
    theme: document.getElementById('themeBtn'),
    time: document.getElementById('timeDisplay'),
    greeting: document.getElementById('greetingText'),
    sub: document.getElementById('subText'),
    btn: document.getElementById('speakBtn'),
    btnText: document.getElementById('btnText'),
    icon: document.querySelector('.theme-toggle i')
};

// 狀態管理
let state = {
    lang: 'zh-TW',
    theme: 'light'
};

// 1. 強大功能：即時時間顯示
function updateTime() {
    const now = new Date();
    els.time.textContent = now.toLocaleTimeString(state.lang === 'en-US' ? 'en-US' : 'zh-Hant', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
    });
}

// 2. 邏輯判斷：根據時間決定問候語
function getTimePeriod() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 18) return 'afternoon';
    return 'evening';
}

// 3. 視覺特效：打字機效果
function typeWriter(element, text, speed = 50) {
    element.innerHTML = "";
    let i = 0;
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// 更新畫面內容
function updateContent(animate = false) {
    const t = translations[state.lang];
    const period = getTimePeriod();
    
    // 更新按鈕文字
    els.btnText.textContent = t.btn;
    
    // 如果需要動畫（例如切換語言時），使用打字機效果
    if (animate) {
        typeWriter(els.greeting, t.hello);
        els.sub.style.opacity = 0;
        setTimeout(() => {
            els.sub.textContent = t[period];
            els.sub.style.opacity = 1;
        }, t.hello.length * 50 + 200);
    } else {
        els.greeting.textContent = t.hello;
        els.sub.textContent = t[period];
    }
}

// 4. 強大功能：語音合成 (Text-to-Speech)
function speak() {
    if (!window.speechSynthesis) return; // 瀏覽器不支援

    const t = translations[state.lang];
    const period = getTimePeriod();
    const textToSpeak = `${t.hello}. ${t[period]}`;

    // 取消正在播放的語音
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = t.locale;
    utterance.rate = 0.9; // 稍微慢一點比較溫馨
    utterance.pitch = 1.1; // 稍微高一點比較親切

    window.speechSynthesis.speak(utterance);
    
    // 按鈕簡單的動畫回饋
    els.btn.style.transform = "scale(0.95)";
    setTimeout(() => els.btn.style.transform = "scale(1)", 150);
}

// 5. 強大功能：主題切換
function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    document.body.setAttribute('data-theme', state.theme);
    
    // 切換圖標
    if (state.theme === 'dark') {
        els.icon.className = 'fas fa-moon';
    } else {
        els.icon.className = 'fas fa-sun';
    }
}

// 事件監聽
els.lang.addEventListener('change', (e) => {
    state.lang = e.target.value;
    updateContent(true); // 切換語言時觸發打字動畫
});

els.theme.addEventListener('click', toggleTheme);

els.btn.addEventListener('click', speak);

// 初始化
setInterval(updateTime, 1000);
updateTime();
updateContent(true);