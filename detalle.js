const parametros = new URLSearchParams(window.location.search);


const hacienda = parametros.get("hacienda") || "Hacienda";


document.getElementById("tituloHacienda").textContent =
"🌱 " + hacienda;



const listaSemanas = document.getElementById("listaSemanas");



const datosCajas = [];


// Genera semanas 1 a 27

for(let semana = 1; semana <= 27; semana++){

    datosCajas.push({

        semana: semana,

        cajas: Math.floor(Math.random() * (5000 - 800 + 1)) + 800

    });

}



function mostrarCajas(){


    listaSemanas.innerHTML = "";


    document.getElementById("tituloTipo").textContent =
    "📦 CAJAS";



    const maxCajas = Math.max(
        ...datosCajas.map(d=>d.cajas)
    );



    datosCajas.forEach(dato=>{


        const porcentaje = 
        (dato.cajas / maxCajas) * 100;



        listaSemanas.innerHTML += `


        <div class="semana">


            <div class="numeroSemana">

    SEM ${dato.semana.toString().padStart(2,"0")}

</div>


            <div class="barra-contenedor">

                <div 
                class="barra" 
                style="width:${porcentaje}%">
                </div>

            </div>


            <div class="valorSemana">

                ${dato.cajas.toLocaleString()}

            </div>


        </div>


        `;


    });


}



mostrarCajas();





const botones = document.querySelectorAll(".boton");



botones.forEach(boton=>{


    boton.addEventListener("click",()=>{


        botones.forEach(b=>{

            b.classList.remove("activo");

        });



        boton.classList.add("activo");



        const tipo = boton.dataset.tipo;



        if(tipo==="cajas"){

            mostrarCajas();

        }



        if(tipo==="racimos"){


            document.getElementById("tituloTipo").textContent =
            "🌱 RACIMOS";


            listaSemanas.innerHTML =
            "<div class='semana'>Módulo de racimos próximamente</div>";

        }



        if(tipo==="rechazos"){


            document.getElementById("tituloTipo").textContent =
            "❌ RECHAZOS";


            listaSemanas.innerHTML =
            "<div class='semana'>Módulo de rechazos próximamente</div>";

        }


    });


});





document.getElementById("volver").addEventListener("click",()=>{


    window.location.href="produccion.html";


});