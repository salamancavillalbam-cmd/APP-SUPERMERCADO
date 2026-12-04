import React from 'react';
import { Search, Pencil, Trash2, TrendingUp, Eye } from 'lucide-react';
import { Producto, formatearMoneda, formatearNumero } from '../models/Producto';

interface ProductTableProps {
  productos: Producto[];
  busqueda: string;
  onBusquedaChange: (valor: string) => void;
  codigoSeleccionado: string | null;
  onSeleccionar: (producto: Producto) => void;
  onEditar: (producto: Producto) => void;
  onIncrementarUno: (codigo: string) => void;
  onEliminar: (codigo: string) => void;
  onCargarDiezEjemplo: () => void;
}

export const ProductTable: React.FC<ProductTableProps> = ({
  productos,
  busqueda,
  onBusquedaChange,
  codigoSeleccionado,
  onSeleccionar,
  onEditar,
  onIncrementarUno,
  onEliminar,
  onCargarDiezEjemplo,
}) => {
  const termino = busqueda.trim().toLowerCase();
  const filtrados = termino
    ? productos.filter(
        (p) =>
          p.codigo.toLowerCase().includes(termino) ||
          p.nombre.toLowerCase().includes(termino)
      )
    : productos;

  return (
    <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Lista de productos escaneados
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            {productos.length} en lista enlazada · Capacidad máxima de factura: 10 productos
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={busqueda}
            onChange={(e) => onBusquedaChange(e.target.value)}
            placeholder="Buscar por código o nombre..."
            aria-label="Buscar producto por código o nombre"
            className="w-full h-9 pl-9 pr-3 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
          />
        </div>
      </div>

      {productos.length === 0 ? (
        <div className="p-10 text-center">
          <p className="text-sm font-medium text-slate-700">
            No hay productos registrados en la lista enlazada.
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Escanee un producto desde el formulario superior o cargue la lista de 10 productos de muestra.
          </p>
          <button
            type="button"
            onClick={onCargarDiezEjemplo}
            className="mt-4 px-4 py-2 text-xs font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cargar 10 productos de ejemplo
          </button>
        </div>
      ) : filtrados.length === 0 ? (
        <div className="p-10 text-center">
          <p className="text-sm font-medium text-slate-700">
            Sin coincidencias para "{busqueda}".
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Verifique el código o limpie el campo de búsqueda para ver todos los nodos.
          </p>
          <button
            type="button"
            onClick={() => onBusquedaChange('')}
            className="mt-3 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
          >
            Limpiar búsqueda
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-2.5 px-4">Código</th>
                <th className="py-2.5 px-4">Producto</th>
                <th className="py-2.5 px-4 text-right">Cantidad</th>
                <th className="py-2.5 px-4 text-right">Precio</th>
                <th className="py-2.5 px-4 text-right">Total</th>
                <th className="py-2.5 px-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {filtrados.map((producto, idx) => {
                const seleccionado = codigoSeleccionado === producto.codigo;
                const fueraDeFactura = idx >= 10;
                return (
                  <tr
                    key={producto.codigo}
                    onClick={() => onSeleccionar(producto)}
                    className={`transition-colors cursor-pointer ${
                      seleccionado
                        ? 'bg-emerald-50/70'
                        : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="py-2.5 px-4 font-mono text-xs font-medium text-slate-900 whitespace-nowrap">
                      {producto.codigo}
                      {fueraDeFactura && (
                        <span className="ml-2 text-amber-700 font-sans font-normal">
                          (fuera de límite 10)
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-4 text-slate-800 font-medium">
                      {producto.nombre}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-700">
                      {formatearNumero(producto.cantidad)}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-700">
                      {formatearMoneda(producto.precio)}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums font-semibold text-slate-900">
                      {formatearMoneda(producto.total)}
                    </td>
                    <td
                      className="py-2 px-4 text-right whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="inline-flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => onSeleccionar(producto)}
                          title="Mostrar datos del producto"
                          className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onIncrementarUno(producto.codigo)}
                          title="Incrementar precio en 5%"
                          className="px-2 py-1 text-xs font-mono font-medium text-amber-700 hover:bg-amber-50 rounded-md transition-colors inline-flex items-center gap-1 cursor-pointer"
                        >
                          <TrendingUp className="w-3.5 h-3.5" />
                          <span>+5%</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditar(producto)}
                          title="Modificar datos del producto"
                          className="p-1.5 text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 rounded-md transition-colors cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onEliminar(producto.codigo)}
                          title="Eliminar producto"
                          className="p-1.5 text-slate-500 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
