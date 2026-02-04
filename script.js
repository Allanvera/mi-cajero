// variable que inicia el sistema 

let saldo = 10000;
const PIN_CORRECTO = "2004";
let intentos = 0;
const MAX_INTENTOS = 3;

// agrega un numero al placeholder pin 

function appendNumber(num) {
    const pinInput = document.getElementById("pinInput");


// solo ingresar mas numero si no ha superado 3 intentos 

if (intentos < MAX_INTENTOS) {
    pinInput.value += num;
}

}


// linpiar el campo de pin

function clearInput() {
    document.getElementById("pinInput").value = "";
}


// verificacion PIN

function verificarPin() {
    const pin = document.getElementById("pinInput").value;
    const mensaje = document.getElementById("mensajePin");

    if (pin === PIN_CORRECTO ){
        // si el pin es correcto, pase al menu 
        document.getElementById("login").classList.add("hidden");
        document.getElementById("menu").classList.remove("hidden");
        mensaje.textContent = "";
        intentos = 0;

    } else{
        intentos++;
        mensaje.textContent = `PIN incorrecto. Intento ${intentos} de ${MAX_INTENTOS}`;

        mensaje.classList.remove("flash");
        void mensaje.offsetWidth;
        mensaje.classList.add("flash");

        clearInput();

        //bloqueo por maximo intento
        if(intentos >= MAX_INTENTOS) {
            mensaje.textContent = "Acceso bloqueado. contacto con el Banco.";

            //desactiven todos los botones

            document.querySelectorAll(".keypad button").forEach(btn => btn.disabled = true);

        }

    }

}

function mostrarOperacion(tipo){
    const operacion =document.getElementById("operacion");
    operacion.classList.remove("hidden");
    operacion.setAttribute("data-tipo", tipo);
    document.getElementById("resultado").textContent = "";
}

function ejecutarOperacion(){
    const tipo = document.getElementById("operacion").getAttribute("data-tipo");
    const monto = parseFloat(document.getElementById("monto").value);


    if (isNaN(monto) || monto <= 0 ){
        document.getElementById("resultado").textContent = "Monto Invalido.";
        return;
    }

    if (tipo === "depositar"){
        saldo +=monto;
        document.getElementById("resultado").textContent =  `Depósito exitoso. Nuevo saldo: $${saldo}`;

    } else if (tipo === "retirar"){
        if (monto > saldo){
            document.getElementById("resultado").textContent = "Fondos insuficientes.";
        }else{
            saldo -= monto;
            document.getElementById("resultado").textContent = `Retiro exitoso. Nuevo saldo: $${saldo}`;
        }
    }

    document.getElementById("saldo").textContent = saldo;
    document.getElementById("monto").value = "";
    document.getElementById("operacion").classList.add("hidden");
}

//cerrar seccion y  reinicio de sistema 

function salir () {
    saldo = 10000;
    intentos = 0;

    document.getElementById("menu").classList.add("hidden");
    document.getElementById("login").classList.remove("hidden");
    clearInput();
    document.getElementById("saldo").textContent = saldo;
    document.getElementById("resultado").textContent = "";
    document.getElementById("mensajePin").textContent = "";

    document.querySelectorAll(".keypad button").forEach(btn => btn.disabled = false);
}