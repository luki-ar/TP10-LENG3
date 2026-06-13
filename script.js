let pasoActual = 1;

function val_1() {
    let input = document.getElementById("q1");
    let msj = document.getElementById("msj1");
    let valor = input.value.trim();

    if (valor == "") {
        input.style.borderColor = "gray";
        msj.innerHTML = "El campo no puede estar vacio";
        msj.style.color = "gray";
        return false;
    }

    let regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (valor.length < 3 || regex.test(valor) == false) {
        input.style.borderColor = "red";
        msj.innerHTML = "Solo letras y minimo 3 caracteres";
        msj.style.color = "red";
        return false;
    }

    input.style.borderColor = "green";
    msj.innerHTML = "";
    return true;
}

function val_2() {
    let input = document.getElementById("q2");
    let msj = document.getElementById("msj2");
    
    if (input.value == "") {
        input.style.borderColor = "gray";
        msj.innerHTML = "Selecciona una raza del menu";
        msj.style.color = "gray";
        return false;
    }
    input.style.borderColor = "green";
    msj.innerHTML = "";
    return true;
}

function val_3() {
    let input = document.getElementById("q3");
    let msj = document.getElementById("msj3");
    
    if (input.value == "") {
        input.style.borderColor = "gray";
        msj.innerHTML = "Selecciona una clase";
        msj.style.color = "gray";
        return false;
    }
    input.style.borderColor = "green";
    msj.innerHTML = "";
    return true;
}

function val_4() {
    let input = document.getElementById("q4");
    let msj = document.getElementById("msj4");
    let valor = input.value.trim();

    if (valor == "") {
        input.style.borderColor = "gray";
        msj.innerHTML = "Falta el reino";
        msj.style.color = "gray";
        return false;
    }

    let regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (valor.length < 3 || regex.test(valor) == false) {
        input.style.borderColor = "red";
        msj.innerHTML = "Solo letras y minimo 3 letras";
        msj.style.color = "red";
        return false;
    }
    input.style.borderColor = "green";
    msj.innerHTML = "";
    return true;
}

function val_5() {
    let input = document.getElementById("q5");
    let msj = document.getElementById("msj5");
    let valor = input.value.trim();

    if (valor == "") {
        input.style.borderColor = "gray";
        msj.innerHTML = "Falta el arma";
        msj.style.color = "gray";
        return false;
    }

    let regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (valor.length < 3 || regex.test(valor) == false) {
        input.style.borderColor = "red";
        msj.innerHTML = "Letras nomas y min 3 caracteres";
        msj.style.color = "red";
        return false;
    }
    input.style.borderColor = "green";
    msj.innerHTML = "";
    return true;
}

function val_6() {
    let input = document.getElementById("q6");
    let msj = document.getElementById("msj6");
    let valor = input.value.trim();

    if (valor == "") {
        input.style.borderColor = "gray";
        msj.innerHTML = "Falta el ID";
        msj.style.color = "gray";
        return false;
    }

    if (isNaN(valor) || valor.length != 6) {
        input.style.borderColor = "red";
        msj.innerHTML = "Solo numeros, exactamente 6 digitos";
        msj.style.color = "red";
        return false;
    }
    input.style.borderColor = "green";
    msj.innerHTML = "";
    return true;
}

function val_7() {
    let input = document.getElementById("q7");
    let msj = document.getElementById("msj7");
    let valor = input.value.trim();

    if (valor == "") {
        input.style.borderColor = "gray";
        msj.innerHTML = "Falta poner la vida";
        msj.style.color = "gray";
        return false;
    }

    if (isNaN(valor) || Number(valor) < 1 || Number(valor) > 999) {
        input.style.borderColor = "red";
        msj.innerHTML = "Deben ser numeros entre 1 y 999";
        msj.style.color = "red";
        return false;
    }
    input.style.borderColor = "green";
    msj.innerHTML = "";
    return true;
}

function val_8() {
    let input = document.getElementById("q8");
    let msj = document.getElementById("msj8");
    let valor = input.value.trim();

    if (valor == "") {
        input.style.borderColor = "gray";
        msj.innerHTML = "Faltan las batallas";
        msj.style.color = "gray";
        return false;
    }

    if (isNaN(valor) || Number(valor) < 0) {
        input.style.borderColor = "red";
        msj.innerHTML = "Numero invalido, minimo 0";
        msj.style.color = "red";
        return false;
    }
    input.style.borderColor = "green";
    msj.innerHTML = "";
    return true;
}

