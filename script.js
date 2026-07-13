// DOM Elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const progressCount = document.getElementById('progressCount');
const totalCount = document.getElementById('totalCount');
const progressFill = document.getElementById('progressFill');

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeExistingTasks();
    updateProgress();
    setupEventListeners();
});

// Setup main event listeners
function setupEventListeners() {
    addBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });
}

// Initialize event listeners for existing tasks
function initializeExistingTasks() {
    const existingTasks = taskList.querySelectorAll('.task-item');
    existingTasks.forEach(task => {
        attachTaskListeners(task);
    });
}

// Attach listeners to a task
function attachTaskListeners(taskItem) {
    const checkbox = taskItem.querySelector('.task-checkbox');
    const deleteBtn = taskItem.querySelector('.delete-btn');

    if (checkbox) {
        checkbox.addEventListener('change', function() {
            toggleTask(taskItem);
        });
    }

    if (deleteBtn) {
        deleteBtn.addEventListener('click', function(e) {
            e.preventDefault();
            deleteTask(taskItem);
        });
    }
}

// Add new task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    // Create new task element
    const li = document.createElement('li');
    li.className = 'task-item';
    li.innerHTML = `
        <div class="task-content">
            <input type="checkbox" class="task-checkbox">
            <span class="task-text">${escapeHtml(taskText)}</span>
        </div>
        <span class="task-status">☐</span>
        <button class="delete-btn">Delete</button>
    `;

    // Add event listeners to new task
    attachTaskListeners(li);

    // Add to list
    taskList.appendChild(li);

    // Clear input
    taskInput.value = '';
    taskInput.focus();

    // Update progress and total count
    updateTotalCount();
    updateProgress();
}

// Toggle task completion
function toggleTask(taskItem) {
    const checkbox = taskItem.querySelector('.task-checkbox');
    
    if (checkbox.checked) {
        taskItem.classList.add('completed');
    } else {
        taskItem.classList.remove('completed');
    }
    
    updateProgress();
}

// Delete task
function deleteTask(taskItem) {
    if (confirm('Are you sure you want to delete this task?')) {
        taskItem.remove();
        updateTotalCount();
        updateProgress();
    }
}

// Update progress bar and counter
function updateProgress() {
    const totalTasks = taskList.children.length;
    const completedTasks = taskList.querySelectorAll('.completed').length;

    // Update progress count
    progressCount.textContent = completedTasks;

    if (totalTasks === 0) {
        progressFill.style.width = '0%';
        return;
    }

    // Calculate and update progress bar
    const percentage = (completedTasks / totalTasks) * 100;
    progressFill.style.width = percentage + '%';

    // Celebrate when all tasks are complete
    if (completedTasks === totalTasks && totalTasks > 0) {
        celebrate();
    }
}

// Update total count display
function updateTotalCount() {
    const totalTasks = taskList.children.length;
    totalCount.textContent = totalTasks;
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

// Add celebration animation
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
