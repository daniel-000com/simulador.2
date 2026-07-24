
  let clientes = [];
  let creditos = [];

  let tasaInteres = 15;
  let clienteSeleccionado = null;
  let cuotaCalculada = 0;
  let montoCalculado = 0;
  let plazoCalculado = 0;
  let creditoAprobado = false;
  let estadoBoton = document.getElementById("btnSolicitarCredito");

  
//Para recuperar o mostrar información usar los métodos de la clase utilitarios, puede agregar métodos adicionales en utilitarios
document.getElementById("parametros").classList.remove("activa");

function ocultarSecciones(){
  document.getElementById("parametros").classList.remove("activa");
  document.getElementById("clientes").classList.remove("activa");
  document.getElementById("credito").classList.remove("activa");
  document.getElementById("listaCreditos").classList.remove("activa");
}

function mostrarSeccion(idcom){
  ocultarSecciones();
  document.getElementById(idcom).classList.add("activa");
  
}

function guardarTasa(){
  let cmpTasa = recuperarInt("tasaInteres");
  if(cmpTasa < 10 || cmpTasa >20){
    document.getElementById("mensajeTasa").textContent =
    "❌ la tasa debe estar entre 10 y 20";
  }
  else{
    tasaInteres = cmpTasa;
    document.getElementById("mensajeTasa").textContent ="✅ tasa guardada correctamente";
  }

}

function guardarCliente(){
  
  let recupCedula = recuperaraTexto("txtCedula");
  let nuevoCliente = buscarCliente(recupCedula);
   let recupNombre = recuperaraTexto("txtNombre");
   let recupApellido = recuperaraTexto("txtApellido");
   let recupIngresos = recuperarInt("txtIngresos");
   let recupEgresos = recuperarInt("txtEgresos");
   let cliente = {};
   if(nuevoCliente == null){
     cliente.cedula = recupCedula;
   cliente.nombre = recupNombre;
   cliente.apellido = recupApellido;
   cliente.ingresos = recupIngresos;
   cliente.egresos = recupEgresos;
   clientes.push(cliente) 
   pintarCliente();
   }else{
    nuevoCliente.nombre = recupNombre;
    nuevoCliente.apellido = recupApellido;
    nuevoCliente.ingresos = recupIngresos;
    nuevoCliente.egresos = recupEgresos;
    pintarCliente();
   }
  
}

function pintarCliente(){
  let actualizarTabla = document.getElementById("tablaClientes");
  let nvCliente;
  let pantalla = "";
  for( let i = 0; i<clientes.length; i++ ){
    nvCliente = clientes[i]
    pantalla += "<tr>"
    pantalla += "<td>"+nvCliente.cedula+"</td>"
    pantalla += "<td>"+nvCliente.nombre+"</td>"
    pantalla += "<td>"+nvCliente.apellido+"</td>"
    pantalla += "<td>"+nvCliente.ingresos+"</td>"
    pantalla += "<td>"+nvCliente.egresos+"</td>"
    pantalla += "<td><button onclick='seleccionarCliente("+nvCliente.cedula+")'>Actualizar</button></td>"
    pantalla += "</tr>"
 }
 actualizarTabla.innerHTML = pantalla;
  
}

function buscarCliente(cedula){
    let elementoCliente;
    for( let i=0; i<clientes.length; i++){
        elementoCliente = clientes[i];
    if(elementoCliente.cedula == cedula){
       return elementoCliente;
    }
    }
    
return null

}

function seleccionarCliente(cedula){
  clienteSeleccionado= buscarCliente(cedula);
  if(clienteSeleccionado != null){
    mostrarTextoEnCaja("txtCedula",clienteSeleccionado.cedula);
    mostrarTextoEnCaja("txtNombre",clienteSeleccionado.nombre);
    mostrarTextoEnCaja("txtApellido",clienteSeleccionado.apellido);
    mostrarTextoEnCaja("txtIngresos",clienteSeleccionado.ingresos);
    mostrarTextoEnCaja("txtEgresos",clienteSeleccionado.egresos);
  }

}

function limpiar(){
    mostrarTextoEnCaja("txtCedula","");
    mostrarTextoEnCaja("txtNombre","");
    mostrarTextoEnCaja("txtApellido","");
    mostrarTextoEnCaja("txtIngresos","");
    mostrarTextoEnCaja("txtEgresos","");
}

