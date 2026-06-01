let boton = document.getElementById("btn")
let input = document.getElementById("inputTarea")
let cajaMensaje = document.getElementById("cajaMensaje")
let listaTareas = document.getElementById("listaTareas")
let conteo = document.getElementById("conteo")
 
// guardo los textos de las tareas para revisar duplicados
let tareasGuardadas = []
 
function mostrarError(texto) {
    cajaMensaje.textContent = texto
    cajaMensaje.style.display = "flex"
    cajaMensaje.style.background = "rgba(162, 45, 45, 0.85)"
    cajaMensaje.style.border = "1px solid #F09595"
    cajaMensaje.style.color = "white"
    cajaMensaje.style.padding = "10px 14px"
    cajaMensaje.style.borderRadius = "8px"
    cajaMensaje.style.marginBottom = "14px"
    cajaMensaje.style.fontSize = "13px"
 
    setTimeout(function() {
        cajaMensaje.style.display = "none"
    }, 3000)
}
 
function crear_tarea() {
    if (input.value != "") {
 
        // reviso si ya existe esa tarea (sin importar mayusculas)
        let textoNuevo = input.value.toLowerCase()
        let yaExiste = false
 
        for (let i = 0; i < tareasGuardadas.length; i++) {
            if (tareasGuardadas[i] == textoNuevo) {
                yaExiste = true
            }
        }
 
        if (yaExiste) {
            mostrarError("Ya agregaste esa tarea! No puedes repetirla.")
            input.value = ""
            return
        }
 
        // guardo el texto en el arreglo de control
        tareasGuardadas.push(textoNuevo)
 
        // creo los elementos
        let tarjeta = document.createElement("li")
        let descripcion = document.createElement("span")
        let badge = document.createElement("span")
        let filaBotones = document.createElement("div")
        let btnSi = document.createElement("button")
        let btnNo = document.createElement("button")
 
        // texto de la tarea
        descripcion.textContent = input.value
        descripcion.style.flex = "1"
        descripcion.style.color = "white"
        descripcion.style.fontSize = "14px"
 
        // badge de estado
        badge.textContent = "Pendiente"
        badge.style.fontSize = "11px"
        badge.style.padding = "2px 8px"
        badge.style.borderRadius = "20px"
        badge.style.background = "rgba(255,255,255,0.12)"
        badge.style.color = "rgba(255,255,255,0.7)"
        badge.style.marginLeft = "10px"
 
        // fila superior con descripcion y badge
        let filaSuperior = document.createElement("div")
        filaSuperior.style.display = "flex"
        filaSuperior.style.alignItems = "center"
        filaSuperior.style.marginBottom = "10px"
        filaSuperior.append(descripcion, badge)
 
        // boton "si la hice"
        btnSi.textContent = "Si la hice"
        btnSi.style.flex = "1"
        btnSi.style.background = "rgba(15, 110, 86, 0.6)"
        btnSi.style.border = "1px solid rgba(93, 202, 165, 0.5)"
        btnSi.style.borderRadius = "8px"
        btnSi.style.color = "#9FE1CB"
        btnSi.style.fontSize = "13px"
        btnSi.style.padding = "8px 0"
        btnSi.style.cursor = "pointer"
 
        // boton "no la hice"
        btnNo.textContent = "No la hice"
        btnNo.style.flex = "1"
        btnNo.style.background = "rgba(152, 60, 29, 0.6)"
        btnNo.style.border = "1px solid rgba(240, 153, 123, 0.5)"
        btnNo.style.borderRadius = "8px"
        btnNo.style.color = "#F5C4B3"
        btnNo.style.fontSize = "13px"
        btnNo.style.padding = "8px 0"
        btnNo.style.cursor = "pointer"
 
        // fila de botones
        filaBotones.style.display = "flex"
        filaBotones.style.gap = "8px"
        filaBotones.append(btnSi, btnNo)
 
        // la tarjeta contenedor
        tarjeta.style.background = "rgba(255, 255, 255, 0.11)"
        tarjeta.style.border = "1px solid rgba(255, 255, 255, 0.18)"
        tarjeta.style.borderRadius = "8px"
        tarjeta.style.padding = "12px 14px"
        tarjeta.style.listStyle = "none"
 
        // cuando hace clic en "si la hice"
        btnSi.addEventListener("click", () => {
            tarjeta.style.background = "rgba(15, 110, 86, 0.35)"
            tarjeta.style.borderColor = "rgba(93, 202, 165, 0.4)"
            descripcion.style.textDecoration = "line-through"
            descripcion.style.color = "rgba(255,255,255,0.5)"
            badge.textContent = "Lograda!"
            badge.style.background = "#085041"
            badge.style.color = "#9FE1CB"
            filaBotones.remove()
            actualizarConteo()
        })
 
        // cuando hace clic en "no la hice"
        btnNo.addEventListener("click", () => {
            tarjeta.style.background = "rgba(152, 60, 29, 0.35)"
            tarjeta.style.borderColor = "rgba(240, 153, 123, 0.4)"
            badge.textContent = "No lograda"
            badge.style.background = "#712B13"
            badge.style.color = "#F5C4B3"
            filaBotones.remove()
            actualizarConteo()
        })
 
        tarjeta.append(filaSuperior, filaBotones)
        listaTareas.appendChild(tarjeta)
        input.value = ""
        actualizarConteo()
 
    } else {
        mostrarError("Escribe algo antes de agregar!")
    }
}
 
function actualizarConteo() {
    let tarjetas = document.querySelectorAll("#listaTareas li")
    let logradas = 0
    let noLogradas = 0
    let pendientes = 0
 
    for (let i = 0; i < tarjetas.length; i++) {
        let badge = tarjetas[i].querySelector("span:last-child")
        if (badge.textContent == "Lograda!") {
            logradas++
        } else if (badge.textContent == "No lograda") {
            noLogradas++
        } else {
            pendientes++
        }
    }
 
    conteo.textContent = logradas + " logradas · " + noLogradas + " no logradas · " + pendientes + " pendientes"
}
 
boton.addEventListener("click", function() {
    crear_tarea()
})
 
input.addEventListener("keydown", function(evento) {
    if (evento.key == "Enter") {
        crear_tarea()
    }
})