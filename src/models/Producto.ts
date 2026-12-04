export interface ProductoDTO {
  codigo: string;
  nombre: string;
  cantidad: number;
  precio: number;
  total: number;
}

export class Producto {
  private _codigo: string;
  private _nombre: string;
  private _cantidad: number;
  private _precio: number;
  private _total: number;

  constructor(codigo: string, nombre: string, cantidad: number, precio: number) {
    this._codigo = codigo.trim();
    this._nombre = nombre.trim();
    this._cantidad = Math.max(1, Math.floor(cantidad));
    this._precio = Math.max(0, Number(precio));
    this._total = this.calcularTotal();
  }

  public get codigo(): string {
    return this._codigo;
  }

  public get nombre(): string {
    return this._nombre;
  }

  public get cantidad(): number {
    return this._cantidad;
  }

  public get precio(): number {
    return this._precio;
  }

  public get total(): number {
    return this._total;
  }

  public set nombre(valor: string) {
    this._nombre = valor.trim();
  }

  public set cantidad(valor: number) {
    this._cantidad = Math.max(1, Math.floor(valor));
    this._total = this.calcularTotal();
  }

  public set precio(valor: number) {
    this._precio = Math.max(0, Number(valor));
    this._total = this.calcularTotal();
  }

  public calcularTotal(): number {
    this._total = Number((this._cantidad * this._precio).toFixed(2));
    return this._total;
  }

  public incrementarPrecio5Porciento(): void {
    this._precio = Number((this._precio * 1.05).toFixed(2));
    this._total = this.calcularTotal();
  }

  public actualizarDatos(nombre: string, cantidad: number, precio: number): void {
    this._nombre = nombre.trim();
    this._cantidad = Math.max(1, Math.floor(cantidad));
    this._precio = Math.max(0, Number(precio));
    this._total = this.calcularTotal();
  }

  public clonar(): Producto {
    return new Producto(this._codigo, this._nombre, this._cantidad, this._precio);
  }

  public aObjeto(): ProductoDTO {
    return {
      codigo: this._codigo,
      nombre: this._nombre,
      cantidad: this._cantidad,
      precio: this._precio,
      total: this._total,
    };
  }
}

export function formatearMoneda(valor: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: Number.isInteger(valor) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(valor);
}

export function formatearNumero(valor: number): string {
  return new Intl.NumberFormat('es-CO', {
    minimumFractionDigits: Number.isInteger(valor) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(valor);
}
