import React, { useState } from 'react';
import { Copy, Check, Download, FolderArchive } from 'lucide-react';
import { ARCHIVOS_JAVA, README_GITHUB } from '../data/javaSourceFiles';
import { crearArchivoZip } from '../utils/zipBuilder';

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

  const descargarPaqueteGitHub = () => {
    const entradas = ARCHIVOS_JAVA.map((archivo) => {
      if (archivo.paquete === '.github/workflows') {
        return {
          ruta: `.github/workflows/${archivo.nombre}`,
          contenido: archivo.codigo,
        };
      }
      if (archivo.paquete === 'raiz') {
        return {
          ruta: archivo.nombre,
          contenido: archivo.codigo,
        };
      }
      return {
        ruta: `java-src/${archivo.paquete}/${archivo.nombre}`,
        contenido: archivo.codigo,
      };
    });

    entradas.push({
      ruta: 'README.md',
      contenido: README_GITHUB,
    });

    const zipBlob = crearArchivoZip(entradas);
    const url = URL.createObjectURL(zipBlob);
    const enlace = document.createElement('a');
    enlace.href = url;
    enlace.download = 'SuperCaja-Java-GitHub.zip';
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
    URL.revokeObjectURL(url);
  };

  const rutaMostrada =
    archivoActual.paquete === '.github/workflows'
      ? `.github/workflows/${archivoActual.nombre}`
      : archivoActual.paquete === 'raiz'
        ? archivoActual.nombre
        : `java-src/${archivoActual.paquete}/${archivoActual.nombre}`;

  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-base font-semibold text-slate-900">
              Generar ejecutable (.exe y .jar) automáticamente en GitHub
            </h2>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              El repositorio ya incluye el flujo{' '}
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                .github/workflows/build-ejecutable.yml
              </code>
              . Al subirlo a GitHub, Actions compila el código Java y publica{' '}
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                SuperCaja.exe
              </code>{' '}
              y{' '}
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                SuperCaja.jar
              </code>{' '}
              en la sección <strong>Releases</strong> y <strong>Actions</strong>.
            </p>
          </div>

          <button
            type="button"
            onClick={descargarPaqueteGitHub}
            className="h-10 px-4 inline-flex items-center gap-2 text-xs font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FolderArchive className="w-4 h-4" />
            <span>Descargar proyecto GitHub (.zip)</span>
          </button>
        </div>

        <ol className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-600">
          <li>
            <span className="font-semibold text-slate-900 block mb-0.5">
              1. Sube el proyecto a GitHub
            </span>
            Exporta este proyecto o sube el contenido del archivo{' '}
            <code className="font-mono text-slate-800">SuperCaja-Java-GitHub.zip</code> a tu
            repositorio incluyendo la carpeta <code className="font-mono text-slate-800">.github</code>.
          </li>
          <li>
            <span className="font-semibold text-slate-900 block mb-0.5">
              2. Compilación automática en Actions
            </span>
            En cada push a <code className="font-mono text-slate-800">main</code>, GitHub compila
            los archivos Java y empaqueta la aplicación Swing sin intervención manual.
          </li>
          <li>
            <span className="font-semibold text-slate-900 block mb-0.5">
              3. Descarga tu ejecutable en Releases
            </span>
            Abre la sección <strong>Releases</strong> de tu repositorio y descarga{' '}
            <code className="font-mono text-slate-800">SuperCaja-Windows-EXE.zip</code> o{' '}
            <code className="font-mono text-slate-800">SuperCaja.jar</code>.
          </li>
        </ol>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Implementación completa en Java (Clases, Estructuras e Interfaz Swing)
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Paquete{' '}
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                supermercado
              </code>{' '}
              · Incluye Producto, Nodo, ListaEnlazadaProductos, FacturaArreglo e interfaz gráfica
              JFrame.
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
              className="h-9 px-3.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Descargar archivo</span>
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
              <span className="font-mono">{rutaMostrada}</span>
              <span>
                {archivoActual.paquete === 'supermercado' ? 'Java SE · Swing' : 'GitHub / Windows'}
              </span>
            </div>
            <pre className="text-xs font-mono leading-relaxed whitespace-pre">
              <code>{archivoActual.codigo}</code>
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
};
