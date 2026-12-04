package supermercado;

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
}
