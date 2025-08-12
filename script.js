function adicionarTarefa() {
  const input = document.getElementById("novaTarefa");
  const texto = input.value;

  if (texto.trim() !== "") {
    const lista = document.getElementById("listaTarefas");
    const item = document.createElement("li");
    item.textContent = texto;
    lista.appendChild(item);
    input.value = "";
  }
  
}

 function apagarTarefas () {
  document.getElementById("listaTarefas").innerHTML = "";
  
 
 }


   