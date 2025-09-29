import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        GestorTareas gestor = new GestorTareas();
        Scanner sc = new Scanner(System.in);
        int opcion;

        do {
            System.out.println("\n--- GESTOR DE TAREAS ---");
            System.out.println("1. Agregar tarea");
            System.out.println("2. Mostrar tareas");
            System.out.println("3. Completar tarea");
            System.out.println("4. Eliminar tarea");
            System.out.println("0. Salir");
            System.out.print("Elige una opción: ");
            opcion = sc.nextInt();
            sc.nextLine();

            switch (opcion) {
                case 1:
                    System.out.print("Descripción de la tarea: ");
                    String desc = sc.nextLine();
                    gestor.agregarTarea(desc);
                    break;
                case 2:
                    gestor.mostrarTareas();
                    break;
                case 3:
                    System.out.print("Número de la tarea a completar: ");
                    int comp = sc.nextInt();
                    gestor.completarTarea(comp);
                    break;
                case 4:
                    System.out.print("Número de la tarea a eliminar: ");
                    int elim = sc.nextInt();
                    gestor.eliminarTarea(elim);
                    break;
                case 0:
                    System.out.println("Saliendo del gestor...");
                    break;
                default:
                    System.out.println("Opción no válida.");
            }
        } while (opcion != 0);

        sc.close();
    }
}