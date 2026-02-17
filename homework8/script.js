// 1. Selecting Elements
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const totalCount = document.getElementById('total-count');
const completedCount = document.getElementById('completed-count');

let tasks = []; // Array to store our task objects

// 2. Function to add a task
addBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();

    // Error Handling: Don't add empty tasks
    if (text === "") {
        console.warn("User tried to add an empty task."); // Log 1
        alert("Please type something first!");
        return;
    }

    // Create a task object
    const task = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(task);
    console.log("Task added successfully:", text); // Log 2
    taskInput.value = ""; // Clear the input
    renderTasks();
});

// 3. Function to draw the list on the screen
function renderTasks() {
    taskList.innerHTML = ""; // Clear list before redrawing
    
    tasks.forEach(task => {
        const li = document.createElement('li');
        
        // Create the task text span
        const span = document.createElement('span');
        span.innerText = task.text;
        if (task.completed) span.classList.add('completed');
        
        // Toggle complete when clicking the text
        span.addEventListener('click', () => {
            task.completed = !task.completed;
            renderTasks();
        });

        // Create the delete button
        const delBtn = document.createElement('button');
        delBtn.innerText = "Delete";
        delBtn.classList.add('delete-btn');
        delBtn.onclick = () => deleteTask(task.id);

        li.appendChild(span);
        li.appendChild(delBtn);
        taskList.appendChild(li);
    });

    updateCounters();
}

// 4. Update the Counters
function updateCounters() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    
    totalCount.innerText = total;
    completedCount.innerText = completed;
    console.log(`Counters updated: ${total} total, ${completed} done.`); // Log 3
}

// 5. Delete Logic
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
}