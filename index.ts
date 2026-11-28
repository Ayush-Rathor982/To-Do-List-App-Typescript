type Task = {
    id: string;
    name: string;
    dueDate: string;
    completed: boolean;
}


document.addEventListener("DOMContentLoaded", () => {

    console.log("DOM Loaded!");

    let tasks: Task[] = JSON.parse(
        localStorage.getItem("tasks") || "[]"
    );

    console.log("Tasks:", tasks);

    const taskList = document.getElementById("taskList") as HTMLUListElement;
    taskList.innerHTML = ''

    tasks.forEach( (task:Task) => {
        displayTasks(task);
    })


    const todoForm = document.getElementById("todoForm") as HTMLFormElement;

    todoForm.addEventListener("submit", handleSubmit);

    
});

function saveTask(newTask:Task){
    let tasks: Task[] = JSON.parse(
        localStorage.getItem("tasks") || "[]"
    );

    tasks.push(newTask);

    localStorage.setItem("tasks",JSON.stringify(tasks))
}

function deleteTask(id: string, li:any): void {
    let tasks: Task[] = JSON.parse(
        localStorage.getItem("tasks") || "[]"
    );

    tasks = tasks.filter((task: Task) => {
        return task.id !== id;
    });

    localStorage.setItem("tasks",JSON.stringify(tasks))

    li.remove()
}


function handleSubmit(event:any):void {
    event.preventDefault();

    const form = event.target

    const name = form.taskName.value.trim();
    const dueDate = form.dueDate.value.toString();

    console.log("start form ")

    if (!name || !dueDate) {
        return;
    }

    console.log("end form: ")

    addTask(name, dueDate);

    form.reset();
}


function addTask(name:string, dueDate:string){
    const newTask: Task = {
        id: Date.now().toString(),
        name: name,
        dueDate: dueDate,
        completed: false
    };

    console.log("add task: ", newTask)

    saveTask(newTask);
    displayTasks(newTask)
}


function displayTasks(newTask : Task): void {

    const taskList = document.getElementById("taskList") as HTMLUListElement;


    const li = document.createElement("li");
    li.className = "task";

    const taskInfo = document.createElement("div");
    taskInfo.className = "task-info";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = newTask.completed;

    const name = document.createElement("span");
    name.textContent = newTask.name;

    if (newTask.completed) {
        name.classList.add("completed");
    }

    const date = document.createElement("p");
    date.textContent = `Due: ${newTask.dueDate}`;

    taskInfo.appendChild(name);
    taskInfo.appendChild(date);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    li.appendChild(checkbox);
    li.appendChild(taskInfo);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    // Checkbox functionality
    checkbox.addEventListener("change", () => {
        toggleTask(newTask.id);
    });

    // Delete functionality
    deleteBtn.addEventListener("click", () => {
        deleteTask(newTask.id, li);
    });

}


function toggleTask(id: string): void {

    let tasks: Task[] = JSON.parse(
        localStorage.getItem("tasks") || "[]"
    );

    tasks = tasks.map((task: Task) => {

        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}