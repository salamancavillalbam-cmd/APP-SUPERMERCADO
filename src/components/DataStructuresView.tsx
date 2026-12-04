import React from 'react';
import { ArrowRight } from 'lucide-react';
import { InfoNodo, MAX_PRODUCTOS_FACTURA } from '../structures/ListaEnlazada';
import { Producto, formatearMoneda } from '../models/Producto';

interface DataStructuresViewProps {
  nodos: InfoNodo[];
  slotsArreglo: Array<Producto | null>;
  onSeleccionarCodigo: (codigo: string) => void;
}

export const DataStructuresView: React.FC<DataStructuresViewProps> = ({
  nodos,
  slotsArreglo,
  onSeleccionarCodigo,
}) => {
  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="pb-4 border-b border-slate-200 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              01. Lista Enlazada Simple (ListaEnlazadaProductos)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Cada producto escaneado se inserta como un nodo dinámico enlazado mediante su puntero{' '}
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">siguiente</code>.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500 tabular-nums">
            tamano = {nodos.length}
          </span>
        </div>

        {nodos.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-500">
            cabeza -&gt; null (la lista enlazada está vacía)
          </div>
        ) : (
          <div className="pt-5 overflow-x-auto pb-2">
            <div className="inline-flex items-center gap-2 min-w-full">
              <div className="px-3 py-2 bg-slate-900 text-white text-xs font-mono rounded-lg shrink-0">
                cabeza
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />

              {nodos.map((nodo) => (
                <React.Fragment key={nodo.producto.codigo}>
                  <button
                    type="button"
                    onClick={() => onSeleccionarCodigo(nodo.producto.codigo)}
                    className="text-left min-w-[190px] bg-slate-50 hover:bg-emerald-50/70 border border-slate-200 hover:border-emerald-300 rounded-lg p-3 transition-colors shrink-0 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500">
                      <span>Nodo[{nodo.indice}]</span>
                      <span className="text-emerald-700 font-semibold">{nodo.producto.codigo}</span>
                    </div>
                    <div className="text-sm font-medium text-slate-900 mt-1 truncate max-w-[170px]">
                      {nodo.producto.nombre}
                    </div>
                    <div className="mt-2 pt-2 border-t border-slate-200 flex items-center justify-between text-xs font-mono tabular-nums text-slate-600">
                      <span>{nodo.producto.cantidad} x {nodo.producto.precio}</span>
                      <span className="font-semibold text-slate-900">
                        {formatearMoneda(nodo.producto.total)}
                      </span>
                    </div>
                  </button>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </React.Fragment>
              ))}

              <div className="px-3 py-2 bg-slate-100 text-slate-600 border border-slate-200 text-xs font-mono rounded-lg shrink-0">
                null
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="pb-4 border-b border-slate-200 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              02. Arreglo Fijo de Facturación (Producto[{MAX_PRODUCTOS_FACTURA}])
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Arreglo indexado de tamaño {MAX_PRODUCTOS_FACTURA} que consolida los productos de la
              factura para calcular productos vendidos, subtotal, IVA (19%) y precio final.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500 tabular-nums">
            ocupados = {slotsArreglo.filter(Boolean).length} / {MAX_PRODUCTOS_FACTURA}
          </span>
        </div>

        <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {slotsArreglo.map((item, idx) => (
            <div
              key={idx}
              className={`rounded-lg border p-3 ${
                item
                  ? 'bg-white border-slate-200'
                  : 'bg-slate-50 border-dashed border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                <span>arreglo[{idx}]</span>
                {item && <span className="text-emerald-700 font-medium">{item.codigo}</span>}
              </div>

              {item ? (
                <div className="mt-1.5">
                  <p className="text-sm font-medium text-slate-900 truncate">{item.nombre}</p>
                  <p className="text-xs font-mono tabular-nums text-slate-600 mt-1">
                    {item.cantidad} uds · {formatearMoneda(item.total)}
                  </p>
                </div>
              ) : (
                <p className="mt-2 text-xs font-mono text-slate-400">null (disponible)</p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
