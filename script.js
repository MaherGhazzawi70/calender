const calendar = document.getElementById('calendar');
const currentMonthEl = document.getElementById('currentMonth');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');
const selectedDateEl = document.getElementById('selectedDate');
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

let currentDate = new Date();
let selectedDate = null;
let todos = {};

const monthNames = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 
                   'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const dayNames = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

function renderCalendar() {
    calendar.innerHTML = '';
    
    dayNames.forEach(day => {
        const dayNameEl = document.createElement('div');
        dayNameEl.className = 'day-name';
        dayNameEl.textContent = day;
        calendar.appendChild(dayNameEl);
        
    });

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    
    currentMonthEl.textContent = `${monthNames[month]} ${year}`;
    
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    console.log(firstDay);
    
    console.log(daysInPrevMonth);
    
    
    console.log(new Date(2001,11,13).getDay());
    
    
    
    for (let i = firstDay - 1; i >= 0; i--) {
        const dayEl = createDayElement(daysInPrevMonth - i, true);
        calendar.appendChild(dayEl); 
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
        const dayEl = createDayElement(day, false);
        calendar.appendChild(dayEl);
    }
    
    const remainingDays = 42 - (firstDay + daysInMonth);
    for (let day = 1; day <= remainingDays; day++) {
        const dayEl = createDayElement(day, true);
        calendar.appendChild(dayEl);
    }
}

function createDayElement(day, isOtherMonth) {
    const dayEl = document.createElement('div');
    dayEl.className = 'day';
    dayEl.textContent = day;
    
    if (isOtherMonth) {
        dayEl.classList.add('other-month');
    } else {
        const dateKey = getDateKey(currentDate.getFullYear(), currentDate.getMonth(), day);
        
        if (todos[dateKey] && todos[dateKey].length > 0) {
            dayEl.classList.add('has-tasks');
        }
        
        dayEl.addEventListener('click', () => selectDate(day));
        
        if (selectedDate && 
            selectedDate.getDate() === day && 
            selectedDate.getMonth() === currentDate.getMonth() &&
            selectedDate.getFullYear() === currentDate.getFullYear()) {
            dayEl.classList.add('selected');
        }
    }
    
    return dayEl;
}

function selectDate(day) {
    selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    renderCalendar();
    updateTodoSection();
}

function getDateKey(year, month, day) {
    return `${year}-${month}-${day}`;
}

function updateTodoSection() {
    if (!selectedDate) return;
    
    const dateStr = `${selectedDate.getDate()}. ${monthNames[selectedDate.getMonth()]} ${selectedDate.getFullYear()}`;
    selectedDateEl.textContent = `Aufgaben für ${dateStr}`;
    
    todoInput.disabled = false;
    addBtn.disabled = false;
    
    renderTodos();
}

function renderTodos() {
    const dateKey = getDateKey(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
    const dateTodos = todos[dateKey] || [];
    
    todoList.innerHTML = '';
    
    if (dateTodos.length === 0) {
        todoList.innerHTML = '<div class="no-tasks">Keine Aufgaben für diesen Tag</div>';
        return;
    }
    
    dateTodos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <span class="todo-text">${todo.text}</span>
            <div class="todo-actions">
                <button class="todo-btn" onclick="toggleTodo(${index})">${todo.completed ? '↺' : '✓'}</button>
                <button class="todo-btn delete-btn" onclick="deleteTodo(${index})">✕</button>
            </div>
        `;
        
        todoList.appendChild(li);
    });
}

function addTodo() {
    const text = todoInput.value.trim();
    if (!text) return;
    
    const dateKey = getDateKey(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
    
    if (!todos[dateKey]) {
        todos[dateKey] = [];
    }
    
    todos[dateKey].push({ text, completed: false });
    todoInput.value = '';
    
    renderTodos();
    renderCalendar();
}

function toggleTodo(index) {
    const dateKey = getDateKey(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
    todos[dateKey][index].completed = !todos[dateKey][index].completed;
    renderTodos();
}

function deleteTodo(index) {
    const dateKey = getDateKey(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
    todos[dateKey].splice(index, 1);
    renderTodos();
    renderCalendar();
}

prevMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

nextMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

renderCalendar();