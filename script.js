function addTask() {
    let taskInput = document.getElementById("taskInput").value;
    let taskDate = document.getElementById("taskDate").value;

    if (taskInput === "") {
        alert("Enter a task!");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        ${taskInput} <br>
        <small>${taskDate}</small>
        <br>
        <button onclick="completeTask(this)">✔</button>
        <button onclick="editTask(this)">✏</button>
        <button onclick="deleteTask(this)">❌</button>
    `;

    document.getElementById("taskList").appendChild(li);

    document.getElementById("taskInput").value = "";
    document.getElementById("taskDate").value = "";
}

// Mark Complete
function completeTask(btn) {
    btn.parentElement.classList.toggle("completed");
}

// Delete Task
function deleteTask(btn) {
    btn.parentElement.remove();
}

// Edit Task
function editTask(btn) {
    let li = btn.parentElement;
    let text = prompt("Edit task:", li.firstChild.textContent);

    if (text !== null) {
        li.childNodes[0].textContent = text;
    }
}