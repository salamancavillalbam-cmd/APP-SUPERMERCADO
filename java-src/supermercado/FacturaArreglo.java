package supermercado;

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
        sb.append("Código*********Cantidad*************Precio******* Total\n");
        for (int i = 0; i < cantidadItems; i++) {
            Producto p = productosFactura[i];
            sb.append(String.format("%-20s %-18d %-16.0f %.0f%n",
                    p.getCodigo(), p.getCantidad(), p.getPrecio(), p.getTotal()));
        }
        sb.append("---------------------------------------------------------------\n");
        sb.append(String.format("Productos vendidos: %d%n", calcularProductosVendidos()));
        sb.append(String.format("Subtotal:           %.2f%n", calcularSubtotal()));
        sb.append(String.format("IVA (19%%):          %.2f%n", calcularIVA()));
        sb.append(String.format("Precio final:       %.2f%n", calcularPrecioFinal()));
        return sb.toString();
    }
}
