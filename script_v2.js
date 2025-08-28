const envoltura2 = document.querySelector(".envoltura-sobre");
const carta2 = document.querySelector(".carta");

document.addEventListener("click", (e) => {
    if (e.target.matches(".sobre") || 
        e.target.matches(".solapa-derecha") ||
        e.target.matches(".solapa-izquierda") ||
        e.target.matches(".corazon")) {
        envoltura2.classList.toggle("abierto");
      
    } else if (e.target.matches(".sobre *")) {
        if (!carta2.classList.contains("abierta")) {
            carta2.classList.add("mostrar-carta");

            setTimeout(() => {
                carta2.classList.remove("mostrar-carta");
                carta2.classList.add("abierta");
            }, 500);
            envoltura2.classList.add("desactivar-sobre")
        } else {
            carta2.classList.add("cerrando-carta");
            envoltura2.classList.remove("desactivar-sobre");

            setTimeout(() => {
                carta2.classList.remove("cerrando-carta")
                carta2.classList.remove("abierta")
            }, 500);
        }

    } 
});

// Crear luces flotantes
const lucesContenedor = document.querySelector(".luces");

for (let i = 0; i < 30; i++) { // Aumenta de 20 a 30 (opcional)
  const luz = document.createElement("div");
  luz.classList.add("luz");

  // Posición aleatoria en el ancho de la pantalla
  luz.style.left = Math.random() * 100 + "vw";
  // Tamaño aleatorio
  const size = Math.random() * 15 + 10;
  luz.style.width = size + "px";
  luz.style.height = size + "px";
  // Duración y delay aleatorio
  luz.style.animationDuration = (Math.random() * 5 + 5) + "s";
  luz.style.animationDelay = Math.random() * 5 + "s";

  lucesContenedor.appendChild(luz);
}

