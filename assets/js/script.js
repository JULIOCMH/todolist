let tareas = [];

const info = document.querySelector("#informacion");
const boton = document.querySelector("#boton");
const listatarea = document.querySelector("#tarea");
const listaid = document.querySelector("#id");


let statsEl = document.querySelector("#informaciones");
if (!statsEl) {
  statsEl = document.createElement("div");
  statsEl.id = "informaciones";
  if (info && (info.tagName === "INPUT" || info.tagName === "TEXTAREA")) {
    info.insertAdjacentElement("afterend", statsEl);
  } else {
    document.body.appendChild(statsEl);
  }
}

function mostrarTareas() {
  listatarea.innerHTML = "";
  listaid.innerHTML = "";

  tareas.forEach((trabajo, index) => {
    listatarea.innerHTML += `
      <li>
        <span class="texto-tarea ${trabajo.realizada ? "realizada" : ""}">${trabajo.Tarea}</span>
        <input type="checkbox" class="checkbox" ${trabajo.realizada ? "checked" : ""} data-index="${index}">
        <i class="fa-solid fa-delete-left eliminar" data-index="${index}"></i>
      </li>
    `;
    listaid.innerHTML += `<li>${trabajo.id}</li>`;
  });

  const realizadas = tareas.filter(t => t.realizada).length;
  statsEl.innerHTML = `<p>Total: ${tareas.length}</p>
                       <p>Realizadas: ${realizadas}</p>`;

  const checkboxes = document.querySelectorAll(".checkbox");
  checkboxes.forEach((check) => {
    check.addEventListener("change", () => {
      const index = Number(check.getAttribute("data-index"));
      if (Number.isNaN(index)) return;
      tareas[index].realizada = check.checked;

      if (check.checked) {
        alert(`Tarea "${tareas[index].Tarea}" realizada`);
        if (check.previousElementSibling) {
          check.previousElementSibling.style.textDecoration = "line-through";
          check.previousElementSibling.style.color = "green";
        }
      } else {
        alert(`Tarea "${tareas[index].Tarea}" pendiente`);
        if (check.previousElementSibling) {
          check.previousElementSibling.style.textDecoration = "none";
          check.previousElementSibling.style.color = "black";
        }
      }
    });
  });


  const botonesEliminar = document.querySelectorAll(".eliminar");
  botonesEliminar.forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = Number(btn.getAttribute("data-index"));
      if (Number.isNaN(index)) return;
      tareas.splice(index, 1);
      mostrarTareas();
    });
  });
}

boton.addEventListener("click", () => {
  if (!info || info.value.trim() === "") {
    alert("Ingresa un texto correctamente");
  } else {
    const nuevatarea = {
      id: tareas.length ? tareas[tareas.length - 1].id + 1 : 1,
      Tarea: info.value,
      realizada: false
    };
    tareas.push(nuevatarea);
    info.value = "";
    mostrarTareas();
  }
});
