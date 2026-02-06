const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === "") {
        alert("¡Escribe algo primero!");
        return;
    }

    const li = document.createElement('li');
    
    li.innerHTML = `
        <span onclick="toggleComplete(this)">${taskText}</span>
        <div class="btn-group">
            <button class="edit-btn" onclick="editTask(this)">Editar</button>
            <button class="delete-btn" onclick="deleteTask(this)">Eliminar</button>
        </div>
    `;

    taskList.appendChild(li);
    taskInput.value = ""; // Limpiar input
}

// Tachar tarea
function toggleComplete(element) {
    element.classList.toggle('completed');
}

// Eliminar tarea
function deleteTask(button) {
    button.parentElement.parentElement.remove();
}

// Editar tarea
function editTask(button) {
    const span = button.parentElement.parentElement.querySelector('span');
    const newText = prompt("Edita tu tarea:", span.innerText);
    
    if (newText !== null && newText.trim() !== "") {
        span.innerText = newText;
        span.classList.remove('completed'); // Quitar tachado al editar
    }
}