document.addEventListener("DOMContentLoaded", function() {

    // 1. CAMBIO DE PÁGINAS (SPA)
    var navLinks = document.querySelectorAll("#nav-links .nav-link, .internal-link, #brand-home");
    var sections = document.querySelectorAll(".view-section");

    navLinks.forEach(function(link) {
        link.addEventListener("click", function(event) {
            event.preventDefault();
            
            var targetPage = link.getAttribute("data-page");
            if (!targetPage) {
                targetPage = "sec-inicio";
            }

            sections.forEach(function(sec) {
                if (sec.id === targetPage) {
                    sec.classList.remove("d-none");
                } else {
                    sec.classList.add("d-none");
                }
            });

            document.querySelectorAll("#nav-links .nav-link").forEach(function(nav) {
                nav.classList.remove("active");
                if (nav.getAttribute("data-page") === targetPage) {
                    nav.classList.add("active");
                }
            });
        });
    });

    // 2. MODAL CON INFORMACIÓN
    var modalTitle = document.getElementById("modalTitle");
    var modalBody = document.getElementById("modalBody");
    var bootstrapModal = new bootstrap.Modal(document.getElementById("infoModal"));

    document.querySelectorAll(".open-modal").forEach(function(btn) {
        btn.addEventListener("click", function() {
            var engine = btn.getAttribute("data-engine");

            if (engine === "unreal") {
                modalTitle.innerText = "Unreal Engine 5 - Detalles";
                modalBody.innerHTML = "<p>Desarrollado por Epic Games. Utiliza Nanite y Lumen para gráficos fotorrealistas de nueva generación.</p>";
            } else if (engine === "unity") {
                modalTitle.innerText = "Unity - Detalles";
                modalBody.innerHTML = "<p>Desarrollado por Unity Technologies. Destaca por su facilidad de uso con lenguaje C# y desarrollo móvil.</p>";
            } else if (engine === "godot") {
                modalTitle.innerText = "Godot Engine - Detalles";
                modalBody.innerHTML = "<p>Ecosistema de código abierto bajo licencia MIT. Estructura ligera basada completamente en Nodos.</p>";
            }
            bootstrapModal.show();
        });
    });

    // 3. LOGICA DE LA TABLA DINÁMICA
    var arregloMotores = [
        { nombre: "Unreal Engine 5", lenguaje: "C++", licencia: "Comercial" },
        { nombre: "Unity", lenguaje: "C#", licencia: "Suscripción" },
        { nombre: "Godot Engine", lenguaje: "GDScript", licencia: "MIT (Libre)" }
    ];

    var tBody = document.getElementById("tableBody");
    var searchInput = document.getElementById("tableSearch");
    var addForm = document.getElementById("addEngineForm");

    function cargarTabla(datos) {
        tBody.innerHTML = "";
        
        for (var i = 0; i < datos.length; i++) {
            var fila = document.createElement("tr");
            
            fila.innerHTML = "<td>" + datos[i].nombre + "</td>" +
                             "<td>" + datos[i].lenguaje + "</td>" +
                             "<td>" + datos[i].licencia + "</td>" +
                             "<td>Alta Eficiencia</td>" +
                             "<td class='text-center'>" +
                                "<button class='btn btn-danger btn-sm btn-borrar' data-pos='" + i + "'>Eliminar</button>" +
                             "</td>";
                             
            tBody.appendChild(fila);
        }

        // Evento para borrar renglones
        document.querySelectorAll(".btn-borrar").forEach(function(delBtn) {
            delBtn.addEventListener("click", function() {
                var posicion = delBtn.getAttribute("data-pos");
                arregloMotores.splice(posicion, 1);
                cargarTabla(arregloMotores);
            });
        });
    }

    cargarTabla(arregloMotores);

    // Filtro de búsqueda básico
    searchInput.addEventListener("keyup", function() {
        var texto = searchInput.value.toLowerCase();
        var filtrados = [];

        for (var i = 0; i < arregloMotores.length; i++) {
            if (arregloMotores[i].nombre.toLowerCase().indexOf(texto) > -1 || 
                arregloMotores[i].lenguaje.toLowerCase().indexOf(texto) > -1) {
                filtrados.push(arregloMotores[i]);
            }
        }
        cargarTabla(filtrados);
    });

    // Formulario para insertar un nuevo motor
    addForm.addEventListener("submit", function(e) {
        e.preventDefault();
        
        var nuevoMotor = {
            nombre: document.getElementById("formName").value,
            lenguaje: document.getElementById("formLang").value,
            licencia: document.getElementById("formLicense").value
        };

        arregloMotores.push(nuevoMotor);
        cargarTabla(arregloMotores);
        addForm.reset();
        
        var descolapsar = bootstrap.Collapse.getInstance(document.getElementById("formCollapse"));
        descolapsar.hide();
    });

    // 4. VALIDACIÓN MANUAL DEL FORMULARIO DE CONTACTO
    var cForm = document.getElementById("contactForm");
    var formAlert = document.getElementById("formAlert");

    cForm.addEventListener("submit", function(e) {
        e.preventDefault();

        var txtName = document.getElementById("contactName").value.trim();
        var txtEmail = document.getElementById("contactEmail").value.trim();
        var selectEng = document.getElementById("contactEngine").value;
        var txtMsg = document.getElementById("contactMessage").value.trim();

        formAlert.classList.remove("d-none", "alert-danger", "alert-success");

        // Comprobaciones básicas de cadenas vacías o longitud
        if (txtName.length < 4) {
            formAlert.classList.add("alert-danger");
            formAlert.innerText = "Error: El nombre completo debe tener mínimo 4 caracteres.";
            return;
        }

        if (txtEmail.indexOf("@") === -1 || txtEmail.indexOf(".") === -1) {
            formAlert.classList.add("alert-danger");
            formAlert.innerText = "Error: Por favor introduce un correo válido.";
            return;
        }

        if (selectEng === "") {
            formAlert.classList.add("alert-danger");
            formAlert.innerText = "Error: Debes elegir un ecosistema de la lista.";
            return;
        }

        if (txtMsg === "") {
            formAlert.classList.add("alert-danger");
            formAlert.innerText = "Error: El campo de descripción no puede estar vacío.";
            return;
        }

        // Si todo sale bien
        formAlert.classList.add("alert-success");
        formAlert.innerText = "Formulario enviado de manera exitosa.";
        cForm.reset();
    });
});