
let tareas = [
  { id: 1, titulo: "Estudiar paradigmas de programación", completada: false },
  { id: 2, titulo: "Hacer la actividad didáctica", completada: false }
];

// Contador para IDs únicos
let contadorId = 3;

// Objeto de configuración declarativa para las operaciones
const operaciones = {
  agregar: (titulo) => {
    const nuevaTarea = { 
      id: contadorId++, 
      titulo, 
      completada: false 
    };
    tareas = [...tareas, nuevaTarea];
    return ` Tarea agregada: "${titulo}"`;
  },
  
  listar: () => {
    if (tareas.length === 0) {
      return "No hay tareas registradas.";
    }
    
    // Uso declarativo de map para transformar datos
    return tareas.map((tarea, index) => 
      `${index + 1}. [${tarea.completada ? '' : ' '}] ${tarea.titulo} (ID: ${tarea.id})`
    ).join('\n');
  },
  
  eliminar: (id) => {
    const tareaAEliminar = tareas.find(t => t.id === id);
    
    if (!tareaAEliminar) {
      return `✗ No se encontró tarea con ID: ${id}`;
    }
    
    // Uso declarativo de filter para obtener nueva lista
    tareas = tareas.filter(t => t.id !== id);
    return ` Tarea eliminada: "${tareaAEliminar.titulo}"`;
  },
  
  completar: (id) => {
    // Uso declarativo de map para transformar el estado
    const tareaEncontrada = tareas.find(t => t.id === id);
    
    if (!tareaEncontrada) {
      return `✗ No se encontró tarea con ID: ${id}`;
    }
    
    tareas = tareas.map(t => 
      t.id === id ? { ...t, completada: !t.completada } : t
    );
    
    return ` Tarea "${tareaEncontrada.titulo}" ${tareaEncontrada.completada ? 'desmarcada' : 'completada'}`;
  },
  
  filtrar: (soloCompletadas = false) => {
    const tareasFiltradas = tareas.filter(t => 
      soloCompletadas ? t.completada : !t.completada
    );
    
    if (tareasFiltradas.length === 0) {
      return `No hay tareas ${soloCompletadas ? 'completadas' : 'pendientes'}.`;
    }
    
    return tareasFiltradas.map((tarea, index) => 
      `${index + 1}. ${tarea.titulo} (ID: ${tarea.id})`
    ).join('\n');
  }
};

// Función declarativa para ejecutar comandos
const ejecutarComando = (comando, ...args) => {
  const operacion = operaciones[comando];
  return operacion ? operacion(...args) : "✗ Comando no reconocido";
};

// ========== DEMOSTRACIÓN ==========
console.log("=== GESTOR DE TAREAS - PARADIGMA DECLARATIVO ===\n");

console.log(" Listar tareas iniciales:");
console.log(ejecutarComando('listar'));
console.log("\n" + "=".repeat(50) + "\n");


console.log(" Agregar nueva tarea:");

console.log(ejecutarComando('agregar', 'Preparar presentación de paradigmas'));
console.log("\n" + "=".repeat(50) + "\n");

console.log(" Listar todas las tareas:");
console.log(ejecutarComando('listar'));
console.log("\n" + "=".repeat(50) + "\n");

console.log(" Completar una tarea (ID: 1):");
console.log(ejecutarComando('completar', 1));
console.log("\n" + "=".repeat(50) + "\n");

console.log(" Listar tareas pendientes:");
console.log(ejecutarComando('filtrar', false));
console.log("\n" + "=".repeat(50) + "\n");

console.log(" Eliminar una tarea (ID: 2):");
console.log(ejecutarComando('eliminar', 2));
console.log("\n" + "=".repeat(50) + "\n");

console.log(" Listar tareas finales:");
console.log(ejecutarComando('listar'));
console.log("\n" + "=".repeat(50) + "\n");

// Exportar para uso en otros módulos (si se necesita)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ejecutarComando, operaciones };
}