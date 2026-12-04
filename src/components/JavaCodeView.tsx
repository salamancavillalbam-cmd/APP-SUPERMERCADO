import React, { useState } from 'react';
import { Copy, Check, Download } from 'lucide-react';
import { ARCHIVOS_JAVA } from '../data/javaSourceFiles';

export const JavaCodeView: React.FC = () => {
  const [indiceActivo, setIndiceActivo] = useState(0);
  const [copiado, setCopiado] = useState(false);

  const archivoActual = ARCHIVOS_JAVA[indiceActivo];

  const copiarCodigo = async () => {
    try {
      await navigator.clipboard.writeText(archivoActual.codigo);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1800);
    } catch {
      // Ignorar si el portapapeles no está disponible
    }
  };

  const descargarArchivo = (nombre: string, contenido: string) => {
    const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement('a');
    enlace.href = url;
    enlace.download = nombre;
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Implementación completa en Java (Clases, Estructuras e Interfaz Swing)
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Paquete <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">supermercado</code> ·
            Incluye Producto, Nodo, ListaEnlazadaProductos, FacturaArreglo e interfaz gráfica JFrame.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={copiarCodigo}
            className="h-9 px-3.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiado ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-700" />
                <span>Código copiado</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copiar {archivoActual.nombre}</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => descargarArchivo(archivoActual.nombre, archivoActual.codigo)}
            className="h-9 px-3.5 inline-flex items-center gap-1.5 text-xs font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Descargar .java</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50/60 p-3 space-y-1">
          {ARCHIVOS_JAVA.map((archivo, idx) => {
            const activo = idx === indiceActivo;
            return (
              <button
                key={archivo.nombre}
                type="button"
                onClick={() => {
                  setIndiceActivo(idx);
                  setCopiado(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors cursor-pointer ${
                  activo
                    ? 'bg-white border border-slate-200 text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <div className="font-mono text-xs font-semibold">{archivo.nombre}</div>
                <div className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                  {archivo.descripcion}
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-9 p-5 bg-slate-950 text-slate-100 overflow-x-auto">
          <div className="pb-3 mb-3 border-b border-slate-800 flex items-center justify-between gap-2 text-xs text-slate-400">
            <span className="font-mono">src/supermercado/{archivoActual.nombre}</span>
            <span>Java SE · Swing</span>
          </div>
          <pre className="text-xs font-mono leading-relaxed whitespace-pre">
            <code>{archivoActual.codigo}</code>
          </pre>
        </div>
      </div>
    </section>
  );
};
