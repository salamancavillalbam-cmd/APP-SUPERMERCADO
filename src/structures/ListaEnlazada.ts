import { Producto } from '../models/Producto';

export const MAX_PRODUCTOS_FACTURA = 10;
export const TASA_IVA = 0.19;

export class NodoProducto {
  public dato: Producto;
  public siguiente: NodoProducto | null;

  constructor(dato: Producto) {
    this.dato = dato;
    this.siguiente = null;
  }
}

export interface InfoNodo {
  indice: number;
  producto: Producto;
  siguienteCodigo: string | null;
}

export interface ResultadoBusqueda {
  producto: Producto;
  posicion: number;
  siguienteCodigo: string | null;
}

export class ListaEnlazadaProductos {
  private cabeza: NodoProducto | null = null;
  private tamano = 0;

  public obtenerTamano(): number {
    return this.tamano;
  }

  public estaVacia(): boolean {
    return this.cabeza === null;
  }

  public agregar(producto: Producto): { ok: boolean; mensaje: string } {
    const codigoNormalizado = producto.codigo.toLowerCase();
    if (!codigoNormalizado) {
      return { ok: false, mensaje: 'El código del producto es obligatorio.' };
    }

    if (this.buscar(producto.codigo) !== null) {
      return {
        ok: false,
        mensaje: `Ya existe un producto con el código "${producto.codigo}".`,
      };
    }

    const nuevoNodo = new NodoProducto(producto.clonar());
    if (this.cabeza === null) {
      this.cabeza = nuevoNodo;
    } else {
      let actual = this.cabeza;
      while (actual.siguiente !== null) {
        actual = actual.siguiente;
      }
      actual.siguiente = nuevoNodo;
    }
    this.tamano += 1;
    return { ok: true, mensaje: `Producto "${producto.nombre}" agregado a la lista enlazada.` };
  }

  public buscar(codigo: string): ResultadoBusqueda | null {
    const objetivo = codigo.trim().toLowerCase();
    let actual = this.cabeza;
    let posicion = 0;

    while (actual !== null) {
      if (actual.dato.codigo.toLowerCase() === objetivo) {
        return {
          producto: actual.dato.clonar(),
          posicion,
          siguienteCodigo: actual.siguiente ? actual.siguiente.dato.codigo : null,
        };
      }
      actual = actual.siguiente;
      posicion += 1;
    }
    return null;
  }

