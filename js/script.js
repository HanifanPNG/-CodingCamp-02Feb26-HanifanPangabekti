const inputTodo = document.getElementById("input-todo");
const inputDate = document.getElementById("input-date");
const btnSubmit = document.getElementById("add-todo-btn");
const todoList = document.getElementById("todoList");
const filterBtn = document.getElementById("filterBtn");
const deleteBtn = document.getElementById("deleteBtn");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let filterDone = false;

function rendersTodos(item = todos) {
    todoList.innerHTML = "";

    if (item.length === 0) {
        todoList.innerHTML = `
        <tr class="empty-row">
            <td colspan="4">No task Found</td>
        </tr>`;
        return
    }
    item.forEach(todo => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
      <td>${todo.task}</td>
      <td>${todo.date}</td>
       <td>
        <span class="status ${todo.status ? "done" : "pending"}">
          ${todo.status ? "Done😍" : "Pending😪"}
        </span>
      </td>
     <td class="actions">
  <button onclick="toggleStatus(${todo.id})">
    <i class="fa-solid ${todo.status ? "fa-check" : "fa-circle"}"></i>
  </button>
</td>

    `;
        todoList.appendChild(tr);
        localStorage.setItem("todos", JSON.stringify(todos));
    });
}

// fungsi deleteAll
function deleteTodo() {
    localStorage.removeItem("todos")
    todos = [];
    rendersTodos()
}

// fungsi actions todo
function toggleStatus(id) {
    const todo = todos.find(todo => todo.id === id);
    if (!todo) return;

    todo.status = !todo.status; 
    rendersTodos();
}

// fillter btn
filterBtn.addEventListener("click", ()=>{
    filterDone = !filterDone;

    const filltered = filterDone ? todos.filter(todo => !todo.status) : todos;
    filterBtn.textContent = filterDone ? "Show All" : "Filter";
    rendersTodos(filltered);
})


btnSubmit.addEventListener("click", () => {
    if(!inputTodo.value || !inputDate.value) {
        alert("Please fill all fiels !")
        return;
    }

    todos.push({
        id: Date.now(),
        task: inputTodo.value.trim(),
        date: inputDate.value,
        status: false
    })

    inputTodo.value = "";
    inputDate.value = "";

    rendersTodos()
})

rendersTodos()