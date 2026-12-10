/* =====================================
   ACADEMIX — CEREBRO DE LA APLICACIÓN
===================================== */

// ELEMENTOS PRINCIPALES

const loginScreen = document.getElementById("login-screen");
const mainScreen = document.getElementById("main-screen");
const pageContent = document.getElementById("page-content");
const pageTitle = document.getElementById("page-title");
const sidebar = document.getElementById("sidebar");


// =====================================
// CONFIGURACIÓN
// =====================================

const subjects = [
  "Matemáticas",
  "Lengua Castellana",
  "Física y Química",
  "Biología y Geología",
  "Geografía e Historia",
  "Inglés",
  "Francés",
  "Cultura Científica",
  "Religión",
  "Educación Física",
  "Otros"
];

let currentPage = "inicio";


// =====================================
// DATOS LOCALES
// =====================================

let data = {
  tasks: [],
  exams: [],
  projects: [],
  grades: [],
  notes: [],
  events: []
};

function saveData() {
  localStorage.setItem(
    "academix_data",
    JSON.stringify(data)
  );
}

function loadData() {
  const saved = localStorage.getItem("academix_data");

  if (saved) {
    try {
      data = {
        ...data,
        ...JSON.parse(saved)
      };
    } catch (error) {
      console.error("Error cargando los datos", error);
    }
  }
}

loadData();


// =====================================
// TEMA OSCURO Y CLARO
// =====================================

function setTheme(theme) {
  document.body.classList.remove("dark", "light");
  document.body.classList.add(theme);

  localStorage.setItem("academix_theme", theme);

  const button = document.getElementById("theme-button");

  if (button) {
    button.textContent = theme === "dark" ? "☀" : "☾";
  }
}

const savedTheme =
  localStorage.getItem("academix_theme") || "dark";

setTheme(savedTheme);

document.getElementById("theme-button")
  .addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark")
      ? "light"
      : "dark";

    setTheme(nextTheme);
  });


// =====================================
// INICIO DE SESIÓN TEMPORAL
// =====================================

document.getElementById("google-login")
  .addEventListener("click", () => {
    alert(
      "El acceso con Google se configurará más adelante."
    );
  });


// =====================================
// NAVEGACIÓN
// =====================================

function navigate(page) {
  currentPage = page;

  document.querySelectorAll("#navigation button")
    .forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.page === page
      );
    });

  const names = {
    inicio: "Inicio",
    asignaturas: "Asignaturas",
    calendario: "Calendario",
    tareas: "Tareas y deberes",
    examenes: "Exámenes",
    proyectos: "Proyectos",
    calificaciones: "Calificaciones",
    apuntes: "Mis apuntes",
    estadisticas: "Estadísticas"
  };

  pageTitle.textContent = names[page] || page;

  renderPage(page);

  sidebar.classList.remove("open");
}

document.querySelectorAll("#navigation button")
  .forEach(button => {
    button.addEventListener("click", () => {
      navigate(button.dataset.page);
    });
  });


// =====================================
// MENÚ MÓVIL
// =====================================

document.getElementById("menu-button")
  .addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });


// =====================================
// GENERADOR DE PÁGINAS
// =====================================

function renderPage(page) {

  switch (page) {

    case "inicio":
      renderHome();
      break;

    case "asignaturas":
      renderSubjects();
      break;

    case "tareas":
      renderTasks();
      break;

    case "examenes":
      renderExams();
      break;

    case "proyectos":
      renderProjects();
      break;

    case "calificaciones":
      renderGrades();
      break;

    case "apuntes":
      renderNotes();
      break;

    case "calendario":
      renderCalendar();
      break;

    case "estadisticas":
      renderStatistics();
      break;

    default:
      pageContent.innerHTML = "<h2>Página no encontrada</h2>";
  }
}


// =====================================
// INICIO
// =====================================

function renderHome() {

  pageContent.innerHTML = `
    <div class="welcome">
      <h1>¡Bienvenido a ACADEMIX!</h1>
      <p>Tu vida académica, organizada.</p>
    </div>

    <div class="stats-grid">

      <div class="stat-card">
        <span>Tareas pendientes</span>
        <h2>${data.tasks.filter(t => !t.done).length}</h2>
      </div>

      <div class="stat-card">
        <span>Próximos exámenes</span>
        <h2>${data.exams.filter(e => !e.done).length}</h2>
      </div>

      <div class="stat-card">
        <span>Proyectos activos</span>
        <h2>${data.projects.filter(p => !p.done).length}</h2>
      </div>

      <div class="stat-card">
        <span>Notas registradas</span>
        <h2>${data.grades.length}</h2>
      </div>

    </div>

    <div class="section-card">
      <h2>Tareas pendientes</h2>
      ${
        data.tasks.filter(t => !t.done).length
          ? data.tasks.filter(t => !t.done)
              .map(t => `<p>${escapeHTML(t.name)} · ${escapeHTML(t.subject)}</p>`)
              .join("")
          : "<p>No tienes tareas pendientes.</p>"
      }
    </div>

    <div class="section-card">
      <h2>Próximos exámenes</h2>
      ${
        data.exams.filter(e => !e.done).length
          ? data.exams.filter(e => !e.done)
              .map(e => `<p>${escapeHTML(e.subject)} · ${escapeHTML(e.date)}</p>`)
              .join("")
          : "<p>No hay exámenes pendientes.</p>"
      }
    </div>
  `;
}


