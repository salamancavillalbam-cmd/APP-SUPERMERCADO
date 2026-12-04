export interface JavaArchivo {
  nombre: string;
  paquete: string;
  descripcion: string;
  codigo: string;
}

export const ARCHIVOS_JAVA: JavaArchivo[] = [
  {
    nombre: 'Producto.java',
    paquete: 'supermercado',
    descripcion:
      'Clase modelo con atributos privados (código, nombre, cantidad, precio, total), cálculo automático de total e incremento del 5%.',
    codigo: `package supermercado;

public class Producto {
    private String codigo;
    private String nombre;
    private int cantidad;
    private double precio;
    private double total;

    public Producto(String codigo, String nombre, int cantidad, double precio) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.cantidad = Math.max(1, cantidad);
        this.precio = Math.max(0, precio);
        this.total = calcularTotal();
    }

    public double calcularTotal() {
        this.total = Math.round((this.cantidad * this.precio) * 100.0) / 100.0;
        return this.total;
    }

    public void incrementarPrecio5Porciento() {
        this.precio = Math.round((this.precio * 1.05) * 100.0) / 100.0;
        calcularTotal();
    }

    public void actualizarDatos(String nombre, int cantidad, double precio) {
        this.nombre = nombre;
        this.cantidad = Math.max(1, cantidad);
        this.precio = Math.max(0, precio);
        calcularTotal();
    }

    public String getCodigo() { return codigo; }
    public void setCodigo(String codigo) { this.codigo = codigo; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public int getCantidad() { return cantidad; }
    public void setCantidad(int cantidad) {
        this.cantidad = Math.max(1, cantidad);
        calcularTotal();
    }

    public double getPrecio() { return precio; }
    public void setPrecio(double precio) {
        this.precio = Math.max(0, precio);
        calcularTotal();
    }

    public double getTotal() { return total; }

    @Override
    public String toString() {
        return String.format("%-20s %-18d %-16.2f %.2f", codigo, cantidad, precio, total);
    }
}`,
  },
  {
    nombre: 'Nodo.java',
    paquete: 'supermercado',
    descripcion: 'Nodo individual para la Lista Enlazada Simple que almacena un objeto Producto y referencia al siguiente nodo.',
    codigo: `package supermercado;

public class Nodo {
    private Producto dato;
    private Nodo siguiente;

    public Nodo(Producto dato) {
        this.dato = dato;
        this.siguiente = null;
    }

    public Producto getDato() {
        return dato;
    }

    public void setDato(Producto dato) {
        this.dato = dato;
    }

    public Nodo getSiguiente() {
        return siguiente;
    }

    public void setSiguiente(Nodo siguiente) {
        this.siguiente = siguiente;
    }
}`,
  },
  {
    nombre: 'ListaEnlazadaProductos.java',
    paquete: 'supermercado',
    descripcion:
      'Implementa agregar, buscar, modificar, incremento del 5% en todos los productos, eliminar y conversión a arreglo.',
    codigo: `package supermercado;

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
            return false; // Código duplicado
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
}`,
  },
  {
    nombre: 'FacturaArreglo.java',
    paquete: 'supermercado',
    descripcion:
      'Gestiona el arreglo de hasta 10 productos para facturación, calcula productos vendidos, subtotal, IVA del 19% y precio final.',
    codigo: `package supermercado;

public class FacturaArreglo {
    public static final int MAX_PRODUCTOS = 10;
    public static final double TASA_IVA = 0.19;

    private final Producto[] productosFactura;
    private int cantidadItems;

    public FacturaArreglo() {
        this.productosFactura = new Producto[MAX_PRODUCTOS];
        this.cantidadItems = 0;
    }

    public void cargarDesdeLista(ListaEnlazadaProductos lista) {
        Producto[] origen = lista.exportarAArreglo();
        this.cantidadItems = Math.min(origen.length, MAX_PRODUCTOS);
        for (int i = 0; i < MAX_PRODUCTOS; i++) {
            this.productosFactura[i] = (i < cantidadItems) ? origen[i] : null;
        }
    }

    public int calcularProductosVendidos() {
        int unidades = 0;
        for (int i = 0; i < cantidadItems; i++) {
            unidades += productosFactura[i].getCantidad();
        }
        return unidades;
    }

    public double calcularSubtotal() {
        double subtotal = 0;
        for (int i = 0; i < cantidadItems; i++) {
            subtotal += productosFactura[i].getTotal();
        }
        return Math.round(subtotal * 100.0) / 100.0;
    }

    public double calcularIVA() {
        return Math.round((calcularSubtotal() * TASA_IVA) * 100.0) / 100.0;
    }

    public double calcularPrecioFinal() {
        return Math.round((calcularSubtotal() + calcularIVA()) * 100.0) / 100.0;
    }

    public String generarFacturaTexto() {
        StringBuilder sb = new StringBuilder();
        sb.append("Código*********Cantidad*************Precio******* Total\\n");
        for (int i = 0; i < cantidadItems; i++) {
            Producto p = productosFactura[i];
            sb.append(String.format("%-20s %-18d %-16.0f %.0f%n",
                    p.getCodigo(), p.getCantidad(), p.getPrecio(), p.getTotal()));
        }
        sb.append("---------------------------------------------------------------\\n");
        sb.append(String.format("Productos vendidos: %d%n", calcularProductosVendidos()));
        sb.append(String.format("Subtotal:           %.2f%n", calcularSubtotal()));
        sb.append(String.format("IVA (19%%):          %.2f%n", calcularIVA()));
        sb.append(String.format("Precio final:       %.2f%n", calcularPrecioFinal()));
        return sb.toString();
    }
}`,
  },
  {
    nombre: 'SupermercadoApp.java',
    paquete: 'supermercado',
    descripcion:
      'Interfaz gráfica Java Swing (JFrame) con captura por escáner, tabla de productos, búsqueda, eliminación, incremento del 5% y factura.',
    codigo: `package supermercado;

import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;

public class SupermercadoApp extends JFrame {
    private final ListaEnlazadaProductos lista = new ListaEnlazadaProductos();
    private final FacturaArreglo factura = new FacturaArreglo();

    private final JTextField txtCodigo = new JTextField();
    private final JTextField txtNombre = new JTextField();
    private final JTextField txtCantidad = new JTextField();
    private final JTextField txtPrecio = new JTextField();
    private final JTextField txtBuscar = new JTextField();

    private final DefaultTableModel modeloTabla = new DefaultTableModel(
            new String[]{"Código", "Nombre", "Cantidad", "Precio", "Total"}, 0
    );
    private final JTable tablaProductos = new JTable(modeloTabla);
    private final JTextArea areaFactura = new JTextArea(14, 52);

    public SupermercadoApp() {
        setTitle("Supermercado - Captura de Escáner y Facturación");
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setSize(960, 660);
        setLocationRelativeTo(null);
        setLayout(new BorderLayout(12, 12));

        // Panel superior: Captura de Escáner y Operaciones
        JPanel panelFormulario = new JPanel(new GridLayout(3, 4, 8, 8));
        panelFormulario.setBorder(BorderFactory.createTitledBorder("Captura de Escáner en Caja"));
        panelFormulario.add(new JLabel("Código:"));
        panelFormulario.add(txtCodigo);
        panelFormulario.add(new JLabel("Nombre:"));
        panelFormulario.add(txtNombre);
        panelFormulario.add(new JLabel("Cantidad:"));
        panelFormulario.add(txtCantidad);
        panelFormulario.add(new JLabel("Precio unitario:"));
        panelFormulario.add(txtPrecio);

        JButton btnAgregar = new JButton("Agregar Producto");
        JButton btnModificar = new JButton("Modificar Datos");
        JButton btnIncrementar5 = new JButton("Incrementar +5%");
        JButton btnEliminar = new JButton("Eliminar Producto");

        panelFormulario.add(btnAgregar);
        panelFormulario.add(btnModificar);
        panelFormulario.add(btnIncrementar5);
        panelFormulario.add(btnEliminar);

        // Panel de búsqueda y mostrar datos
        JPanel panelBusqueda = new JPanel(new FlowLayout(FlowLayout.LEFT, 8, 4));
        txtBuscar.setColumns(16);
        JButton btnBuscar = new JButton("Buscar Producto");
        JButton btnMostrar = new JButton("Mostrar Datos");
        JButton btnFactura = new JButton("Generar Factura (IVA 19%)");
        panelBusqueda.add(new JLabel("Buscar por código:"));
        panelBusqueda.add(txtBuscar);
        panelBusqueda.add(btnBuscar);
        panelBusqueda.add(btnMostrar);
        panelBusqueda.add(btnFactura);

        JPanel panelNorte = new JPanel(new BorderLayout(8, 8));
        panelNorte.add(panelFormulario, BorderLayout.CENTER);
        panelNorte.add(panelBusqueda, BorderLayout.SOUTH);
        add(panelNorte, BorderLayout.NORTH);

        // Centro: Tabla + Factura
        JSplitPane divisor = new JSplitPane(JSplitPane.VERTICAL_SPLIT);
        divisor.setTopComponent(new JScrollPane(tablaProductos));
        areaFactura.setFont(new Font(Font.MONOSPACED, Font.PLAIN, 12));
        areaFactura.setEditable(false);
        divisor.setBottomComponent(new JScrollPane(areaFactura));
        divisor.setDividerLocation(260);
        add(divisor, BorderLayout.CENTER);

        // Eventos
        btnAgregar.addActionListener(e -> agregarProducto());
        btnModificar.addActionListener(e -> modificarProducto());
        btnIncrementar5.addActionListener(e -> incrementarPrecios());
        btnEliminar.addActionListener(e -> eliminarProducto());
        btnBuscar.addActionListener(e -> buscarProducto());
        btnMostrar.addActionListener(e -> mostrarProductoSeleccionado());
        btnFactura.addActionListener(e -> actualizarFactura());

        cargarEjemplosIniciales();
    }

    private void cargarEjemplosIniciales() {
        lista.agregar(new Producto("Producto1", "Café Molido 500g", 5, 3500));
        lista.agregar(new Producto("Producto2", "Aceite Vegetal 1L", 7, 10200));
        lista.agregar(new Producto("Producto3", "Detergente Líquido 3L", 12, 20000));
        refrescarVista();
    }

    private void agregarProducto() {
        try {
            String codigo = txtCodigo.getText().trim();
            String nombre = txtNombre.getText().trim();
            int cantidad = Integer.parseInt(txtCantidad.getText().trim());
            double precio = Double.parseDouble(txtPrecio.getText().trim());

            if (codigo.isEmpty() || nombre.isEmpty()) {
                JOptionPane.showMessageDialog(this, "Complete código y nombre.");
                return;
            }
            if (!lista.agregar(new Producto(codigo, nombre, cantidad, precio))) {
                JOptionPane.showMessageDialog(this, "El código ya existe en la lista.");
                return;
            }
            limpiarCampos();
            refrescarVista();
        } catch (NumberFormatException ex) {
            JOptionPane.showMessageDialog(this, "Cantidad y precio deben ser numéricos.");
        }
    }

    private void modificarProducto() {
        try {
            String codigo = txtCodigo.getText().trim();
            String nombre = txtNombre.getText().trim();
            int cantidad = Integer.parseInt(txtCantidad.getText().trim());
            double precio = Double.parseDouble(txtPrecio.getText().trim());

            if (lista.modificar(codigo, nombre, cantidad, precio)) {
                refrescarVista();
            } else {
                JOptionPane.showMessageDialog(this, "Producto no encontrado.");
            }
        } catch (NumberFormatException ex) {
            JOptionPane.showMessageDialog(this, "Cantidad y precio deben ser numéricos.");
        }
    }

    private void incrementarPrecios() {
        int n = lista.incrementarTodos5Porciento();
        refrescarVista();
        JOptionPane.showMessageDialog(this, "Se incrementó el precio en 5% a " + n + " productos.");
    }

    private void eliminarProducto() {
        String codigo = txtCodigo.getText().trim();
        if (codigo.isEmpty()) codigo = txtBuscar.getText().trim();
        if (lista.eliminar(codigo)) {
            limpiarCampos();
            refrescarVista();
        } else {
            JOptionPane.showMessageDialog(this, "No se encontró el código para eliminar.");
        }
    }

    private void buscarProducto() {
        Producto p = lista.buscar(txtBuscar.getText());
        if (p != null) {
            txtCodigo.setText(p.getCodigo());
            txtNombre.setText(p.getNombre());
            txtCantidad.setText(String.valueOf(p.getCantidad()));
            txtPrecio.setText(String.valueOf(p.getPrecio()));
            JOptionPane.showMessageDialog(this,
                    "Encontrado: " + p.getNombre() + " | Total: " + p.getTotal());
        } else {
            JOptionPane.showMessageDialog(this, "Producto no encontrado.");
        }
    }

    private void mostrarProductoSeleccionado() {
        int fila = tablaProductos.getSelectedRow();
        if (fila >= 0) {
            String codigo = String.valueOf(modeloTabla.getValueAt(fila, 0));
            Producto p = lista.buscar(codigo);
            if (p != null) {
                JOptionPane.showMessageDialog(this,
                        "Código: " + p.getCodigo() +
                        "\\nNombre: " + p.getNombre() +
                        "\\nCantidad: " + p.getCantidad() +
                        "\\nPrecio: " + p.getPrecio() +
                        "\\nTotal: " + p.getTotal());
            }
        } else {
            JOptionPane.showMessageDialog(this, "Seleccione un producto de la tabla.");
        }
    }

    private void refrescarVista() {
        modeloTabla.setRowCount(0);
        for (Producto p : lista.exportarAArreglo()) {
            modeloTabla.addRow(new Object[]{
                    p.getCodigo(), p.getNombre(), p.getCantidad(), p.getPrecio(), p.getTotal()
            });
        }
        actualizarFactura();
    }

    private void actualizarFactura() {
        factura.cargarDesdeLista(lista);
        areaFactura.setText(factura.generarFacturaTexto());
    }

    private void limpiarCampos() {
        txtCodigo.setText("");
        txtNombre.setText("");
        txtCantidad.setText("");
        txtPrecio.setText("");
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new SupermercadoApp().setVisible(true));
    }
}`,
  },
];