function val_9() {
    let input = document.getElementById("q9");
    let msj = document.getElementById("msj9");
    let valor = input.value;

    if (valor == "") {
        input.style.borderColor = "gray";
        msj.innerHTML = "Seleccione una fecha";
        msj.style.color = "gray";
        return false;
    }

    let hoy = new Date();
    let nacio = new Date(valor);
    let edad = hoy.getFullYear() - nacio.getFullYear();
    let mes = hoy.getMonth() - nacio.getMonth();
    
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacio.getDate())) {
        edad--;
    }

    if (edad < 18) {
        input.style.borderColor = "red";
        msj.innerHTML = "El personaje debe tener mas de 18 años";
        msj.style.color = "red";
        return false;
    }
    
    input.style.borderColor = "green";
    msj.innerHTML = "";
    return true;
}

function val_10() {
    let input = document.getElementById("q10");
    let msj = document.getElementById("msj10");
    let valor = input.value;

    if (valor == "") {
        input.style.borderColor = "gray";
        msj.innerHTML = "Ponga la fecha de inicio";
        msj.style.color = "gray";
        return false;
    }

    let hoy = new Date();
    let comienzo = new Date(valor);
    
    hoy.setHours(0,0,0,0);
    comienzo.setHours(0,0,0,0);

    if (comienzo > hoy) {
        input.style.borderColor = "red";
        msj.innerHTML = "La fecha no puede ser en el futuro"; 
        msj.style.color = "red";
        return false;
    }
    input.style.borderColor = "green";
    msj.innerHTML = "";
    return true;
}

function siguiente() {
    let valido = false;
    
    if (pasoActual == 1) valido = val_1();
    else if (pasoActual == 2) valido = val_2();
    else if (pasoActual == 3) valido = val_3();
    else if (pasoActual == 4) valido = val_4();
    else if (pasoActual == 5) valido = val_5();
    else if (pasoActual == 6) valido = val_6();
    else if (pasoActual == 7) valido = val_7();
    else if (pasoActual == 8) valido = val_8();
    else if (pasoActual == 9) valido = val_9();
    else if (pasoActual == 10) valido = val_10();

    if (valido) {
        document.getElementById("q" + pasoActual).disabled = true;
        
        if (pasoActual < 10) {
            pasoActual++;
            document.getElementById("paso" + pasoActual).classList.remove("d-none");
            document.getElementById("btnRetroceder").disabled = false;
        } else {
            finalizar();
        }
    }
}

function retroceder() {
    if (pasoActual > 1) {
        document.getElementById("paso" + pasoActual).classList.add("d-none");
        pasoActual--;
        document.getElementById("q" + pasoActual).disabled = false;
        
        if (pasoActual == 1) {
            document.getElementById("btnRetroceder").disabled = true;
        }
    }
}

function reiniciar() {
    for (let i = 1; i <= 10; i++) {
        let input = document.getElementById("q" + i);
        let divPaso = document.getElementById("paso" + i);
        let msj = document.getElementById("msj" + i);
        
        input.value = "";
        input.disabled = false;
        input.style.borderColor = "";
        msj.innerHTML = "";
        
        if (i > 1) {
            divPaso.classList.add("d-none");
        }
    }
    
    pasoActual = 1;
    document.getElementById("btnRetroceder").disabled = true;
    document.getElementById("botones").classList.remove("d-none");
    document.getElementById("mensajeFinal").classList.add("d-none");
}

function finalizar() {
    document.getElementById("botones").classList.add("d-none"); 
    
    let nombre = document.getElementById("q1").value;
    let raza = document.getElementById("q2").value;
    let clase = document.getElementById("q3").value;
    
    let cartel = document.getElementById("mensajeFinal");
    cartel.innerHTML = `¡Registro exitoso, ${nombre}! Tu leyenda comienza hoy. ¡Que la Gran Alianza guíe tus pasos, ${clase} de los ${raza}! `;
    cartel.classList.remove("d-none");
}