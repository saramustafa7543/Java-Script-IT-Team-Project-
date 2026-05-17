let tasks = [];

function addTask() {

    const input = document.getElementById("taskInput");

    if(input.value === ""){
        return;
    }

    const task = {
        id: Date.now(),
        text: input.value
    };

    tasks.push(task);

    renderTasks();

    input.value = "";
}

function renderTasks() {

    const list = document.getElementById("taskList");

    list.innerHTML = "";

    tasks.forEach(task => {

        const div = document.createElement("div");

        div.classList.add("task");

        div.innerHTML = `
            <span>${task.text}</span>

            <div class="actions">

                <button onclick="editTask(${task.id})">
                    Edit
                </button>

                <button onclick="deleteTask(${task.id})">
                    Delete
                </button>

            </div>
        `;

        list.appendChild(div);

    });
}

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    renderTasks();
}

function editTask(id) {

    const newText = prompt("Enter new task");

    tasks = tasks.map(task => {

        if(task.id === id){

            return {
                ...task,
                text: newText
            };
        }

        return task;
    });

    renderTasks();
}