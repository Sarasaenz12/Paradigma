// --- Clase Tarea ---
public class Tarea {
    private String descripcion;
    private boolean completada;

    // Constructor
    public Tarea(String descripcion) {
        this.descripcion = descripcion;
        this.completada = false; // Por defecto está pendiente
    }

    // Marcar como completada
    public void completar() {
        this.completada = true;
    }

    // Obtener descripción
    public String getDescripcion() {
        return descripcion;
    }

    // Saber si está completada
    public boolean isCompletada() {
        return completada;
    }

    @Override
    public String toString() {
        return (completada ? "[✔] " : "[ ] ") + descripcion;
    }
}
