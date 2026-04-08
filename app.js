// Rina's Fitness & Diet Plan Data
const planData = [
    {
        day: "星期一",
        type: "胸背燃脂訓練",
        time: "19:00",
        duration: "60 mins",
        difficulty: "中上",
        tasks: [
            { id: "m1", name: "暖身 (快走/慢跑)", time: "10 min" },
            { id: "m2", name: "槓鈴臥推 (4組 x 10次)", time: "10 min" },
            { id: "m3", name: "滑輪下拉 (4組 x 12次)", time: "10 min" },
            { id: "m4", name: "啞鈴飛鳥 + 划船超級組 (3組)", time: "15 min" },
            { id: "m5", name: "收操伸展", time: "5 min" }
        ]
    },
    {
        day: "星期二",
        type: "下肢臀腿爆發",
        time: "19:00",
        duration: "60 mins",
        difficulty: "高",
        tasks: [
            { id: "t1", name: "暖身伸展 + 啟動臀部", time: "10 min" },
            { id: "t2", name: "深蹲 (4組 x 8-10次)", time: "15 min" },
            { id: "t3", name: "保加利亞分腿蹲 (3組 x 10次)", time: "15 min" },
            { id: "t4", name: "羅馬尼亞硬舉 RDL (3組)", time: "10 min" },
            { id: "t5", name: "冷卻伸展", time: "10 min" }
        ]
    },
    {
        day: "星期三",
        type: "核心與有氧修復",
        time: "19:00",
        duration: "45 mins",
        difficulty: "低",
        tasks: [
            { id: "w1", name: "核心微燃 (捲腹/平板撐)", time: "15 min" },
            { id: "w2", name: "中低強度有氧 (爬樓梯/快走)", time: "20 min" },
            { id: "w3", name: "瑜珈伸展", time: "10 min" }
        ]
    },
    {
        day: "星期四",
        type: "肩手增肌塑形",
        time: "19:00",
        duration: "50 mins",
        difficulty: "中",
        tasks: [
            { id: "th1", name: "暖身", time: "5 min" },
            { id: "th2", name: "啞鈴肩推 (4組 x 10次)", time: "12 min" },
            { id: "th3", name: "側平舉 (4組 x 15次)", time: "10 min" },
            { id: "th4", name: "二頭/三頭超級組", time: "15 min" },
            { id: "th5", name: "肩部伸展", time: "8 min" }
        ]
    },
    {
        day: "星期五",
        type: "全身 HIIT 燃脂",
        time: "19:00",
        duration: "30 mins",
        difficulty: "極高",
        tasks: [
            { id: "f1", name: "動態暖身", time: "5 min" },
            { id: "f2", name: "波比跳 (45s 做/15s 休息 x 5)", time: "5 min" },
            { id: "f3", name: "戰繩 或 壺鈴擺盪", time: "10 min" },
            { id: "f4", name: "跳繩/原地高抬腿", time: "5 min" },
            { id: "f5", name: "緩和拉伸", time: "5 min" }
        ]
    },
    {
        day: "星期六",
        type: "戶外有氧/長距離",
        time: "假日彈性",
        duration: "60 mins",
        difficulty: "中",
        tasks: [
            { id: "s1", name: "騎單車 / 慢跑 / 游泳", time: "50 min" },
            { id: "s2", name: "全身深層放鬆拉筋", time: "10 min" }
        ]
    },
    {
        day: "星期日",
        type: "完全休息計畫",
        time: "假日",
        duration: "-",
        difficulty: "極低",
        tasks: [
            { id: "su1", name: "備餐規劃", time: "-" },
            { id: "su2", name: "泡澡、休息", time: "-" }
        ]
    }
];

// Reorganized Diet Plan by Day
const dietPlan = [
    { day: "星期一", content: "早餐：無糖豆漿 + 燕麥40g + 水煮蛋2顆\n午餐：糙米飯1碗 + 烤雞胸150g + 深綠蔬菜\n晚餐：乳清1份 + 鮭魚120g + 地瓜1顆" },
    { day: "星期二", content: "早餐：黑咖啡 + 烤吐司 + 炒蛋2顆\n午餐：蕎麥麵 + 瘦豬肉片 + 和風沙拉\n晚餐：乳清1份 + 嫩煎牛排100g + 炒菠菜" },
    { day: "星期三", content: "早餐：希臘優格 + 堅果一小把\n午餐：鮭魚炒飯 (少油) + 番茄豆腐湯\n晚餐：雞肉沙拉 + 水煮蛋1顆" },
    { day: "星期四", content: "早餐：無糖豆漿 + 燕麥40g + 水煮蛋2顆\n午餐：烤雞腿便當 (去皮) + 青菜\n晚餐：乳清1份 + 鱸魚排 + 烤杏鮑菇" },
    { day: "星期五", content: "早餐：黑咖啡 + 香蕉1根 + 雞胸肉片\n午餐：五穀飯 + 蝦仁炒蛋 + 燙青菜\n晚餐：乳清1份 + 雞胸肉蔬菜捲" },
    { day: "星期六", content: "早餐：起司歐姆蛋 + 無糖拿鐵\n午餐：Cheat Meal (欺騙餐) 吃你想吃的！\n晚餐：輕食沙拉或水果盤，多喝水！" },
    { day: "星期日", content: "早餐：水煮蛋2顆 + 地瓜1顆\n午餐：清蒸魚片 + 糙米飯半碗\n晚餐：海鮮豆腐鍋 (不喝湯)" }
];

