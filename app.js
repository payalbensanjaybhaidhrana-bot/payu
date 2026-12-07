// Get the HTML elements
const form = document.getElementById("form");
const input = document.getElementById("text");
const list = document.getElementById("list");
const message = document.getElementById("message");
const empty = document.getElementById("empty");
const total = document.getElementById("total");

// Load saved tasks from the browser
let tasks = [];

try {
    const savedTasks = JSON.parse(localStorage.getItem("practice-tasks") || "[]");

    if (Array.isArray(savedTasks)) {
        tasks = savedTasks.filter(task => typeof task === "string");
    }
} catch (error) {
    tasks = [];
}

// Save tasks in the browser
function saveTasks() {
    localStorage.setItem("practice-tasks", JSON.stringify(tasks));
}

// Show all tasks on the page
function showTasks() {
    list.innerHTML = "";

    tasks.forEach(function(task, index) {
        const item = document.createElement("li");
        const taskName = document.createElement("span");
        const deleteButton = document.createElement("button");

        taskName.textContent = task;
        deleteButton.textContent = "Delete";

        // Delete this task
        deleteButton.onclick = function() {
            tasks.splice(index, 1);
            saveTasks();
            showTasks();
            message.textContent = "Task deleted!";
        };

        item.appendChild(taskName);
        item.appendChild(deleteButton);
        list.appendChild(item);
    });

    // Update task count and empty message
    total.textContent = tasks.length + (tasks.length === 1 ? " task" : " tasks");
    empty.style.display = tasks.length === 0 ? "block" : "none";
}

// Add a new task
form.onsubmit = function(event) {
    event.preventDefault();

    const task = input.value.trim();

    if (task === "") {
        message.textContent = "Please enter a task.";
        return;
    }

    tasks.push(task);
    saveTasks();
    showTasks();

    input.value = "";
    message.textContent = "Task added successfully!";
};

// Display saved tasks when the page opens
showTasks();
