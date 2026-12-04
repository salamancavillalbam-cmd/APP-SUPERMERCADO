import React, { useEffect, useState } from 'react';
import { ScanBarcode, Plus, Save, X } from 'lucide-react';
import { Producto, formatearMoneda } from '../models/Producto';
import { CATALOGO_COMPLETO_ESCANER, ProductoCatalogoEscaner } from '../structures/ListaEnlazada';

interface ScannerFormProps {
  productoEnEdicion: Producto | null;
  codigosExistentes: string[];
  onAgregar: (codigo: string, nombre: string, cantidad: number, precio: number) => { ok: boolean; mensaje: string };
  onModificar: (codigo: string, nombre: string, cantidad: number, precio: number) => void;
  onCancelarEdicion: () => void;
}

export const ScannerForm: React.FC<ScannerFormProps> = ({
  productoEnEdicion,
  codigosExistentes,
  onAgregar,
  onModificar,
  onCancelarEdicion,
}) => {
  const [codigo, setCodigo] = useState('');
  const [nombre, setNombre] = useState('');
  const [cantidad, setCantidad] = useState('1');
  const [precio, setPrecio] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (productoEnEdicion) {
      setCodigo(productoEnEdicion.codigo);
      setNombre(productoEnEdicion.nombre);
      setCantidad(String(productoEnEdicion.cantidad));
      setPrecio(String(productoEnEdicion.precio));
      setErrorMsg(null);
    } else {
      setCodigo('');
      setNombre('');
      setCantidad('1');
      setPrecio('');
      setErrorMsg(null);
    }
  }, [productoEnEdicion]);

  const cantidadNum = Number(cantidad);
  const precioNum = Number(precio);
  const totalCalculado =
    Number.isFinite(cantidadNum) && Number.isFinite(precioNum) && cantidadNum > 0 && precioNum >= 0
      ? Math.floor(cantidadNum) * precioNum
      : 0;

  const manejarEnvio = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!codigo.trim() || !nombre.trim()) {
      setErrorMsg('Ingrese el código y el nombre del producto.');
      return;
    }
    if (!Number.isFinite(cantidadNum) || cantidadNum < 1) {
      setErrorMsg('La cantidad debe ser un número entero mayor o igual a 1.');
      return;
    }
    if (!Number.isFinite(precioNum) || precioNum < 0 || precio.trim() === '') {
      setErrorMsg('Ingrese un precio unitario válido.');
      return;
    }

    if (productoEnEdicion) {
      onModificar(codigo.trim(), nombre.trim(), Math.floor(cantidadNum), precioNum);
      return;
    }

    const res = onAgregar(codigo.trim(), nombre.trim(), Math.floor(cantidadNum), precioNum);
    if (!res.ok) {
      setErrorMsg(res.mensaje);
      return;
    }

    setCodigo('');
    setNombre('');
    setCantidad('1');
    setPrecio('');
  };

  const escanearDesdeCatalogo = (item: ProductoCatalogoEscaner) => {
    setErrorMsg(null);
    if (productoEnEdicion) {
      onCancelarEdicion();
    }
    const res = onAgregar(item.codigo, item.nombre, item.cantidadSugerida, item.precio);
    if (!res.ok) {
      setErrorMsg(res.mensaje);
    }
  };

  const disponiblesRapidos = CATALOGO_COMPLETO_ESCANER.filter(
    (item) => !codigosExistentes.some((c) => c.toLowerCase() === item.codigo.toLowerCase())
  );

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <ScanBarcode className="w-5 h-5 text-emerald-700 shrink-0" />
          <h2 className="text-base font-semibold text-slate-900">
            {productoEnEdicion
              ? `Modificar producto: ${productoEnEdicion.codigo}`
              : 'Captura de escáner en caja'}
          </h2>
        </div>
        <span className="text-xs text-slate-500 font-mono tabular-nums">
          Total calculado: {formatearMoneda(totalCalculado)}
        </span>
      </div>

      <form onSubmit={manejarEnvio} className="pt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
        <div className="lg:col-span-2">
          <label htmlFor="campo-codigo" className="block text-xs font-medium text-slate-700 mb-1.5">
            Código
          </label>
          <input
            id="campo-codigo"
            type="text"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            disabled={Boolean(productoEnEdicion)}
            placeholder="Ej. Producto6"
            className="w-full h-10 px-3 text-sm font-mono bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 disabled:bg-slate-100 disabled:text-slate-500"
          />
        </div>

        <div className="lg:col-span-4">
          <label htmlFor="campo-nombre" className="block text-xs font-medium text-slate-700 mb-1.5">
            Nombre del producto
          </label>
          <input
            id="campo-nombre"
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej. Azúcar Morena 1kg"
            className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
          />
        </div>

        <div className="lg:col-span-2">
          <label htmlFor="campo-cantidad" className="block text-xs font-medium text-slate-700 mb-1.5">
            Cantidad
          </label>
          <input
            id="campo-cantidad"
            type="number"
            min={1}
            step={1}
            value={cantidad}
            onChange={(e) => setCantidad(e.target.value)}
            className="w-full h-10 px-3 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
          />
        </div>

        <div className="lg:col-span-2">
          <label htmlFor="campo-precio" className="block text-xs font-medium text-slate-700 mb-1.5">
            Precio unitario
          </label>
          <input
            id="campo-precio"
            type="number"
            min={0}
            step="any"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            placeholder="3500"
            className="w-full h-10 px-3 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
          />
        </div>

        <div className="lg:col-span-2 flex items-center gap-2">
          <button
            type="submit"
            className="flex-1 h-10 px-4 inline-flex items-center justify-center gap-2 text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {productoEnEdicion ? (
              <>
                <Save className="w-4 h-4 shrink-0" />
                <span>Guardar</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 shrink-0" />
                <span>Agregar</span>
              </>
            )}
          </button>

          {productoEnEdicion && (
            <button
              type="button"
              onClick={onCancelarEdicion}
              title="Cancelar edición"
              className="h-10 px-3 inline-flex items-center justify-center text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </form>

      {errorMsg && (
        <p className="mt-3 text-xs font-medium text-red-700" role="alert">
          {errorMsg}
        </p>
      )}

      {!productoEnEdicion && disponiblesRapidos.length > 0 && (
        <div className="mt-4 pt-3.5 border-t border-slate-200 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500 mr-1">Escaneo rápido:</span>
          {disponiblesRapidos.slice(0, 5).map((item) => (
            <button
              key={item.codigo}
              type="button"
              onClick={() => escanearDesdeCatalogo(item)}
              className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {item.codigo} · {item.nombre}
            </button>
          ))}
        </div>
      )}
    </section>
  );
};
