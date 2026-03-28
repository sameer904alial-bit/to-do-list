var todo = JSON.parse(localStorage.getItem("todo")) || [];

showList();

function addTodo() {
    var input = document.getElementById("user-input");
    if (input.value.trim() !== "") {
        todo.push(input.value.trim());
        saveAndRefresh();
        input.value = '';
    }
}

function showList() {
    var list = document.getElementById("list");
    list.innerHTML = '';
    for (var i = 0; i < todo.length; i++) {
        list.innerHTML += `<li>
            ${todo[i]}
            <button onclick="deleteItem(${i})">Delete</button>
            <button onclick="editItem(this, ${i})">Edit</button>
        </li>`;
    }
}

function editItem(btn, index) {
    var li = btn.parentElement;
    var currentText = todo[index];
    li.innerHTML = `
        <input type="text" value="${currentText}">
        <button onclick="saveEdit(this, ${index})">Save</button>
    `;
}

function saveEdit(btn, index) {
    var li = btn.parentElement;
    var newValue = li.children[0].value;
    if (newValue.trim() !== "") {
        todo[index] = newValue.trim();
        saveAndRefresh();
    }
}

function deleteItem(index) {
    todo.splice(index, 1);
    saveAndRefresh();
}

function saveAndRefresh() {
    localStorage.setItem('todo', JSON.stringify(todo));
    showList();
}