// =======================
// STATE MANAGEMENT
// =======================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";


// =======================
// DOM ELEMENTS
// =======================

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons =
document.querySelectorAll(".filter-btn");


// =======================
// SAVE TO LOCAL STORAGE
// =======================

function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}


// =======================
// RENDER TASKS
// =======================

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if(currentFilter === "active"){

        filteredTasks =
        tasks.filter(task => !task.completed);

    }

    if(currentFilter === "completed"){

        filteredTasks =
        tasks.filter(task => task.completed);

    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className =
        task.completed
        ? "task completed"
        : "task";

        li.dataset.id = task.id;

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="actions">

                <button class="complete-btn">
                    ✓
                </button>

                <button class="edit-btn">
                    Edit
                </button>

                <button class="delete-btn">
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);
    });
}


// =======================
// CREATE TASK
// =======================

function addTask() {

    const text = taskInput.value.trim();

    if(text === "") return;

    const task = {

        id: Date.now(),

        text,

        completed:false

    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskInput.value = "";
}


// =======================
// EVENT LISTENER
// =======================

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", e => {

    if(e.key === "Enter"){
        addTask();
    }

});


// =======================
// EVENT DELEGATION
// =======================

taskList.addEventListener("click", e => {

    const taskItem =
    e.target.closest(".task");

    if(!taskItem) return;

    const id =
    Number(taskItem.dataset.id);

    // DELETE

    if(e.target.classList.contains("delete-btn")){

        tasks = tasks.filter(
            task => task.id !== id
        );

        saveTasks();

        renderTasks();
    }

    // COMPLETE

    if(e.target.classList.contains("complete-btn")){

        tasks = tasks.map(task => {

            if(task.id === id){

                task.completed =
                !task.completed;
            }

            return task;
        });

        saveTasks();

        renderTasks();
    }

    // EDIT

    if(e.target.classList.contains("edit-btn")){

        const task = tasks.find(
            task => task.id === id
        );

        const newText =
        prompt(
            "Edit Task:",
            task.text
        );

        if(newText &&
            newText.trim() !== ""){

            task.text =
            newText.trim();

            saveTasks();

            renderTasks();
        }
    }

});


// =======================
// FILTERING
// =======================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter =
        button.dataset.filter;

        renderTasks();
    });

});


// =======================
// INITIAL RENDER
// =======================

renderTasks();