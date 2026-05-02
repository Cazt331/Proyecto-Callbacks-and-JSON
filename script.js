// 1. Objeto JSON inicial (Base de datos simulada)
let biblioteca = {
  libros: [
    {
      titulo: "Cien años de soledad",
      autor: "Gabriel García Márquez",
      genero: "Realismo mágico",
      disponible: true,
    },
    {
      titulo: "1984",
      autor: "George Orwell",
      genero: "Distopía",
      disponible: true,
    },
  ],
};

//imprimir resultados en la pantalla
const logOutput = document.getElementById("log-output");

function imprimirEnConsola(mensaje) {
  logOutput.innerText = mensaje;
}

// 2. Simulación de lectura de datos (Asincrónico con Callback)
function leerDatos(callback) {
  imprimirEnConsola("Leyendo base de datos...");
  setTimeout(() => {
    callback(biblioteca);
  }, 1000);
}

// 4. Simulación de escritura de datos (Asincrónico con Callback)
function escribirDatos(nuevoEstadoBiblioteca, mensajeExito, callback) {
  imprimirEnConsola("Guardando cambios en el servidor...");
  setTimeout(() => {
    biblioteca = nuevoEstadoBiblioteca;
    callback(mensajeExito);
  }, 1000);
}

// --- FUNCIONES DE INTERACCIÓN ---

// 1. Consultar Inventario
function mostrarLibros() {
  leerDatos((datos) => {
    let inventario = "📋 INVENTARIO ACTUAL:\n\n";
    datos.libros.forEach((libro, index) => {
      const estado = libro.disponible ? "🟢 Disponible" : "🔴 Prestado";
      inventario += `${index + 1}. ${libro.titulo} - ${libro.autor} | [${estado}]\n`;
    });
    imprimirEnConsola(inventario);
  });
}

// 2. Agregar Libro
function agregarLibro(titulo, autor, genero, disponible, callbackFinal) {
  const nuevoLibro = { titulo, autor, genero, disponible };
  let copiaBiblioteca = { ...biblioteca };
  copiaBiblioteca.libros.push(nuevoLibro);

  escribirDatos(
    copiaBiblioteca,
    `Libro "${titulo}" agregado con éxito.`,
    (msg) => {
      imprimirEnConsola(msg);
      if (callbackFinal) callbackFinal();
    },
  );
}

// 3. Actualizar Disponibilidad
function actualizarDisponibilidad(tituloBuscado, nuevoEstado) {
  leerDatos((datos) => {
    const index = datos.libros.findIndex(
      (l) => l.titulo.toLowerCase() === tituloBuscado.toLowerCase(),
    );

    if (index !== -1) {
      let copiaBiblioteca = { ...datos };
      copiaBiblioteca.libros[index].disponible = nuevoEstado;

      const estadoTexto = nuevoEstado ? "Disponible" : "Prestado";
      escribirDatos(
        copiaBiblioteca,
        `Estado de "${tituloBuscado}" actualizado a: ${estadoTexto}`,
        (msg) => {
          imprimirEnConsola(msg);
        },
      );
    } else {
      imprimirEnConsola(`Error: El libro "${tituloBuscado}" no existe.`);
    }
  });
}

//FUNCIONES AUXILIARES PARA LA INTERFAZ ---
function interfazAgregar() {
  const t = document.getElementById("titulo").value;
  const a = document.getElementById("autor").value;
  const g = document.getElementById("genero").value;

  if (t && a && g) {
    agregarLibro(t, a, g, true, () => {
      document.getElementById("titulo").value = "";
      document.getElementById("autor").value = "";
      document.getElementById("genero").value = "";
    });
  } else {
    alert("Por favor completa todos los campos.");
  }
}

// Ejemplo de uso inicial al cargar
console.log("Aplicación de biblioteca cargada.");
