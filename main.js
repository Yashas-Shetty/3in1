// --- NAVIGATION ---
const navItems = document.querySelectorAll('.nav-item');
const pages = {
    clock: document.getElementById('clock-page'),
    calculator: document.getElementById('calculator-page'),
    todo: document.getElementById('todo-page')
};

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const targetPage = item.getAttribute('data-page');

        // Mark active link
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');

        // Show correct page
        Object.keys(pages).forEach(key => {
            pages[key].style.display = key === targetPage ? 'block' : 'none';
        });
    });
});

// --- CLOCK ---
function updateClock() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString();
    const dateStr = now.toLocaleDateString(undefined, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    document.getElementById('clock-display').textContent = timeStr;
    document.getElementById('date-display').textContent = dateStr;
}
setInterval(updateClock, 1000);
updateClock();

// --- CALCULATOR ---
let currentCalc = '0';
const calcDisplay = document.getElementById('calc-current');

function updateCalcDisplay() {
    calcDisplay.textContent = currentCalc;
}

function appendNumber(num) {
    if (currentCalc === '0') {
        currentCalc = num;
    } else {
        currentCalc += num;
    }
    updateCalcDisplay();
}

function appendOperator(op) {
    currentCalc += op;
    updateCalcDisplay();
}

function clearCalculator() {
    currentCalc = '0';
    updateCalcDisplay();
}

function deleteLast() {
    currentCalc = currentCalc.toString().slice(0, -1);
    if (currentCalc === '') currentCalc = '0';
    updateCalcDisplay();
}

function calculate() {
    try {
        currentCalc = eval(currentCalc).toString();
        updateCalcDisplay();
    } catch (e) {
        currentCalc = 'Error';
        updateCalcDisplay();
        setTimeout(clearCalculator, 1000);
    }
}

// --- TODO LIST ---
let todos = [];
const todoInput = document.getElementById('todo-input');
const addTodoBtn = document.getElementById('add-todo');
const todoList = document.getElementById('todo-list');

function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        li.innerHTML = `
            <input type="checkbox" ${todo.done ? 'checked' : ''} onchange="toggleTodo(${index})">
            <span class="${todo.done ? 'completed' : ''}">${todo.text}</span>
            <span class="delete-todo" onclick="deleteTodo(${index})">Delete</span>
        `;
        todoList.appendChild(li);
    });
}

function addTodo() {
    const text = todoInput.value.trim();
    if (text) {
        todos.push({ text: text, done: false });
        todoInput.value = '';
        renderTodos();
    }
}

function toggleTodo(index) {
    todos[index].done = !todos[index].done;
    renderTodos();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}

addTodoBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});
