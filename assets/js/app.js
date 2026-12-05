
const cl = console.log;

const todoForm = document.getElementById("todoForm");
const todoItemControl = document.getElementById("todoItemControl");
const isCompletedControl = document.getElementById("isCompletedControl");
const todoList = document.getElementById("todoList");

let todosArr = [];

if (localStorage.getItem("todosArr")) {
    todosArr = JSON.parse(localStorage.getItem("todosArr"));
}

function setCompletedState(val) {
    return val ? "badge-success" : "badge-danger";
}

function setCompletedClass(val) {
    return val ? "completed" : "not-completed";
}

function saveToLocalStorage() {
    localStorage.setItem("todosArr", JSON.stringify(todosArr));
}

function createList(arr) {
    let result = "";

    arr.forEach(ele => {
        result += `
        <li class="list-group-item d-flex justify-content-between ${setCompletedClass(ele.isCompleted)}"
            id="${ele.todoId}">

            <div>
                <strong>${ele.todoItem}</strong>

                <small class="badge ${setCompletedState(ele.isCompleted)}">
                    ${ele.isCompleted ? "completed" : "not-completed"}
                </small>
            </div>

            <div>
                <button class="btn btn-sm btn-outline-info"
                    onclick="onEdit(this)">Edit</button>

                <button class="btn btn-sm btn-outline-danger"
                    onclick="onDelete(this)">Delete</button>
            </div>
        </li>
        `;
    });

    todoList.innerHTML = result;
}

createList(todosArr);


function onTodoAdd(eve) {
    eve.preventDefault();

    let todoValue = todoItemControl.value.trim();
    if (!todoValue) {
        Swal.fire("Please enter a todo item!");
        return;
    }

    let todoObj = {
        todoItem: todoValue,
        isCompleted: isCompletedControl.value === "Yes",
        todoId: crypto.randomUUID()
    };

    todosArr.push(todoObj);
    saveToLocalStorage();
    createList(todosArr);
    todoForm.reset();

    Swal.fire({
        position: "top",
        icon: "success",
        title: "New todo item created successfully!",
        showConfirmButton: false,
        timer: 1500
    });
}




function onEdit(ele) {

    let editId = ele.closest("li").id;

    let editObj = todosArr.find(todo => {
        return todo.todoId === editId;
    });

    todoItemControl.value = editObj.todoItem;
    isCompletedControl.value = editObj.isCompleted ? "Yes" : "No";
    todosArr = todosArr.filter(todo => {
        return todo.todoId !== editId;
    });

    saveToLocalStorage();
    createList(todosArr);
    todoItemControl.focus();
}



function onDelete(ele) {

    let removeId = ele.closest("li").id;

    Swal.fire({
        title: "Are you sure?",
        text: "You want to delete this todo?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {

        if (result.isConfirmed) {

            todosArr = todosArr.filter(todo => {
                return todo.todoId !== removeId;
            });

            saveToLocalStorage();
            createList(todosArr);

            Swal.fire("Deleted!", "Todo has been deleted.", "success");
        }
    });
}




todoForm.addEventListener("submit", onTodoAdd);