// =====================================
// ASIGNATURAS
// =====================================

function renderSubjects() {

  pageContent.innerHTML = `
    <div class="welcome">
      <h1>Mis asignaturas</h1>
      <p>Organiza cada materia por separado.</p>
    </div>

    <div class="subjects-grid">
      ${subjects.map((subject, index) => `
        <div class="subject-card">
          <div class="subject-number">
            ${String(index + 1).padStart(2, "0")}
          </div>
          <h3>${escapeHTML(subject)}</h3>
          <p>Tu espacio académico</p>
        </div>
      `).join("")}
    </div>
  `;
}


// =====================================
// TAREAS
// =====================================

function renderTasks() {

  pageContent.innerHTML = `
    <h1>Tareas y deberes</h1>

    <div class="section-card">
      <input id="task-name" placeholder="Nombre de la tarea">

      <select id="task-subject">
        ${subjects.map(s => `<option>${escapeHTML(s)}</option>`).join("")}
      </select>

      <input type="date" id="task-date">

      <button onclick="addTask()">Añadir tarea</button>
    </div>

    <div class="section-card">
      ${data.tasks.map((task, index) => `
        <p>
          <input type="checkbox"
            ${task.done ? "checked" : ""}
            onchange="toggleTask(${index})">

          ${escapeHTML(task.name)}
          · ${escapeHTML(task.subject)}
          · ${escapeHTML(task.date)}
        </p>
      `).join("") || "<p>No hay tareas todavía.</p>"}
    </div>
  `;
}

function addTask() {

  const name = document.getElementById("task-name").value.trim();
  const subject = document.getElementById("task-subject").value;
  const date = document.getElementById("task-date").value;

  if (!name) {
    alert("Escribe el nombre de la tarea.");
    return;
  }

  data.tasks.push({
    name,
    subject,
    date,
    done: false
  });

  saveData();
  renderTasks();
}

function toggleTask(index) {
  data.tasks[index].done = !data.tasks[index].done;
  saveData();
  renderTasks();
}


// =====================================
// EXÁMENES
// =====================================

function renderExams() {

  pageContent.innerHTML = `
    <h1>Exámenes</h1>

    <div class="section-card">
      <select id="exam-subject">
        ${subjects.map(s => `<option>${escapeHTML(s)}</option>`).join("")}
      </select>

      <input type="date" id="exam-date">

      <input id="exam-content" placeholder="Contenidos del examen">

      <input type="number" id="exam-grade"
        min="0" max="10" step="0.1"
        placeholder="Nota (opcional)">

      <button onclick="addExam()">Añadir examen</button>
    </div>

    <div class="section-card">
      ${data.exams.map(e => `
        <p>
          <strong>${escapeHTML(e.subject)}</strong>
          · ${escapeHTML(e.date)}
          · ${escapeHTML(e.content)}
          · ${e.grade ?? "Sin nota"}
        </p>
      `).join("") || "<p>No hay exámenes registrados.</p>"}
    </div>
  `;
}

function addExam() {

  const subject = document.getElementById("exam-subject").value;
  const date = document.getElementById("exam-date").value;
  const content = document.getElementById("exam-content").value.trim();
  const gradeValue = document.getElementById("exam-grade").value;

  const grade = gradeValue === "" ? null : Number(gradeValue);

  if (grade !== null && (!Number.isFinite(grade) || grade < 0 || grade > 10)) {
    alert("La nota debe estar entre 0 y 10.");
    return;
  }

  if (!date) {
    alert("Selecciona la fecha del examen.");
    return;
  }

  data.exams.push({
    subject,
    date,
    content,
    grade
  });

  saveData();
  renderExams();
}


// =====================================
// PROYECTOS
// =====================================

function renderProjects() {

  pageContent.innerHTML = `
    <h1>Proyectos y presentaciones</h1>

    <div class="section-card">
      <input id="project-name" placeholder="Nombre del proyecto">

      <select id="project-subject">
        ${subjects.map(s => `<option>${escapeHTML(s)}</option>`).join("")}
      </select>

      <input type="date" id="project-date">

      <textarea id="project-description"
        placeholder="Descripción"></textarea>

      <button onclick="addProject()">Crear proyecto</button>
    </div>

    <div class="section-card">
      ${data.projects.map(p => `
        <p>${escapeHTML(p.name)} · ${escapeHTML(p.subject)} · ${escapeHTML(p.date)}</p>
      `).join("") || "<p>No hay proyectos.</p>"}
    </div>
  `;
}

