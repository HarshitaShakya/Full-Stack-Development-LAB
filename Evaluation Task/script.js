
/* =========================
   1. GET HTML ELEMENTS
========================= */

const taskForm = document.getElementById("task-form");

const taskInput = document.getElementById("task-input");

const prioritySelect = document.getElementById("priority-select");

const taskList = document.getElementById("task-list");

const taskCounter = document.getElementById("task-counter");


/* =========================
   2. CREATE TASK ARRAY
========================= */

let tasks = [];


/* =========================
   3. ADD NEW TASK
========================= */

taskForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get task name
    let taskName = taskInput.value.trim();

    // Get selected priority
    let taskPriority = prioritySelect.value;

    // Check empty input
    if (taskName === "") {

        alert("Please enter a task!");

        return;

    }

    // Create task object
    let newTask = {

        name: taskName,

        priority: taskPriority,

        completed: false

    };

    // Add task to array
    tasks.push(newTask);

    // Clear input
    taskInput.value = "";

    // Display updated tasks
    displayTasks();

});


/* =========================
   4. DISPLAY TASKS
========================= */

function displayTasks() {

    // Clear previous list
    taskList.innerHTML = "";

    // Loop through tasks
    for (let i = 0; i < tasks.length; i++) {

        // Create list item
        let li = document.createElement("li");

        li.className = "task-item";


        // Apply priority color
        li.classList.add("priority-" + tasks[i].priority);


        // Create checkbox
        let checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = tasks[i].completed;


        // Create task text
        let span = document.createElement("span");

        span.className = "task-text";

        span.textContent = tasks[i].name;


        // Create priority badge
        let badge = document.createElement("span");

        badge.textContent = tasks[i].priority;

        badge.className = "priority-badge " + tasks[i].priority;


        // Create content container
        let content = document.createElement("div");

        content.className = "task-content";

        content.appendChild(checkbox);

        content.appendChild(span);

        content.appendChild(badge);


        // Checkbox event
        checkbox.addEventListener("change", function() {

            tasks[i].completed = checkbox.checked;

            displayTasks();

        });


        // Create delete button
        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";

        deleteButton.type = "button";


        // Delete task
        deleteButton.addEventListener("click", function() {

            tasks.splice(i, 1);

            displayTasks();

        });


        // Add content to list item
        li.appendChild(content);

        li.appendChild(deleteButton);

        taskList.appendChild(li);


        // Apply completed styling
        if (tasks[i].completed) {

            li.classList.add("completed");

        }

    }

    // Update counter
    updateCounter();

}


/* =========================
   5. UPDATE TASK COUNTER
========================= */

function updateCounter() {

    let remaining = 0;

    // Count incomplete tasks
    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].completed === false) {

            remaining++;

        }

    }

    // Display remaining tasks
    taskCounter.textContent =
        remaining + " tasks remaining";

}
