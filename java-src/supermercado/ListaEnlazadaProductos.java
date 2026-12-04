package supermercado;

public class ListaEnlazadaProductos {
    private Nodo cabeza;
    private int tamano;

    public ListaEnlazadaProductos() {
        this.cabeza = null;
        this.tamano = 0;
    }

    public int getTamano() {
        return tamano;
    }

    public boolean agregar(Producto producto) {
        if (buscar(producto.getCodigo()) != null) {
            return false;
        }
        Nodo nuevo = new Nodo(producto);
        if (cabeza == null) {
            cabeza = nuevo;
        } else {
            Nodo actual = cabeza;
            while (actual.getSiguiente() != null) {
                actual = actual.getSiguiente();
            }
            actual.setSiguiente(nuevo);
        }
        tamano++;
        return true;
    }

    public Producto buscar(String codigo) {
        Nodo actual = cabeza;
        while (actual != null) {
            if (actual.getDato().getCodigo().equalsIgnoreCase(codigo.trim())) {
                return actual.getDato();
            }
            actual = actual.getSiguiente();
        }
        return null;
    }

    public boolean modificar(String codigo, String nuevoNombre, int nuevaCantidad, double nuevoPrecio) {
        Producto encontrado = buscar(codigo);
        if (encontrado == null) {
            return false;
        }
        encontrado.actualizarDatos(nuevoNombre, nuevaCantidad, nuevoPrecio);
        return true;
    }

    public int incrementarTodos5Porciento() {
        Nodo actual = cabeza;
        int contador = 0;
        while (actual != null) {
            actual.getDato().incrementarPrecio5Porciento();
            contador++;
            actual = actual.getSiguiente();
        }
        return contador;
    }

    public boolean eliminar(String codigo) {
        if (cabeza == null) return false;

        if (cabeza.getDato().getCodigo().equalsIgnoreCase(codigo.trim())) {
            cabeza = cabeza.getSiguiente();
            tamano--;
            return true;
        }

        Nodo anterior = cabeza;
        Nodo actual = cabeza.getSiguiente();
        while (actual != null) {
            if (actual.getDato().getCodigo().equalsIgnoreCase(codigo.trim())) {
                anterior.setSiguiente(actual.getSiguiente());
                tamano--;
                return true;
            }
            anterior = actual;
            actual = actual.getSiguiente();
        }
        return false;
    }

    public Producto[] exportarAArreglo() {
        Producto[] arreglo = new Producto[tamano];
        Nodo actual = cabeza;
        int i = 0;
        while (actual != null) {
            arreglo[i++] = actual.getDato();
            actual = actual.getSiguiente();
        }
        return arreglo;
    }
}
