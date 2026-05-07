// --- State Management ---
let state = {
    habits: []
};

const STORAGE_KEY = 'habitflow_data';

function loadState() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        state = JSON.parse(saved);
    } else {
        // Initial Demo Data
        state.habits = [
            { id: '1', name: 'Ранкова руханка', createdAt: new Date().toISOString(), completions: [getTodayStr()] },
            { id: '2', name: 'Читати 20 сторінок', createdAt: new Date().toISOString(), completions: [] },
            { id: '3', name: 'Медитація', createdAt: new Date().toISOString(), completions: [] }
        ];
        saveState();
    }
}

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    render();
}

// --- Utils ---
function getTodayStr() {
    return new Date().toISOString().split('T')[0];
}

function calculateStreak(completions) {
    if (!completions || completions.length === 0) return 0;
    
    const sortedCompletions = [...new Set(completions)].sort().reverse();
    let streak = 0;
    let checkDate = new Date();
    
    // If not completed today, start checking from yesterday
    const todayStr = getTodayStr();
    if (sortedCompletions[0] !== todayStr) {
        checkDate.setDate(checkDate.getDate() - 1);
    }

    for (let i = 0; i < sortedCompletions.length; i++) {
        const dStr = checkDate.toISOString().split('T')[0];
        if (sortedCompletions.includes(dStr)) {
            streak++;
            checkDate.setDate(checkDate.getDate() - 1);
        } else {
            break;
        }
    }
    return streak;
}

// --- UI Logic ---
const habitListEl = document.getElementById('habit-list');
const modal = document.getElementById('habit-modal');
const habitForm = document.getElementById('habit-form');
const searchInput = document.getElementById('search-input');
const filterSelect = document.getElementById('filter-select');

function render() {
    const searchTerm = searchInput.value.toLowerCase();
    const filter = filterSelect.value;
    const today = getTodayStr();

    const filteredHabits = state.habits.filter(h => {
        const matchesSearch = h.name.toLowerCase().includes(searchTerm);
        const isCompletedToday = h.completions.includes(today);
        
        if (filter === 'completed') return matchesSearch && isCompletedToday;
        if (filter === 'pending') return matchesSearch && !isCompletedToday;
        return matchesSearch;
    });

    // Update Stats
    document.getElementById('total-habits').textContent = state.habits.length;
    const completedTodayCount = state.habits.filter(h => h.completions.includes(today)).length;
    const progress = state.habits.length ? Math.round((completedTodayCount / state.habits.length) * 100) : 0;
    document.getElementById('avg-progress').textContent = `${progress}%`;
    
    const bestStreak = state.habits.reduce((max, h) => Math.max(max, calculateStreak(h.completions)), 0);
    document.getElementById('best-streak').textContent = bestStreak;

    // Render List
    if (filteredHabits.length === 0) {
        habitListEl.innerHTML = `<div class="empty-state"><p>${state.habits.length === 0 ? 'У вас ще немає звичок. Створіть першу!' : 'Нічого не знайдено'}</p></div>`;
        return;
    }

    habitListEl.innerHTML = filteredHabits.map(h => {
        const isCompleted = h.completions.includes(today);
        const streak = calculateStreak(h.completions);
        
        return `
            <div class="habit-item">
                <div class="habit-info">
                    <h3>${h.name}</h3>
                    <div class="habit-meta">
                        <span class="streak-badge">🔥 ${streak} днів</span>
                        <span>Створено: ${new Date(h.createdAt).toLocaleDateString('uk-UA')}</span>
                    </div>
                </div>
                <div class="habit-actions">
                    <button class="btn btn-ghost" onclick="editHabit('${h.id}')">✏️</button>
                    <button class="btn btn-ghost" onclick="deleteHabit('${h.id}')">🗑️</button>
                    <button class="check-btn ${isCompleted ? 'completed' : ''}" onclick="toggleHabit('${h.id}')">
                        ${isCompleted ? '✓' : ''}
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// --- Actions ---
window.toggleHabit = (id) => {
    const habit = state.habits.find(h => h.id === id);
    const today = getTodayStr();
    const index = habit.completions.indexOf(today);
    
    if (index === -1) {
        habit.completions.push(today);
    } else {
        habit.completions.splice(index, 1);
    }
    saveState();
};

window.deleteHabit = (id) => {
    if (confirm('Ви впевнені, що хочете видалити цю звичку?')) {
        state.habits = state.habits.filter(h => h.id !== id);
        saveState();
    }
};

window.editHabit = (id) => {
    const habit = state.habits.find(h => h.id === id);
    document.getElementById('habit-id').value = habit.id;
    document.getElementById('habit-name').value = habit.name;
    document.getElementById('modal-title').textContent = 'Редагувати звичку';
    modal.style.display = 'flex';
};

document.getElementById('add-habit-btn').onclick = () => {
    document.getElementById('habit-id').value = '';
    document.getElementById('habit-form').reset();
    document.getElementById('modal-title').textContent = 'Створити звичку';
    modal.style.display = 'flex';
};

document.getElementById('close-modal').onclick = () => modal.style.display = 'none';

habitForm.onsubmit = (e) => {
    e.preventDefault();
    const id = document.getElementById('habit-id').value;
    const name = document.getElementById('habit-name').value.trim();
    const nameError = document.getElementById('name-error');

    // Validation
    const isDuplicate = state.habits.some(h => h.name.toLowerCase() === name.toLowerCase() && h.id !== id);
    if (isDuplicate || name.length < 3) {
        nameError.style.display = 'block';
        return;
    }
    nameError.style.display = 'none';

    if (id) {
        const habit = state.habits.find(h => h.id === id);
        habit.name = name;
    } else {
        state.habits.push({
            id: Date.now().toString(),
            name: name,
            createdAt: new Date().toISOString(),
            completions: []
        });
    }

    saveState();
    modal.style.display = 'none';
};

document.getElementById('reset-btn').onclick = () => {
    if (confirm('Це видалить всі ваші дані. Продовжити?')) {
        localStorage.removeItem(STORAGE_KEY);
        location.reload();
    }
};

searchInput.oninput = render;
filterSelect.onchange = render;

// Init
loadState();
render();
