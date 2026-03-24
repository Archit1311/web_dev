// Select elements
const taskInput = document.querySelector('.task-input input[type="text"]');
const dateInput = document.querySelector('.task-input input[type="date"]');
const difficultyInput = document.querySelector('.task-input select');
const addBtn = document.querySelector('.task-input button');

const taskList = document.querySelector('.task-list');
const totalTasks = document.querySelectorAll('.card p')[0];
const completedTasks = document.querySelectorAll('.card p')[1];
const pendingTasks = document.querySelectorAll('.card p')[2];

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Add Task
addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    const date = dateInput.value;
    const difficulty = difficultyInput.value;

    if (text === "" || date === "" || difficulty === "Difficulty") {
        alert("Please fill all fields!");
        return;
    }

    const task = {
        id: Date.now(),
        text,
        date,
        difficulty,
        completed: false
    };

    tasks.push(task);
    saveTasks();
    renderTasks();

    // Clear input
    taskInput.value = "";
    dateInput.value = "";
    difficultyInput.value = "Difficulty";
});

// Save to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render Tasks
function renderTasks() {
    // Clear existing tasks
    document.querySelectorAll('.task').forEach(el => el.remove());

    let total = tasks.length;
    let completed = 0;

    tasks.forEach(task => {
        if (task.completed) completed++;

        const taskDiv = document.createElement("div");
        taskDiv.classList.add("task");

        taskDiv.innerHTML = `
            <div class="task-info">
                <h4 style="text-decoration:${task.completed ? "line-through" : "none"}">
                    ${task.text}
                </h4>
                <p>Deadline: ${task.date} | Difficulty: ${task.difficulty}</p>
            </div>
            <div class="task-actions">
                <button class="complete">✔</button>
                <button class="delete">✖</button>
            </div>
        `;

        // Complete Task
        taskDiv.querySelector(".complete").addEventListener("click", () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        });

        // Delete Task
        taskDiv.querySelector(".delete").addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks();
        });

        taskList.appendChild(taskDiv);
    });

    // Update dashboard
    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    pendingTasks.textContent = total - completed;
}

// Initial render
renderTasks();