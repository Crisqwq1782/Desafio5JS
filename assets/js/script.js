//objects
let tareas = [
    { id: 1, nombre: "Hacer mercado", completada: false },
    { id: 2, nombre: "Lavar la ropa", completada: false },
    { id: 3, nombre: "Pagar cuentas", completada: false },
    { id: 4, nombre: "Limpiar la casa", completada: false },
    { id: 5, nombre: "Hacer ejercicio", completada: false }
];

//selectors
const todoList = document.getElementById("todoList");
const addButton = document.getElementById("add-button");

//update the list and statistics
function update() {
    let template = "";
    let completadas = 0;

    for (let t of tareas) {
        // if the task is completed, count it for the statistics
        if (t.completada) completadas++;

        template += `
            <li style="${t.completada ? 'text-decoration: line-through; color: gray;' : ''}">
                <input type="checkbox" 
                    ${t.completada ? 'checked' : ''} 
                    onclick="toggleTarea(${t.id})">
                
                ID: ${t.id} - ${t.nombre}
                
                <button onclick="eliminarTarea(${t.id})">❌</button>
            </li>`;
    }
// update the HTML with the new list and statistics
    todoList.innerHTML = template;
    document.getElementById("total-tasks").innerHTML = tareas.length;
    document.getElementById("completed-tasks").innerHTML = completadas;
}

//add ID
function addTask() {
    const taskInput = document.getElementById("todo-input");
    const nombre = taskInput.value.trim();
    
    if (nombre) {
        const maxId = tareas.length > 0 ? Math.max(...tareas.map(t => t.id)) : 0;

        
        const nuevaTarea = {
            id: maxId + 1,
            nombre: nombre,
            completada: false
        };
        tareas.push(nuevaTarea);
        taskInput.value = "";
        update();
    }
}

//toggles and checkbox
function toggleTarea(id) {
    const tarea = tareas.find(t => t.id === id);
    if (tarea) {
        tarea.completada = !tarea.completada;
        update();
    }
}

//delete by id
function eliminarTarea(id) {
    tareas = tareas.filter(t => t.id !== id);
    update();
}


//if you press enter, it adds the task

addButton.addEventListener("click", addTask);
update();

const taskInput = document.getElementById("todo-input");

taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask(); 
    }
});