  public modificar(codigo: string, nombre: string, cantidad: number, precio: number): boolean {
    const objetivo = codigo.trim().toLowerCase();
    let actual = this.cabeza;
    while (actual !== null) {
      if (actual.dato.codigo.toLowerCase() === objetivo) {
        actual.dato.actualizarDatos(nombre, cantidad, precio);
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  public incrementarPrecioProducto5Porciento(codigo: string): boolean {
    const objetivo = codigo.trim().toLowerCase();
    let actual = this.cabeza;
    while (actual !== null) {
      if (actual.dato.codigo.toLowerCase() === objetivo) {
        actual.dato.incrementarPrecio5Porciento();
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  public incrementarTodos5Porciento(): number {
    let actual = this.cabeza;
    let actualizados = 0;
    while (actual !== null) {
      actual.dato.incrementarPrecio5Porciento();
      actualizados += 1;
      actual = actual.siguiente;
    }
    return actualizados;
  }

  public eliminar(codigo: string): boolean {
    if (this.cabeza === null) return false;
    const objetivo = codigo.trim().toLowerCase();

    if (this.cabeza.dato.codigo.toLowerCase() === objetivo) {
      this.cabeza = this.cabeza.siguiente;
      this.tamano -= 1;
      return true;
    }

    let anterior = this.cabeza;
    let actual = this.cabeza.siguiente;
    while (actual !== null) {
      if (actual.dato.codigo.toLowerCase() === objetivo) {
        anterior.siguiente = actual.siguiente;
        this.tamano -= 1;
        return true;
      }
      anterior = actual;
      actual = actual.siguiente;
    }
    return false;
  }

  public limpiar(): void {
    this.cabeza = null;
    this.tamano = 0;
  }

  public obtenerNodos(): InfoNodo[] {
    const nodos: InfoNodo[] = [];
    let actual = this.cabeza;
    let indice = 0;

    while (actual !== null) {
      nodos.push({
        indice,
        producto: actual.dato.clonar(),
        siguienteCodigo: actual.siguiente ? actual.siguiente.dato.codigo : null,
      });
      actual = actual.siguiente;
      indice += 1;
    }
    return nodos;
  }

  public aArreglo(): Producto[] {
    return this.obtenerNodos().map((n) => n.producto);
  }

  public clonarLista(): ListaEnlazadaProductos {
    const copia = new ListaEnlazadaProductos();
    let actual = this.cabeza;
    while (actual !== null) {
      copia.agregar(actual.dato.clonar());
      actual = actual.siguiente;
    }
    return copia;
  }
}

export interface ResumenFactura {
  items: Producto[];
  slotsArreglo: Array<Producto | null>;
  totalProductosDistintos: number;
  productosVendidos: number;
  subtotal: number;
  iva19: number;
  precioFinal: number;
  excedeLimiteDiez: boolean;
  textoFactura: string;
}

export class ArregloFactura {
  private readonly slots: Array<Producto | null>;

  constructor(productos: Producto[]) {
    this.slots = new Array<Producto | null>(MAX_PRODUCTOS_FACTURA).fill(null);
    const limite = Math.min(productos.length, MAX_PRODUCTOS_FACTURA);
    for (let i = 0; i < limite; i += 1) {
      this.slots[i] = productos[i].clonar();
    }
  }

  public obtenerSlots(): Array<Producto | null> {
    return [...this.slots];
  }

  public generarResumen(totalEnLista: number): ResumenFactura {
    const items = this.slots.filter((item): item is Producto => item !== null);
    let productosVendidos = 0;
    let subtotal = 0;

    for (let i = 0; i < items.length; i += 1) {
      productosVendidos += items[i].cantidad;
      subtotal += items[i].total;
    }

    subtotal = Number(subtotal.toFixed(2));
    const iva19 = Number((subtotal * TASA_IVA).toFixed(2));
    const precioFinal = Number((subtotal + iva19).toFixed(2));

    const textoFactura = this.formatearFacturaTexto(
      items,
      productosVendidos,
      subtotal,
      iva19,
      precioFinal
    );

    return {
      items,
      slotsArreglo: this.obtenerSlots(),
      totalProductosDistintos: items.length,
      productosVendidos,
      subtotal,
      iva19,
      precioFinal,
      excedeLimiteDiez: totalEnLista > MAX_PRODUCTOS_FACTURA,
      textoFactura,
    };
  }

  private formatearFacturaTexto(
    items: Producto[],
    productosVendidos: number,
    subtotal: number,
    iva19: number,
    precioFinal: number
  ): string {
    const cabecera = 'Código*********Cantidad*************Precio******* Total';
    if (items.length === 0) {
      return `${cabecera}\n(Sin productos registrados en factura)\n\nProductos vendidos: 0\nSubtotal: 0\nIVA (19%): 0\nPrecio final: 0`;
    }

    const filas = items.map((p) => {
      const colCodigo = p.codigo.padEnd(20, ' ');
      const colCant = String(p.cantidad).padEnd(18, ' ');
      const colPrecio = String(p.precio).padEnd(16, ' ');
      const colTotal = String(p.total);
      return `${colCodigo}${colCant}${colPrecio}${colTotal}`;
    });

    return [
      cabecera,
      ...filas,
      '---------------------------------------------------------------',
      `Productos vendidos (unidades): ${productosVendidos}`,
      `Total (Subtotal):              ${subtotal}`,
      `IVA (19%):                     ${iva19}`,
      `Precio final:                  ${precioFinal}`,
    ].join('\n');
  }
}

export interface ProductoCatalogoEscaner {
  codigo: string;
  nombre: string;
  cantidadSugerida: number;
  precio: number;
}

export const PRODUCTOS_INICIALES: ProductoCatalogoEscaner[] = [
  { codigo: 'Producto1', nombre: 'Café Molido Premium 500g', cantidadSugerida: 5, precio: 3500 },
  { codigo: 'Producto2', nombre: 'Aceite Vegetal 1L', cantidadSugerida: 7, precio: 10200 },
  { codigo: 'Producto3', nombre: 'Detergente Líquido 3L', cantidadSugerida: 12, precio: 20000 },
  { codigo: 'Producto4', nombre: 'Arroz Blanco Extra 2kg', cantidadSugerida: 4, precio: 8400 },
  { codigo: 'Producto5', nombre: 'Leche Entera Caja x6', cantidadSugerida: 2, precio: 19500 },
];

export const CATALOGO_COMPLETO_ESCANER: ProductoCatalogoEscaner[] = [
  ...PRODUCTOS_INICIALES,
  { codigo: 'Producto6', nombre: 'Azúcar Morena 1kg', cantidadSugerida: 6, precio: 4800 },
  { codigo: 'Producto7', nombre: 'Pasta Espagueti 500g', cantidadSugerida: 8, precio: 3200 },
  { codigo: 'Producto8', nombre: 'Atún en Aceite 160g', cantidadSugerida: 10, precio: 6500 },
  { codigo: 'Producto9', nombre: 'Jabón de Baño x3', cantidadSugerida: 3, precio: 11400 },
  { codigo: 'Producto10', nombre: 'Queso Campesino 500g', cantidadSugerida: 2, precio: 14900 },
];
