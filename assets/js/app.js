
console.log("TODO Application Started");

let taskInput = document.getElementById("taskInput");

let taskSuggestions = [
    "Laundry",
    "Bill Payments",
    "Homework",
    "Grocery Shopping"
];

let suggestionIndex = -1;

setInterval(function() {

    suggestionIndex++;

    if (suggestionIndex >= taskSuggestions.length) {
        suggestionIndex = -1;
    }

    if (suggestionIndex === -1) {

        taskInput.placeholder = "Enter your task";

        taskInput.classList.remove("suggestion-mode");

    } else {

        taskInput.placeholder = taskSuggestions[suggestionIndex];

        taskInput.classList.add("suggestion-mode");

    }

}, 2000);

let addBtn = document.getElementById("addBtn");
let todosList = document.getElementById("todoList");


// local storage me data mile uska steps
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

// READ operation ka steps
function renderTodos() {

    todosList.innerHTML = "";

    for (let i = 0; i < todosArr.length; i++) {

        let li = document.createElement("li");

        let span = document.createElement("span");

        span.innerText = todosArr[i].taskName;

        // edit button ko kaise react karna hai uska steps
        let editBtn = document.createElement("button");

        editBtn.innerText = "Edit";

        let todoId = todosArr[i].id;

        // update ko kaise existing task ko delete karne new task assign karna hai uska steps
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

            // delete operation ka steps with proper button click ke sath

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

// create kaise hoga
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

// lastly UI pe show
renderTodos();
