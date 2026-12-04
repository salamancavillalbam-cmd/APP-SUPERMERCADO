import React, { useState } from 'react';
import { Copy, Check, Printer } from 'lucide-react';
import { ResumenFactura } from '../structures/ListaEnlazada';
import { formatearMoneda, formatearNumero } from '../models/Producto';

interface InvoiceReceiptProps {
  resumen: ResumenFactura;
}

export const InvoiceReceipt: React.FC<InvoiceReceiptProps> = ({ resumen }) => {
  const [modo, setModo] = useState<'visual' | 'ticket'>('visual');
  const [copiado, setCopiado] = useState(false);

  const copiarFactura = async () => {
    try {
      await navigator.clipboard.writeText(resumen.textoFactura);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1800);
    } catch {
      // Ignorar si el portapapeles no está disponible
    }
  };

  return (
    <aside className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Factura de venta</h2>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            {resumen.totalProductosDistintos} de 10 productos · IVA 19%
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg no-print">
          <button
            type="button"
            onClick={() => setModo('visual')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              modo === 'visual'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Detalle
          </button>
          <button
            type="button"
            onClick={() => setModo('ticket')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              modo === 'ticket'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Formato texto
          </button>
        </div>
      </div>

      {resumen.excedeLimiteDiez && (
        <p className="mt-3 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
          La lista supera los 10 productos. La factura incluye los primeros 10 ítems del arreglo.
        </p>
      )}

      {modo === 'visual' ? (
        <div className="pt-4 space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                  <th className="pb-2 pr-2">Código</th>
                  <th className="pb-2 px-2 text-right">Cant.</th>
                  <th className="pb-2 px-2 text-right">Precio</th>
                  <th className="pb-2 pl-2 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                {resumen.items.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-6 text-center font-sans text-slate-500">
                      Agregue productos para generar la factura.
                    </td>
                  </tr>
                ) : (
                  resumen.items.map((item) => (
                    <tr key={item.codigo}>
                      <td className="py-2 pr-2 text-slate-900 font-medium">
                        {item.codigo}
                      </td>
                      <td className="py-2 px-2 text-right text-slate-700">
                        {item.cantidad}
                      </td>
                      <td className="py-2 px-2 text-right text-slate-700">
                        {formatearNumero(item.precio)}
                      </td>
                      <td className="py-2 pl-2 text-right text-slate-900 font-semibold">
                        {formatearNumero(item.total)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="pt-3 border-t border-slate-200 space-y-2 text-sm">
            <div className="flex items-center justify-between text-slate-600">
              <span>Productos vendidos</span>
              <span className="font-mono tabular-nums font-medium text-slate-900">
                {formatearNumero(resumen.productosVendidos)} uds
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span>Total (Subtotal)</span>
              <span className="font-mono tabular-nums font-medium text-slate-900">
                {formatearMoneda(resumen.subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span>IVA (19%)</span>
              <span className="font-mono tabular-nums font-medium text-slate-900">
                {formatearMoneda(resumen.iva19)}
              </span>
            </div>
            <div className="pt-2.5 border-t border-slate-200 flex items-center justify-between">
              <span className="font-semibold text-slate-900">Precio final</span>
              <span className="text-lg font-mono tabular-nums font-bold text-emerald-700">
                {formatearMoneda(resumen.precioFinal)}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="pt-4">
          <pre className="p-3.5 bg-slate-900 text-slate-100 rounded-lg text-[11px] leading-relaxed font-mono overflow-x-auto whitespace-pre">
            {resumen.textoFactura}
          </pre>
        </div>
      )}

      <div className="mt-5 pt-4 border-t border-slate-200 flex items-center gap-2 no-print">
        <button
          type="button"
          onClick={copiarFactura}
          className="flex-1 h-9 px-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copiado ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-700" />
              <span>Copiado</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copiar factura</span>
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="h-9 px-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Imprimir</span>
        </button>
      </div>
    </aside>
  );
};
