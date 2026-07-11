const haciendas = [

    {
        nombre:"PORVENIR",
        cajas:3245
    },

    {
        nombre:"ESPERANZA",
        cajas:1856
    },

    {
        nombre:"EL CISNE",
        cajas:932
    },

    {
        nombre:"VAQUERIA",
        cajas:2748
    },

    {
        nombre:"ESTRELLITA",
        cajas:1184
    },

    {
        nombre:"PRIMAVERA",
        cajas:3085
    },

    {
        nombre:"MARIA",
        cajas:4896
    },

    {
        nombre:"VILLA",
        cajas:2615
    },

    {
        nombre:"ECHEVERRIA",
        cajas:2432
    },

    {
        nombre:"AGRO&SOL",
        cajas:4518
    },

    {
        nombre:"CACAO",
        cajas:1375
    }

];


const lista = document.getElementById("listaHaciendas");


let totalOro = 0;
let totalPeninsula = 0;



haciendas.forEach(hacienda => {


    const tarjeta = document.createElement("div");

    tarjeta.className = "fila";


    tarjeta.innerHTML = `

        <div class="nombre">
            ${hacienda.nombre}
        </div>

        <div class="valor">
            ${hacienda.cajas.toLocaleString()} cajas
        </div>

    `;


    tarjeta.addEventListener("click",()=>{


        window.location.href = 
        "detalle.html?hacienda=" + encodeURIComponent(hacienda.nombre);


    });


    lista.appendChild(tarjeta);



    if(hacienda.nombre === "AGRO&SOL"){


        totalPeninsula += hacienda.cajas;


    }else{


        totalOro += hacienda.cajas;


    }


});



const totalGlobal = totalOro + totalPeninsula;



document.getElementById("totalOro").textContent =
totalOro.toLocaleString() + " cajas";



document.getElementById("totalPeninsula").textContent =
totalPeninsula.toLocaleString() + " cajas";



document.getElementById("totalGlobal").textContent =
totalGlobal.toLocaleString() + " cajas";





document.getElementById("volver").addEventListener("click",()=>{


    window.location.href="index.html";


});