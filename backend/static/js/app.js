let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
    const list = document.getElementById('taskList');
    list.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = 'task-item flex items-center justify-between p-3 bg-gray-50 rounded-lg';
        li.innerHTML = `
            <span class="${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}">${task.text}</span>
            <div class="flex gap-2">
                <button onclick="toggleTask(${index})" class="px-3 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600">
                    ${task.completed ? 'Annuler' : 'Fait'}
                </button>
                <button onclick="deleteTask(${index})" class="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600">
                    Suppr
                </button>
            </div>
        `;
        list.appendChild(li);
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask() {
    const input = document.getElementById('taskInput');
    if (input.value.trim()) {
        tasks.push({ text: input.value.trim(), completed: false });
        input.value = '';
        renderTasks();
    }
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

document.getElementById('taskInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

renderTasks();
