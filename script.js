// --- POMODORO TIMER LOGIC ---
let timeLeft = 25 * 60;
let timerId = null;
let isRunning = false;

const timerDisplay = document.getElementById('timer-display');
const timerBtn = document.getElementById('timer-btn');
const modalOverlay = document.getElementById('modal-overlay');

function updateDisplay() {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    timerDisplay.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function toggleTimer() {
    if (isRunning) {
        clearInterval(timerId);
        timerBtn.textContent = "Resume Session";
        isRunning = false;
    } else {
        isRunning = true;
        timerBtn.textContent = "Pause Session";
        timerId = setInterval(() => {
            timeLeft--;
            updateDisplay();
            if (timeLeft <= 0) {
                clearInterval(timerId);
                completeSession();
            }
        }, 1000);
    }
}

function resetTimer() {
    clearInterval(timerId);
    timeLeft = 25 * 60;
    isRunning = false;
    timerBtn.textContent = "Start Session";
    updateDisplay();
}

function completeSession() {
    modalOverlay.style.display = 'flex';
    addTree();
}

// --- FOCUS FOREST LOGIC ---
const forestGrid = document.getElementById('forest-grid');
const treeEmojis = ['🌲', '🌳', '🌴', '🎄', '🌿', '🌱'];

function addTree() {
    const tree = document.createElement('div');
    tree.className = 'tree';
    tree.textContent = treeEmojis[Math.floor(Math.random() * treeEmojis.length)];
    tree.title = `Day ${forestGrid.children.length + 1} - Focus session completed`;
    forestGrid.appendChild(tree);
}

// Initialize mock trees for the 7-day streak
for (let i = 0; i < 7; i++) {
    addTree();
}

// --- REFLECTION LOGIC ---
const reflectionLog = document.getElementById('reflection-log');

function saveReflection(mood) {
    modalOverlay.style.display = 'none';
    
    const logItem = document.createElement('div');
    logItem.className = 'log-item';
    logItem.style.background = '#f8fafc';
    logItem.style.padding = '15px';
    logItem.style.borderRadius = '8px';
    logItem.style.marginBottom = '10px';
    logItem.style.borderLeft = '4px solid var(--primary)';

    const now = new Date();
    logItem.innerHTML = `
        <div style="display: flex; justify-content: space-between;">
            <strong>${mood}</strong>
            <small>${now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</small>
        </div>
        <p style="font-size: 0.9rem; color: #64748b;">Pomodoro session successfully logged.</p>
    `;
    
    reflectionLog.prepend(logItem);
    resetTimer();
}

// --- MOCK PARTNER SEARCH ---
function findPartner() {
    const resultsContainer = document.getElementById('partner-results');
    const subject = document.getElementById('subject-select').value || 'General Study';
    
    // Simple UI feedback
    const btn = event.target;
    btn.textContent = "Searching...";
    btn.disabled = true;

    setTimeout(() => {
        const names = ["Jordan Smith", "Maria Garcia", "Kenji Sato", "Lisa Wang"];
        const randomName = names[Math.floor(Math.random() * names.length)];
        
        const cardHTML = `
            <div class="card partner-card" style="animation: slideUp 0.4s ease-out">
                <div class="card-header">
                    <div class="user-info">
                        <div class="avatar sm" style="background:#6366f1"></div>
                        <div>
                            <h4>${randomName}</h4>
                            <span>Studying: ${subject}</span>
                        </div>
                    </div>
                    <span class="status-dot"></span>
                </div>
                <p>Hey! I'm about to start a deep focus session. Want to join?</p>
                <button class="btn-outline full-width" onclick="window.open('https://meet.google.com')">Join Study Room</button>
            </div>
        `;
        
        resultsContainer.innerHTML = cardHTML + resultsContainer.innerHTML;
        btn.textContent = "Find Partner";
        btn.disabled = false;
    }, 1000);
}

// --- SMOOTH SCROLLING ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});