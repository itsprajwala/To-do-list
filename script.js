// Get DOM elements
let taskInput, addBtn, taskList, progressCount, progressFill;

// Load tasks from localStorage on page load
window.addEventListener('DOMContentLoaded', () => {
    // Initialize elements
    taskInput = document.getElementById('taskInput');
    addBtn = document.getElementById('addBtn');
    taskList = document.getElementById('taskList');
    progressCount = document.getElementById('progressCount');
    progressFill = document.getElementById('progressFill');

    // Add event listeners
    addBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // Initialize the existing tasks with event listeners
    taskList.querySelectorAll('.task-item').forEach((item) => {
        const checkbox = item.querySelector('.task-checkbox');
        const deleteBtn = item.querySelector('.delete-btn');
        
        checkbox.addEventListener('change', () => toggleTask(item, checkbox));
        deleteBtn.addEventListener('click', () => deleteTask(item));
    });

    // Load saved tasks and update
    loadTasks();
    updateProgress();
});

// Add new task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    // Create task element
    const li = document.createElement('li');
    li.className = 'task-item';
    li.innerHTML = `
        <div class="task-content">
            <input type="checkbox" class="task-checkbox">
            <span class="task-text">${escapeHtml(taskText)}</span>
        </div>
        <span class="task-status"></span>
        <button class="delete-btn">Delete</button>
    `;

    // Add event listeners to checkbox
    const checkbox = li.querySelector('.task-checkbox');
    checkbox.addEventListener('change', () => toggleTask(li, checkbox));

    // Add event listener to delete button
    const deleteBtn = li.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => deleteTask(li));

    // Add to list
    taskList.appendChild(li);

    // Clear input
    taskInput.value = '';
    taskInput.focus();

    // Save and update
    saveTasks();
    updateProgress();
}

// Toggle task completion
function toggleTask(li, checkbox) {
    if (checkbox.checked) {
        li.classList.add('completed');
    } else {
        li.classList.remove('completed');
    }
    saveTasks();
    updateProgress();
}

// Delete task
function deleteTask(li) {
    if (confirm('Are you sure you want to delete this task?')) {
        li.remove();
        saveTasks();
        updateProgress();
    }
}

// Update progress bar and counter
function updateProgress() {
    const totalTasks = taskList.children.length;
    const completedTasks = taskList.querySelectorAll('.completed').length;

    if (totalTasks === 0) {
        progressCount.textContent = '0';
        progressFill.style.width = '0%';
        return;
    }

    const percentage = (completedTasks / totalTasks) * 100;
    progressCount.textContent = `${completedTasks}`;
    progressFill.style.width = `${percentage}%`;

    // Celebrate when all tasks are complete
    if (completedTasks === totalTasks && totalTasks > 0) {
        celebrate();
    }
}

// Celebration effect
function celebrate() {
    const celebration = document.createElement('div');
    celebration.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 4em;
        pointer-events: none;
        z-index: 1000;
        animation: celebrateAnimation 1s ease-out forwards;
    `;
    celebration.innerHTML = '🎉';
    document.body.appendChild(celebration);

    setTimeout(() => celebration.remove(), 1000);
}

// Save tasks to localStorage
function saveTasks() {
    const tasks = [];
    taskList.querySelectorAll('.task-item').forEach((item) => {
        tasks.push({
            text: item.querySelector('.task-text').textContent,
            completed: item.classList.contains('completed'),
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');

    if (savedTasks) {
        const tasks = JSON.parse(savedTasks);
        taskList.innerHTML = '';

        tasks.forEach((task) => {
            const li = document.createElement('li');
            li.className = 'task-item';
            if (task.completed) {
                li.classList.add('completed');
            }

            li.innerHTML = `
                <div class="task-content">
                    <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                    <span class="task-text">${escapeHtml(task.text)}</span>
                </div>
                <span class="task-status"></span>
                <button class="delete-btn">Delete</button>
            `;

            const checkbox = li.querySelector('.task-checkbox');
            checkbox.addEventListener('change', () => toggleTask(li, checkbox));

            const deleteBtn = li.querySelector('.delete-btn');
            deleteBtn.addEventListener('click', () => deleteTask(li));

            taskList.appendChild(li);
        });
    }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
    };
    return text.replace(/[&<>"']/g, (m) => map[m]);
}

// Celebration animation
const style = document.createElement('style');
style.innerHTML = `
    @keyframes celebrateAnimation {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -200%) scale(1.5);
        }
    }
`;
document.head.appendChild(style);
