
  let clientes = [];
  let creditos = [];

  let tasaInteres = 15;
  let clienteSeleccionado = null;
  let cuotaCalculada = 0;
  let montoCalculado = 0;
  let plazoCalculado = 0;
  let creditoAprobado = false;

  
//Para recuperar o mostrar información usar los métodos de la clase utilitarios, puede agregar métodos adicionales en utilitarios
document.getElementById("parametros").classList.add("activa");
document.getElementById("parametros").classList.remove("activa");

function ocultarSecciones(){
  document.getElementById("parametros").classList.remove("activa");
  document.getElementById("clientes").classList.remove("activa");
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
    document.getElementById("mensajeTasa").textContent ="✅ ";
  }

}

