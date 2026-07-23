
  let clientes = [];
  let creditos = [];

  let tasaInteres = 15;
  let clienteSeleccionado = null;
  let cuotaCalculada = 0;
  let montoCalculado = 0;
  let plazoCalculado = 0;
  let creditoAprobado = false;

  
//Para recuperar o mostrar información usar los métodos de la clase utilitarios, puede agregar métodos adicionales en utilitarios
document.getElementById("parametros").classList.remove("activa");

function ocultarSecciones(){
  document.getElementById("parametros").classList.remove("activa");
  document.getElementById("clientes").classList.remove("activa");
  document.getElementById("credito").classList.remove("activa");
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
  let plazoAnios = parseInt(document.getElementById("plazoCredito").value);
  let tasaInteres = parseFloat(document.getElementById("tasaInteres").value);

    let saldoDisponible=calcularDisponible(ingresosFloat,egresosFloat);

    let capacidadDePago=calcularCapacidadPago(saldoDisponible);

    let interes = calcularInteresSimple(monto, tasaInteres, plazoAnios);

    let totalPagar = calcularTotalPagar(monto, interes);

    let cuotaMensual = calcularCuotaMensual(totalPagar, plazoAnios);
    
    let informacionCredito = "<p><strong>Capacidad de pago: </strong>"+capacidadDePago.toFixed(2)+"</p>"
        informacionCredito += "<p><strong>Intetrs: </strong>"+interes.toFixed(2)+"</p>"
        informacionCredito +="<p><strong>Total a pagar: </strong>"+totalPagar.toFixed(2)+"</p>"
        informacionCredito +="<p><strong>Cuota Mensual: </strong>"+cuotaMensual.toFixed(2)+"</p>"
    let estadoEl;
    if (cuotaMensual <= capacidadDePago) {
        estadoEl = "✅ APROBADO";
        resultadoCredito.className = "aprobado";
    
     } else {
        estadoEl = "❌ RECHAZADO"; 
        resultadoCredito.className = "rechazado";
   }
   informacionCredito += "<p><strong>RESULTADO</strong></p>"
   informacionCredito += "<p><strong>"+estadoEl+"</strong></p>"
   resultadoCredito.innerHTML = informacionCredito;


}
