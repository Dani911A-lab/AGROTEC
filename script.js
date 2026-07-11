const botones = document.querySelectorAll(".card");

botones.forEach(boton => {

    boton.addEventListener("click", () => {

        const opcion = boton.dataset.opcion;

        if(opcion === "Producción"){

            window.location.href = "produccion.html";
            return;

        }

        alert("Seleccionaste: " + opcion);

    });

});