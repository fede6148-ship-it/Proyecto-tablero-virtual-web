javascript
function tirarDado(caras) {
  // Genera un número aleatorio entre 1 y la cantidad de caras
  const resultado = Math.floor(Math.random() * caras) + 1;

  // Muestra el resultado grande en pantalla
  const divResultado = document.getElementById("resultado");
  divResultado.textContent = `d${caras}: ${resultado}`;

  // Agrega al historial
  const historial = document.getElementById("historial");
  const item = document.createElement("li");
  item.textContent = `d${caras} → ${resultado}`;
  historial.prepend(item); // Lo agrega arriba de todo
}

// Agrega eventos a los botones
document.getElementById("d4").addEventListener("click", () => tirarDado(4));
document.getElementById("d6").addEventListener("click", () => tirarDado(6));
document.getElementById("d8").addEventListener("click", () => tirarDado(8));
document.getElementById("d10").addEventListener("click", () => tirarDado(10));
document.getElementById("d12").addEventListener("click", () => tirarDado(12));
document.getElementById("d20").addEventListener("click", () => tirarDado(20));  
document.getElementById("d100").addEventListener("click", () => tirarDado(100));

