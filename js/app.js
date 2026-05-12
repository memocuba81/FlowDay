let tasks = JSON.parse(localStorage.getItem("flowday")) || [];
let dark = true;

// 💾 guardar datos
function save() {
  localStorage.setItem("flowday", JSON.stringify(tasks));
}

// ➕ añadir tarea
function addTask() {
  const text = document.getElementById("taskInput").value;
  const date = document.getElementById("dateInput").value;
  const priority = document.getElementById("priorityInput").value;

  if (!text) return;

  tasks.push({
    id: Date.now(),
    text,
    date,
    priority,
    done: false
  });

  save();
  render();
  showMessage("✔ Tarea añadida");

  document.getElementById("taskInput").value = "";
}

// ✔ toggle tarea (CON CONFETI SI SE COMPLETA)
function toggle(id) {
  tasks = tasks.map(t => {
    if (t.id === id) {
      const newDone = !t.done;

      // 🎉 confeti solo cuando pasa a COMPLETADA
      if (newDone) {
        confetti({
          particleCount: 60,
          spread: 60,
          origin: { y: 0.7 }
        });
      }

      return { ...t, done: newDone };
    }
    return t;
  });

  save();
  render();
}

// ❌ eliminar tarea
function remove(id) {
  tasks = tasks.filter(t => t.id !== id);

  save();
  render();
}

// ✔ completar todo (CONFETI GRANDE)
function completeAll() {
  tasks = tasks.map(t => ({ ...t, done: true }));

  save();
  render();

  confetti({
    particleCount: 150,
    spread: 100,
    origin: { y: 0.6 }
  });

  showMessage("✔ Todo completado");
}

// 🧹 limpiar hechas
function clearCompleted() {
  tasks = tasks.filter(t => !t.done);

  save();
  render();
  showMessage("🧹 Tareas eliminadas");
}

// ❌ borrar todo
function clearAll() {
  tasks = [];

  save();
  render();
  showMessage("❌ Todo eliminado");
}

// 📊 tareas hoy
function todayCount() {
  const today = new Date().toISOString().split("T")[0];
  return tasks.filter(t => t.date === today).length;
}

// 📊 productividad
function productivity() {
  const total = tasks.length;
  const done = tasks.filter(t => t.done).length;

  return total ? Math.round((done / total) * 100) : 0;
}

// 🖥 render UI
function render() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  document.getElementById("stat").innerText =
    "Total: " + tasks.length;

  document.getElementById("todayCount").innerText =
    "Hoy: " + todayCount();

  document.getElementById("productivity").innerText =
    "Productividad: " + productivity() + "%";

  tasks.forEach(task => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${task.done ? "done" : ""}">
        ${task.text}
      </span>

      <div>
        <button onclick="toggle(${task.id})">✔</button>
        <button onclick="remove(${task.id})">X</button>
      </div>
    `;

    li.style.borderLeft =
      task.priority === "alta" ? "5px solid red" :
      task.priority === "media" ? "5px solid orange" :
      "5px solid green";

    list.appendChild(li);
  });
}

// 🔔 mensajes flotantes
function showMessage(text) {
  const msg = document.createElement("div");
  msg.className = "msg";
  msg.innerText = text;

  document.getElementById("message").appendChild(msg);

  setTimeout(() => msg.remove(), 2000);
}

// 🌙 modo claro/oscuro
function toggleTheme() {
  document.body.classList.toggle("light");

  const btn = document.getElementById("themeBtn");

  btn.innerText =
    document.body.classList.contains("light") ? "☀️" : "🌙";
}

// 🚀 init
render();