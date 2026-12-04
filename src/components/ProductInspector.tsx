import React from 'react';
import { Pencil, TrendingUp, Trash2, X } from 'lucide-react';
import { ResultadoBusqueda } from '../structures/ListaEnlazada';
import { formatearMoneda, formatearNumero } from '../models/Producto';

interface ProductInspectorProps {
  detalle: ResultadoBusqueda | null;
  onCerrar: () => void;
  onEditar: () => void;
  onIncrementar5: () => void;
  onEliminar: () => void;
}

export const ProductInspector: React.FC<ProductInspectorProps> = ({
  detalle,
  onCerrar,
  onEditar,
  onIncrementar5,
  onEliminar,
}) => {
  if (!detalle) {
    return (
      <section className="bg-white border border-slate-200 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-slate-900">Datos del producto</h3>
        <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
          Seleccione cualquier fila de la tabla o use el buscador por código para inspeccionar los
          atributos del objeto Producto, su nodo en la lista enlazada y su posición en el arreglo.
        </p>
      </section>
    );
  }

  const { producto, posicion, siguienteCodigo } = detalle;

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-slate-200">
        <div>
          <p className="text-xs font-mono text-emerald-700 font-medium">
            {producto.codigo} · Nodo #{posicion}
          </p>
          <h3 className="text-base font-semibold text-slate-900 mt-0.5">{producto.nombre}</h3>
        </div>
        <button
          type="button"
          onClick={onCerrar}
          aria-label="Cerrar detalle del producto"
          className="p-1 text-slate-400 hover:text-slate-700 rounded-md transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <dl className="py-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm border-b border-slate-200">
        <div>
          <dt className="text-xs text-slate-500">Cantidad</dt>
          <dd className="font-mono tabular-nums font-semibold text-slate-900 mt-0.5">
            {formatearNumero(producto.cantidad)} uds
          </dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">Precio unitario</dt>
          <dd className="font-mono tabular-nums font-semibold text-slate-900 mt-0.5">
            {formatearMoneda(producto.precio)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">Total ítem</dt>
          <dd className="font-mono tabular-nums font-semibold text-emerald-700 mt-0.5">
            {formatearMoneda(producto.total)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">Puntero siguiente</dt>
          <dd className="font-mono text-xs font-medium text-slate-800 mt-1">
            {siguienteCodigo ? `-> ${siguienteCodigo}` : '-> null'}
          </dd>
        </div>
      </dl>

      <div className="pt-3.5 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-slate-500 font-mono">
          {posicion < 10
            ? `ArregloFactura[${posicion}]`
            : 'Fuera de ArregloFactura[0..9]'}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onIncrementar5}
            className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-medium text-amber-800 bg-amber-50 hover:bg-amber-100 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Aumentar +5%</span>
          </button>
          <button
            type="button"
            onClick={onEditar}
            className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>Modificar</span>
          </button>
          <button
            type="button"
            onClick={onEliminar}
            className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Eliminar</span>
          </button>
        </div>
      </div>
    </section>
  );
};