function buscarClienteCredito(){
  let cedula = recuperaraTexto("buscarCedulaCredito");
  let datosCedula = buscarCliente(cedula);
  let datosClienteCredito = document.getElementById("datosClienteCredito")
  let mostrarDatosCliente ="";
if(datosCedula != null){
  clienteSeleccionado = datosCedula;
  mostrarDatosCliente += "<h3>Datos del Cliente</h3>"
  mostrarDatosCliente += "<p><strong>Cédula:</strong>"+datosCedula.cedula+"</p>"
  mostrarDatosCliente += "<p><strong>Nombre:</strong>"+datosCedula.nombre+"</p>"
  mostrarDatosCliente += "<p><strong>Apellido:</strong>"+datosCedula.apellido+"</p>"
  mostrarDatosCliente += "<p><strong>Ingresos:</strong>"+datosCedula.ingresos+"</p>"
  mostrarDatosCliente += "<p><strong>Egresos:</strong>"+datosCedula.egresos+"</p>"

}else{
  mostrarDatosCliente += "<h3>'cliente no fue encontrado'</h3>"
}
datosClienteCredito.innerHTML = mostrarDatosCliente;
}

function calcularCredito(){
  let resultadoCredito = document.getElementById("resultadoCredito");
  let ingresosFloat=recuperarFloat("txtIngresos");
  let egresosFloat=recuperarFloat("txtEgresos");
  let monto = recuperarFloat("montoCredito");
  plazoCalculado = parseInt(document.getElementById("plazoCredito").value);

    let saldoDisponible=calcularDisponible(ingresosFloat,egresosFloat);

    let capacidadDePago=calcularCapacidadPago(saldoDisponible);

    let interes = calcularInteresSimple(monto, tasaInteres, plazoCalculado);

    let totalPagar = calcularTotalPagar(monto, tasaInteres);
    montoCalculado = totalPagar;

    cuotaCalculada = calcularCuotaMensual(totalPagar, plazoCalculado);
    creditoAprobado = aprobarCredito(capacidadDePago,cuotaCalculada);
    
    let informacionCredito = "<p><strong>Capacidad de pago: </strong>"+capacidadDePago.toFixed(2)+"</p>"
        informacionCredito += "<p><strong>Intetrs: </strong>"+interes.toFixed(2)+"</p>"
        informacionCredito +="<p><strong>Total a pagar: </strong>"+totalPagar.toFixed(2)+"</p>"
        informacionCredito +="<p><strong>Cuota Mensual: </strong>"+cuotaCalculada.toFixed(2)+"</p>"
    let estadoEl;
    if (cuotaCalculada <= capacidadDePago) {
        estadoEl = "✅ APROBADO";
        resultadoCredito.className = "aprobado";
        estadoBoton.disabled = false
    
     } else {
        estadoEl = "❌ RECHAZADO"; 
        resultadoCredito.className = "rechazado";
   }
   informacionCredito += "<p><strong>RESULTADO</strong></p>"
   informacionCredito += "<p><strong>"+estadoEl+"</strong></p>"
   resultadoCredito.innerHTML = informacionCredito;

}

function aprobarCredito(capacidadPago,cuotaMensual){
    if (capacidadPago>cuotaMensual){
        return true
    }
    else{
        return false
    }
}

function solicitarCredito(){
  let cedula = recuperaraTexto("buscarCedulaCredito");
  if (creditoAprobado == true){
  let clienteSeleccionado=buscarCliente(cedula)
  let credito = {
    cedula : clienteSeleccionado.cedula,
    nombre : clienteSeleccionado.nombre,
    apellido :  clienteSeleccionado.apellido,
    monto : montoCalculado,
    tasa : tasaInteres,
    plazo : plazoCalculado,
    cuota :cuotaCalculada
    }
    creditos.push(credito)
    alert("✅ Crédito asignado correctamente");
  }
  else {
    estadoBoton.disabled = true;
  }
  }

  function buscarCreditos (cedula) {
  let datosCreditoCliente = [];
    for (let i = 0 ;i<creditos.length;i++){
        if (cedula == creditos[i].cedula){
        datosCreditoCliente.push(creditos[i])
        } 
    }
    return datosCreditoCliente
}

function pintarCreditos (creditos){
  let tabla = document.getElementById("tablaCreditos");
  let elementosTabla = "";
  for (let i = 0 ; i< creditos.length;i++){
      let datosCreditos = creditos[i]
      let meses = datosCreditos.plazo * 12
      elementosTabla += "<tr><td>"+datosCreditos.cedula+"</td>"
      elementosTabla += "<td>"+datosCreditos.nombre+"</td>"
      elementosTabla += "<td>"+datosCreditos.apellido+"</td>"
      elementosTabla += "<td>"+datosCreditos.monto.toFixed(2)+"</td>"
      elementosTabla += "<td>"+datosCreditos.tasa+" %"+"</td>"
      elementosTabla += "<td>"+meses+" meses</td>"
      elementosTabla += "<td>"+datosCreditos.cuota.toFixed(2)+"</td>"
      elementosTabla += "<td><button>Eliminar</button></td></tr>"
  }
  tabla.innerHTML = elementosTabla;

}

function buscarCreditosCliente(){
  let cedula = recuperaraTexto("buscarCedulaListado")
  let datos =buscarCreditos(cedula)
  pintarCreditos (datos)
}