const rinaQuotes = [
    "太讚了吧！汗水可是脂肪的眼淚啊！💦",
    "做得好！今天又往理想體態邁進一步囉！🔥",
    "不要放棄！Rina 在看著你喔👀💛",
    "超級棒！我都為你感到驕傲了！💪",
    "這組動作很吃力吧？你撐過來了，好厲害！🌟",
    "喝點水休息一下，你今天表現滿分！100分！💯",
    "肌肉正在微微發抖對吧？這就是變強的證明！",
    "做完啦！快給自己一個大大的掌聲！👏"
];

// App State
let currentDayIndex = null;
let timerInterval = null;
let secondsElapsed = 0;
let isTimerRunning = false;
let currentSets = 0;

// DOM Elements
const calendarGrid = document.getElementById('calendar-grid');
const dietContainer = document.getElementById('diet-plan');
const modal = document.getElementById('workout-modal');
const closeModalBtn = document.getElementById('close-modal');
const modalDayTitle = document.getElementById('modal-day-title');
const modalTypeBadge = document.getElementById('modal-type-badge');
const todoList = document.getElementById('todo-list');
const toastContainer = document.getElementById('toast-container');

// Timer DOM
const timerDisplay = document.getElementById('timer-display');
const timerStart = document.getElementById('timer-start');
const timerPause = document.getElementById('timer-pause');
const timerReset = document.getElementById('timer-reset');

// Sets DOM
const setMinus = document.getElementById('set-minus');
const setPlus = document.getElementById('set-plus');
const setCount = document.getElementById('set-count');

// Initialize
function init() {
    renderCalendar();
    renderDiet();
    setupEventListeners();
}

function renderCalendar() {
    planData.forEach((dayData, index) => {
        const card = document.createElement('div');
        card.className = 'day-card';
        card.innerHTML = `
            <div class="card-header">
                <span class="day-name">${dayData.day}</span>
                <span class="badge" style="background: var(--primary-color);">${dayData.time}</span>
            </div>
            <div class="workout-type" style="margin-bottom:0.8rem;">${dayData.type}</div>
            <div class="card-details">
                <span>⏱ ${dayData.duration}</span>
                <span>🔥 難度：${dayData.difficulty}</span>
            </div>
        `;
        card.addEventListener('click', () => openModal(index));
        calendarGrid.appendChild(card);
    });
}

function renderDiet() {
    dietPlan.forEach(diet => {
        const d = document.createElement('div');
        d.className = 'diet-card';
        d.innerHTML = `
            <div class="diet-day">${diet.day}</div>
            <div class="diet-content">${diet.content}</div>
        `;
        dietContainer.appendChild(d);
    });
}

function openModal(index) {
    currentDayIndex = index;
    const data = planData[index];
    
    modalDayTitle.textContent = data.day;
    modalTypeBadge.textContent = data.type;
    
    // Render todos
    todoList.innerHTML = '';
    data.tasks.forEach((task, tIndex) => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        li.dataset.taskId = task.id;
        li.innerHTML = `
            <div class="todo-checkbox"></div>
            <div class="todo-text">${task.name}</div>
            <div class="todo-meta">${task.time}</div>
        `;
        li.addEventListener('click', () => toggleTaskCompleted(li));
        todoList.appendChild(li);
    });

    // Reset Timer and Sets
    resetTimer();
    currentSets = 0;
    updateSetDisplay();

    modal.classList.add('active');
}

function closeAppModal() {
    modal.classList.remove('active');
    pauseTimer();
}

function setupEventListeners() {
    closeModalBtn.addEventListener('click', closeAppModal);
    modal.addEventListener('click', (e) => {
        if(e.target === modal) closeAppModal();
    });

    timerStart.addEventListener('click', startTimer);
    timerPause.addEventListener('click', pauseTimer);
    timerReset.addEventListener('click', resetTimer);

    setMinus.addEventListener('click', () => {
        if(currentSets > 0) {
            currentSets--;
            updateSetDisplay();
        }
    });

    setPlus.addEventListener('click', () => {
        currentSets++;
        updateSetDisplay();
        showToast(`太棒了！完成第 ${currentSets} 組！繼續保持節奏！💪`);
    });
}

function updateSetDisplay() {
    setCount.textContent = currentSets;
}

// Todo Logic
function toggleTaskCompleted(element) {
    if (element.classList.contains('completed')) {
        element.classList.remove('completed');
        return;
    }
    
    element.classList.add('completed');
    
    const allItems = todoList.querySelectorAll('.todo-item');
    const completedItems = todoList.querySelectorAll('.todo-item.completed');
    
    if (allItems.length === completedItems.length) {
        showToast("🔥 太神啦！今天的任務全部完成囉！超棒的，快去洗個澡休息吧！");
    } else {
        const quote = rinaQuotes[Math.floor(Math.random() * rinaQuotes.length)];
        showToast(quote);
    }
}

// Toast Notification Logic
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <img src="./assets/rina.png" alt="Rina" class="toast-avatar">
        <div style="font-weight:600; font-size:0.9rem; line-height:1.4;">${message}</div>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// Timer Logic
function updateTimerDisplay() {
    const m = Math.floor(secondsElapsed / 60).toString().padStart(2, '0');
    const s = (secondsElapsed % 60).toString().padStart(2, '0');
    timerDisplay.textContent = `${m}:${s}`;
}

function startTimer() {
    if(isTimerRunning) return;
    isTimerRunning = true;
    timerInterval = setInterval(() => {
        secondsElapsed++;
        updateTimerDisplay();
    }, 1000);
}

function pauseTimer() {
    if(!isTimerRunning) return;
    isTimerRunning = false;
    clearInterval(timerInterval);
}

function resetTimer() {
    pauseTimer();
    secondsElapsed = 0;
    updateTimerDisplay();
}

// Boot up
document.addEventListener('DOMContentLoaded', init);