function addProject() {

  const name = document.getElementById("project-name").value.trim();

  if (!name) {
    alert("Escribe el nombre del proyecto.");
    return;
  }

  data.projects.push({
    name,
    subject: document.getElementById("project-subject").value,
    date: document.getElementById("project-date").value,
    description: document.getElementById("project-description").value,
    done: false
  });

  saveData();
  renderProjects();
}


// =====================================
// CALIFICACIONES
// =====================================

function renderGrades() {

  pageContent.innerHTML = `
    <h1>Calificaciones</h1>

    <div class="section-card">
      <select id="grade-subject">
        ${subjects.map(s => `<option>${escapeHTML(s)}</option>`).join("")}
      </select>

      <input type="text" id="grade-name"
        placeholder="Nombre de la actividad">

      <input type="number" id="grade-value"
        min="0" max="10" step="0.01"
        placeholder="Nota sobre 10">

      <button onclick="addGrade()">Guardar nota</button>
    </div>

    <div class="section-card">
      <h2>Notas registradas</h2>
      ${data.grades.map(g => `
        <p>${escapeHTML(g.subject)} · ${escapeHTML(g.name)} · ${g.value}</p>
      `).join("") || "<p>Aún no has registrado notas.</p>"}
    </div>
  `;
}

function addGrade() {

  const subject = document.getElementById("grade-subject").value;
  const name = document.getElementById("grade-name").value.trim();
  const value = Number(document.getElementById("grade-value").value);

  if (!name || !Number.isFinite(value) || value < 0 || value > 10) {
    alert("Introduce un nombre y una nota válida entre 0 y 10.");
    return;
  }

  data.grades.push({ subject, name, value });

  saveData();
  renderGrades();
}


// =====================================
// APUNTES
// =====================================

function renderNotes() {

  pageContent.innerHTML = `
    <h1>Mis apuntes</h1>

    <div class="section-card">
      <input id="note-title" placeholder="Título del apunte">

      <select id="note-subject">
        ${subjects.map(s => `<option>${escapeHTML(s)}</option>`).join("")}
      </select>

      <textarea id="note-content"
        placeholder="Escribe tus apuntes aquí..."></textarea>

      <button onclick="addNote()">Guardar apunte</button>
    </div>

    <div class="section-card">
      ${data.notes.map(n => `
        <article>
          <h3>${escapeHTML(n.title)}</h3>
          <small>${escapeHTML(n.subject)}</small>
          <p>${escapeHTML(n.content)}</p>
        </article>
      `).join("") || "<p>No hay apuntes guardados.</p>"}
    </div>
  `;
}

function addNote() {

  const title = document.getElementById("note-title").value.trim();
  const subject = document.getElementById("note-subject").value;
  const content = document.getElementById("note-content").value;

  if (!title) {
    alert("Escribe un título.");
    return;
  }

  data.notes.push({ title, subject, content });

  saveData();
  renderNotes();
}


// =====================================
// CALENDARIO — PRIMERA VERSIÓN
// =====================================

function renderCalendar() {

  pageContent.innerHTML = `
    <h1>Calendario académico</h1>

    <div class="section-card">
      <p>Tu calendario estará conectado con los exámenes,
      proyectos y tareas registrados.</p>
      <p>Los acontecimientos se irán integrando en las siguientes fases.</p>
    </div>
  `;
}


// =====================================
// ESTADÍSTICAS — PRIMERA VERSIÓN
// =====================================

function renderStatistics() {

  const completed = data.tasks.filter(t => t.done).length;
  const total = data.tasks.length;

  const average = data.grades.length
    ? data.grades.reduce((sum, g) => sum + g.value, 0) / data.grades.length
    : null;

  pageContent.innerHTML = `
    <h1>Estadísticas académicas</h1>

    <div class="stats-grid">
      <div class="stat-card">
        <span>Notas registradas</span>
        <h2>${data.grades.length}</h2>
      </div>

      <div class="stat-card">
        <span>Media simple global</span>
        <h2>${average === null ? "--" : average.toFixed(2)}</h2>
      </div>

      <div class="stat-card">
        <span>Tareas completadas</span>
        <h2>${completed}/${total}</h2>
      </div>
    </div>
  `;
}


// =====================================
// SEGURIDAD BÁSICA DE TEXTO
// =====================================

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}


// =====================================
// CONFIGURACIÓN
// =====================================

document.getElementById("settings-button")
  .addEventListener("click", () => {
    alert("Próximamente: configuración de ACADEMIX.");
  });


// =====================================
// INICIAR APLICACIÓN
// =====================================

navigate("inicio");


// ACCESO EN MODO DE PRUEBA

const demoLoginButton = document.getElementById("demo-login");

demoLoginButton.addEventListener("click", () => {
  document.getElementById("login-screen").classList.add("hidden");
  document.getElementById("main-screen").classList.remove("hidden");

  navigate("inicio");
});
