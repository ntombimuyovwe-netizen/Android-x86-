// Update 24-hour clock in status bar first so it always shows your local device time
function updateClock() {
    const clockEl = document.getElementById('clock');
    if (!clockEl) return;
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    clockEl.textContent = `${hours}:${mins}`;
}
updateClock();
setInterval(updateClock, 1000);

// List of installed applications
const apps = [
    {
        id: "browser",
        name: "Browser",
        icon: "🌐",
        color: "#06b6d4",
        render: () => `
            <div style="display: flex; flex-direction: column; gap: 16px; max-width: 500px; margin: 0 auto;">
                <div style="display: flex; gap: 8px;">
                    <input id="browser-url" type="text" placeholder="Enter URL (e.g. https://example.com)"
                        style="flex: 1; padding: 12px; border-radius: 10px; border: 1px solid #333; background: #1e1e1e; color: white; font-size: 15px; user-select: text;">
                    <button onclick="openWebPage()"
                        style="padding: 12px 18px; border-radius: 10px; border: none; background: #06b6d4; color: #000; font-weight: bold; cursor: pointer;">
                        Go
                    </button>
                </div>

                <div style="background: #1a1a1a; padding: 14px; border-radius: 12px;">
                    <div style="font-size: 13px; color: #aaa; margin-bottom: 10px;">Quick Links</div>
                    <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                        <button onclick="launchUrl('https://github.com')" style="padding: 8px 12px; border-radius: 8px; border: none; background: #2c2c2c; color: white; cursor: pointer;">GitHub</button>
                        <button onclick="launchUrl('https://developer.mozilla.org')" style="padding: 8px 12px; border-radius: 8px; border: none; background: #2c2c2c; color: white; cursor: pointer;">MDN Docs</button>
                        <button onclick="launchUrl('https://duckduckgo.com')" style="padding: 8px 12px; border-radius: 8px; border: none; background: #2c2c2c; color: white; cursor: pointer;">DuckDuckGo</button>
                    </div>
                </div>

                <p id="browser-status" style="font-size: 13px; color: #9ca3af;">
                    Opens sites directly in a new window so they never get blocked.
                </p>
            </div>
        `
    },
    {
        id: "notes",
        name: "Notes",
        icon: "📝",
        color: "#f59e0b",
        render: () => `
            <textarea class="notes-pad" id="note-box" placeholder="Type your notes here...">${localStorage.getItem('android_note') || ''}</textarea>
        `,
        onMount: () => {
            const box = document.getElementById('note-box');
            box.addEventListener('input', () => {
                localStorage.setItem('android_note', box.value);
            });
        }
    },
    {
        id: "calculator",
        name: "Calculator",
        icon: "🧮",
        color: "#10b981",
        render: () => `
            <div class="calc-grid">
                <div class="calc-display" id="calc-screen">0</div>
                <button class="calc-btn" onclick="calcPress('7')">7</button>
                <button class="calc-btn" onclick="calcPress('8')">8</button>
                <button class="calc-btn" onclick="calcPress('9')">9</button>
                <button class="calc-btn op" onclick="calcPress('/')">÷</button>
                <button class="calc-btn" onclick="calcPress('4')">4</button>
                <button class="calc-btn" onclick="calcPress('5')">5</button>
                <button class="calc-btn" onclick="calcPress('6')">6</button>
                <button class="calc-btn op" onclick="calcPress('*')">×</button>
                <button class="calc-btn" onclick="calcPress('1')">1</button>
                <button class="calc-btn" onclick="calcPress('2')">2</button>
                <button class="calc-btn" onclick="calcPress('3')">3</button>
                <button class="calc-btn op" onclick="calcPress('-')">−</button>
                <button class="calc-btn" onclick="calcClear()">C</button>
                <button class="calc-btn" onclick="calcPress('0')">0</button>
                <button class="calc-btn op" onclick="calcEquals()">=</button>
                <button class="calc-btn op" onclick="calcPress('+')">+</button>
            </div>
        `
    },
    {
        id: "terminal",
        name: "Terminal",
        icon: "💻",
        color: "#374151",
        render: () => `
            <div style="font-family: monospace; color: #00ff66;">
                <p>Android Web Shell v1.0</p>
                <p>System Ready. All modules online.</p>
                <br>
                <p>> status</p>
                <p style="color: #fff;">CPU: OK | Memory: OK | Storage: Local</p>
            </div>
        `
    },
    {
        id: "settings",
        name: "Settings",
        icon: "⚙️",
        color: "#3b82f6",
        render: () => `
            <div style="display: flex; flex-direction: column; gap: 14px;">
                <div style="background: #1f1f1f; padding: 16px; border-radius: 12px;">
                    <strong>Wallpaper Theme</strong><br><br>
                    <button onclick="setBg('linear-gradient(135deg, #0f2027, #203a43, #2c5364)')" style="padding:8px 12px; margin-right:8px;">Ocean</button>
                    <button onclick="setBg('linear-gradient(135deg, #1e130c, #9a8478)')" style="padding:8px 12px; margin-right:8px;">Bronze</button>
                    <button onclick="setBg('linear-gradient(135deg, #141e30, #243b55)')" style="padding:8px 12px;">Midnight</button>
                </div>
                <div style="background: #1f1f1f; padding: 16px; border-radius: 12px;">
                    <strong>About System</strong>
                    <p style="color: #aaa; margin-top: 6px;">HTML5 & JavaScript Android Launcher</p>
                </div>
            </div>
        `
    }
];

// Build the home screen icons
const homeScreen = document.getElementById('home-screen');
const appWindow = document.getElementById('app-window');
const appBody = document.getElementById('app-body');
const appTitleText = document.getElementById('app-title-text');
const appTitleIcon = document.getElementById('app-title-icon');

apps.forEach(app => {
    const item = document.createElement('div');
    item.className = 'app-shortcut';
    item.innerHTML = `
        <div class="app-icon" style="background: ${app.color};">${app.icon}</div>
        <div class="app-label">${app.name}</div>
    `;
    item.onclick = () => openApp(app);
    homeScreen.appendChild(item);
});

// Open clicked app
function openApp(app) {
    appTitleIcon.textContent = app.icon;
    appTitleText.textContent = app.name;
    appBody.innerHTML = app.render();
    appWindow.style.display = 'flex';
    if (app.onMount) app.onMount();
}

// Close app and return to Home Screen
function goHome() {
    appWindow.style.display = 'none';
    appBody.innerHTML = '';
}

// Settings Wallpaper Helper
function setBg(gradient) {
    document.body.style.background = gradient;
}

// Browser Helpers
function launchUrl(rawUrl) {
    let url = rawUrl.trim();
    if (!url) return;
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        url = "https://" + url;
    }
    document.getElementById("browser-status").textContent = "Opened: " + url;
    window.open(url, "_blank", "noopener,noreferrer");
}

function openWebPage() {
    const input = document.getElementById("browser-url");
    if (input) {
        launchUrl(input.value);
    }
}

// Calculator Helpers
let calcInput = "";
function calcPress(val) {
    calcInput += val;
    document.getElementById('calc-screen').textContent = calcInput;
}
function calcClear() {
    calcInput = "";
    document.getElementById('calc-screen').textContent = "0";
}
function calcEquals() {
    try {
        calcInput = String(eval(calcInput));
        document.getElementById('calc-screen').textContent = calcInput;
    } catch {
        document.getElementById('calc-screen').textContent = "Error";
        calcInput = "";
    }
}
