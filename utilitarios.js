function recuperaraTexto(idComponente){
    let componente;
    let valorIngresado;
    componente=document.getElementById(idComponente);
    valorIngresado=componente.value;
    return valorIngresado;
    }
    
    function recuperarInt(idComponente){
        let valorCaja=recuperaraTexto(idComponente);
        let valorEntero=parseInt(valorCaja);
        return valorEntero;
    }
    function recuperarFloat(idComponente){
        let valorCaja=recuperaraTexto(idComponente);
        let valorFlotante=parseFloat(valorCaja);
        return valorFlotante;
    }
    function mostrarTexto(idComponente,mensaje){
        let componente;
        componente=document.getElementById(idComponente);
        componente.innerText=mensaje;
    }
    function mostrarTextoEnCaja(idComponente,mensaje){
        let componente;
        componente=document.getElementById(idComponente);
        componente.value=mensaje;
    }
    
    function mostrarImagen(idComponente,rutaImagen){
        let componente;
        componente=document.getElementById(idComponente);
        componente.src = rutaImagen;
    
    }

    function calcularDisponible(ingresos,egresos){
let valorDisponible=0
valorDisponible=ingresos-egresos;
return valorDisponible <0 ? 0 :valorDisponible;
}

function calcularCapacidadPago(valorDisponible){
let resultado = valorDisponible /2;
return resultado;
}

function calcularInteresSimple(monto, tasa, plazoAnios) {
let interes;
interes = plazoAnios * monto * (tasa / 100);
return interes;
}

function calcularTotalPagar(monto, interes) {
let total;
total = monto + interes + 100;
return total;
}

function calcularCuotaMensual(total, plazoAnios) {
let cuota;
let meses = plazoAnios * 12;
cuota = total / meses;
return cuota;
}