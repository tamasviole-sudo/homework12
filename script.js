// ========== 1. УПРАВЛЕНИЕ ЗАМЕТКАМИ ==========
let notes = [];
const notesList = document.getElementById('notesList');
const noteForm = document.getElementById('noteForm');
const noteInput = document.getElementById('noteText');
const errorDiv = document.getElementById('formError');
const countSpan = document.getElementById('notesCount');

// Валидация (не пусто и не длиннее 100 символов)
function validate(text) {
    const trimmed = text.trim();
    if (!trimmed) return 'Заметка не может быть пустой';
    if (trimmed.length > 100) return 'Максимум 100 символов';
    return null;
}

// Защита от XSS
function escapeHtml(str) {
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

// Отрисовка списка заметок
function render() {
    notesList.innerHTML = '';
    if (notes.length === 0) {
        notesList.innerHTML = '<li class="note-item" style="justify-content:center;">✨ Пока пусто ✨</li>';
    } else {
        notes.forEach(note => {
            const li = document.createElement('li');
            li.className = 'note-item';
            li.innerHTML = `<span class="note-text">${escapeHtml(note.text)}</span>
                            <button class="delete-btn" data-id="${note.id}">🗑 Удалить</button>`;
            notesList.appendChild(li);
        });
    }
    countSpan.textContent = notes.length;
}

// Добавление заметки
function addNote(text) {
    const error = validate(text);
    if (error) {
        errorDiv.textContent = error;
        return false;
    }
    errorDiv.textContent = '';
    notes.push({ id: Date.now(), text: text.trim() });
    render();
    return true;
}

// Удаление заметки
function deleteNote(id) {
    notes = notes.filter(n => n.id !== id);
    render();
    // Всплывающее уведомление
    const msg = document.createElement('div');
    msg.textContent = '✓ Заметка удалена';
    msg.style.cssText = 'position:fixed; bottom:20px; right:20px; background:#7d5e4e; color:white; padding:6px 16px; border-radius:40px; font-size:0.8rem; z-index:999;';
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 1200);
}

// Обработчики событий для заметок
noteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (addNote(noteInput.value)) noteInput.value = '';
});

notesList.addEventListener('click', (e) => {
    const btn = e.target.closest('.delete-btn');
    if (btn) deleteNote(Number(btn.dataset.id));
});

noteInput.addEventListener('input', () => {
    errorDiv.textContent = validate(noteInput.value) || '';
});

// Демо-заметки при загрузке
['🌱 Практика благодарности', '📖 Прочитать книгу', '🎨 Нарисовать скетч'].forEach(t => addNote(t));

// ========== 2. СЛАЙДЕР ИЗОБРАЖЕНИЙ ==========
const images = [
    'https://picsum.photos/id/104/500/300',
    'https://picsum.photos/id/15/500/300',
    'https://picsum.photos/id/26/500/300',
    'https://picsum.photos/id/96/500/300',
    'https://picsum.photos/id/169/500/300'
];
let current = 0;
const sliderImg = document.getElementById('sliderImage');
const prevBtn = document.getElementById('prevSlide');
const nextBtn = document.getElementById('nextSlide');
const dotsDiv = document.getElementById('sliderDots');

function updateSlider() {
    sliderImg.src = images[current];
    document.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === current);
    });
}

function createDots() {
    dotsDiv.innerHTML = '';
    images.forEach((_, idx) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        dot.addEventListener('click', () => { current = idx; updateSlider(); });
        dotsDiv.appendChild(dot);
    });
    updateSlider();
}

prevBtn.addEventListener('click', () => {
    current = (current - 1 + images.length) % images.length;
    updateSlider();
});

nextBtn.addEventListener('click', () => {
    current = (current + 1) % images.length;
    updateSlider();
});

createDots();

// ========== 3. МОДАЛЬНОЕ ОКНО ==========
const modal = document.getElementById('modal');
const openBtn = document.getElementById('openModalBtn');
const closeBtn = document.getElementById('closeModalBtn');

openBtn.addEventListener('click', () => modal.style.display = 'flex');
closeBtn.addEventListener('click', () => modal.style.display = 'none');
modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.style.display === 'flex') modal.style.display = 'none'; });