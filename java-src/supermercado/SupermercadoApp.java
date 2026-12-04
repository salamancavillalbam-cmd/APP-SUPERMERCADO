package supermercado;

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

        JSplitPane divisor = new JSplitPane(JSplitPane.VERTICAL_SPLIT);
        divisor.setTopComponent(new JScrollPane(tablaProductos));
        areaFactura.setFont(new Font(Font.MONOSPACED, Font.PLAIN, 12));
        areaFactura.setEditable(false);
        divisor.setBottomComponent(new JScrollPane(areaFactura));
        divisor.setDividerLocation(260);
        add(divisor, BorderLayout.CENTER);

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
                        "\nNombre: " + p.getNombre() +
                        "\nCantidad: " + p.getCantidad() +
                        "\nPrecio: " + p.getPrecio() +
                        "\nTotal: " + p.getTotal());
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
        try {
            UIManager.setLookAndFeel(UIManager.getSystemLookAndFeelClassName());
        } catch (Exception ignored) {
        }
        SwingUtilities.invokeLater(() -> new SupermercadoApp().setVisible(true));
    }
}
