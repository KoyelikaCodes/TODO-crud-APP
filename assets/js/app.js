
console.log("TODO Application Started");

let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let todosList = document.getElementById("todoList");

// GET DATA FROM LOCAL STORAGE
let todosArr = JSON.parse(
    localStorage.getItem("todosArr")
) || [];

// SAVE DATA IN LOCAL STORAGE
function saveTodos() {
    localStorage.setItem(
        "todosArr",
        JSON.stringify(todosArr)
    );
}

// READ OPERATION
function renderTodos() {

    todosList.innerHTML = "";

    for (let i = 0; i < todosArr.length; i++) {

        let li = document.createElement("li");

        let span = document.createElement("span");

        span.innerText = todosArr[i].taskName;

        // EDIT BUTTON
        let editBtn = document.createElement("button");

        editBtn.innerText = "Edit";

        let todoId = todosArr[i].id;

        // UPDATE OPERATION
        editBtn.addEventListener("click", function() {

            let currentTodo = todosArr.find(
                t => t.id === todoId
            );

            if (!currentTodo) return;

            let newTask = prompt(
                "Enter updated task:",
                currentTodo.taskName
            );

            if (newTask === null || newTask.trim() === "") {
                return;
            }

            let index = todosArr.findIndex(
                t => t.id === todoId
            );

            if (index === -1) return;

            todosArr[index].taskName = newTask.trim();

            saveTodos();

            renderTodos();

        });

            // ========== DELETE OPERATION ==========

let deleteBtn = document.createElement("button");

deleteBtn.innerText = "Delete";

deleteBtn.addEventListener("click", function() {

    let index = todosArr.findIndex(
        t => t.id === todoId
    );

    if (index === -1) return;

    todosArr.splice(index, 1);

    saveTodos();

    renderTodos();

});

        li.append(span);
        li.append(editBtn);
        li.append(deleteBtn); 
        todosList.append(li);

    }
}

// CREATE OPERATION
addBtn.addEventListener("click", function() {

    let taskValue = taskInput.value.trim();

    if (taskValue === "") {
        alert("Please enter a task");
        return;
    }

    let todoObj = {
        id: Date.now(),
        taskName: taskValue,
        isCompleted: false
    };

    todosArr.push(todoObj);

    saveTodos();

    renderTodos();

    taskInput.value = "";

    console.log(todosArr);

});

// DISPLAY SAVED TASKS ON PAGE LOAD
renderTodos();
