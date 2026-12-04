import { useMemo, useState } from 'react';
import { TrendingUp, ListPlus, RotateCcw } from 'lucide-react';
import { Producto, formatearMoneda } from './models/Producto';
import {
  ArregloFactura,
  CATALOGO_COMPLETO_ESCANER,
  ListaEnlazadaProductos,
  PRODUCTOS_INICIALES,
} from './structures/ListaEnlazada';
import { ScannerForm } from './components/ScannerForm';
import { ProductTable } from './components/ProductTable';
import { InvoiceReceipt } from './components/InvoiceReceipt';
import { ProductInspector } from './components/ProductInspector';
import { DataStructuresView } from './components/DataStructuresView';
import { JavaCodeView } from './components/JavaCodeView';

type VistaActiva = 'caja' | 'estructuras' | 'java';

function crearListaInicial(): ListaEnlazadaProductos {
  const lista = new ListaEnlazadaProductos();
  for (const item of PRODUCTOS_INICIALES) {
    lista.agregar(new Producto(item.codigo, item.nombre, item.cantidadSugerida, item.precio));
  }
  return lista;
}

export default function App() {
  const [vista, setVista] = useState<VistaActiva>('caja');
  const [lista, setLista] = useState<ListaEnlazadaProductos>(() => crearListaInicial());
  const [busqueda, setBusqueda] = useState('');
  const [codigoSeleccionado, setCodigoSeleccionado] = useState<string | null>('Producto1');
  const [productoEnEdicion, setProductoEnEdicion] = useState<Producto | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);

  const nodos = useMemo(() => lista.obtenerNodos(), [lista]);
  const productos = useMemo(() => nodos.map((n) => n.producto), [nodos]);
  const codigosExistentes = useMemo(() => productos.map((p) => p.codigo), [productos]);

  const resumenFactura = useMemo(() => {
    const arreglo = new ArregloFactura(productos);
    return arreglo.generarResumen(productos.length);
  }, [productos]);

  const detalleSeleccionado = useMemo(() => {
    if (!codigoSeleccionado) return null;
    return lista.buscar(codigoSeleccionado);
  }, [lista, codigoSeleccionado]);

  const notificar = (mensaje: string) => {
    setAviso(mensaje);
  };

  const manejarAgregar = (codigo: string, nombre: string, cantidad: number, precio: number) => {
    const nuevaLista = lista.clonarLista();
    const res = nuevaLista.agregar(new Producto(codigo, nombre, cantidad, precio));
    if (res.ok) {
      setLista(nuevaLista);
      setCodigoSeleccionado(codigo);
      notificar(res.mensaje);
    }
    return res;
  };

  const manejarModificar = (codigo: string, nombre: string, cantidad: number, precio: number) => {
    const nuevaLista = lista.clonarLista();
    const actualizado = nuevaLista.modificar(codigo, nombre, cantidad, precio);
    if (actualizado) {
      setLista(nuevaLista);
      setProductoEnEdicion(null);
      setCodigoSeleccionado(codigo);
      notificar(`Datos actualizados para ${codigo}.`);
    }
  };

  const manejarIncrementarUno = (codigo: string) => {
    const nuevaLista = lista.clonarLista();
    if (nuevaLista.incrementarPrecioProducto5Porciento(codigo)) {
      setLista(nuevaLista);
      setCodigoSeleccionado(codigo);
      notificar(`Precio de ${codigo} incrementado en 5%.`);
    }
  };

  const manejarIncrementarTodos = () => {
    if (lista.estaVacia()) {
      notificar('No hay productos en la lista para incrementar.');
      return;
    }
    const nuevaLista = lista.clonarLista();
    const cantidadActualizada = nuevaLista.incrementarTodos5Porciento();
    setLista(nuevaLista);
    notificar(`Se incrementó el precio en 5% a ${cantidadActualizada} productos.`);
  };

  const manejarEliminar = (codigo: string) => {
    const nuevaLista = lista.clonarLista();
    if (nuevaLista.eliminar(codigo)) {
      setLista(nuevaLista);
      if (codigoSeleccionado === codigo) {
        setCodigoSeleccionado(null);
      }
      if (productoEnEdicion?.codigo === codigo) {
        setProductoEnEdicion(null);
      }
      notificar(`Producto ${codigo} eliminado de la lista enlazada.`);
    }
  };

  const manejarCargarDiez = () => {
    const nuevaLista = new ListaEnlazadaProductos();
    for (const item of CATALOGO_COMPLETO_ESCANER) {
      nuevaLista.agregar(
        new Producto(item.codigo, item.nombre, item.cantidadSugerida, item.precio)
      );
    }
    setLista(nuevaLista);
    setProductoEnEdicion(null);
    setCodigoSeleccionado('Producto1');
    setBusqueda('');
    notificar('Se cargaron 10 productos de ejemplo para facturación completa.');
  };

  const manejarVaciar = () => {
    setLista(new ListaEnlazadaProductos());
    setProductoEnEdicion(null);
    setCodigoSeleccionado(null);
    setBusqueda('');
    notificar('Caja reiniciada. Lista enlazada vacía.');
  };

  const manejarNuevaCompra = () => {
    setVista('caja');
    setLista(crearListaInicial());
    setProductoEnEdicion(null);
    setCodigoSeleccionado('Producto1');
    setBusqueda('');
    notificar('Nueva sesión de escáner iniciada con productos base.');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <header className="bg-white border-b border-slate-200 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              setVista('caja');
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            SuperCaja
          </a>

          <nav className="flex items-center gap-6 overflow-x-auto" aria-label="Navegación principal">
            <button
              type="button"
              onClick={() => setVista('caja')}
              className={`py-5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                vista === 'caja'
                  ? 'border-emerald-700 text-slate-900'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Caja y factura
            </button>
            <button
              type="button"
              onClick={() => setVista('estructuras')}
              className={`py-5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                vista === 'estructuras'
                  ? 'border-emerald-700 text-slate-900'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Estructuras de datos
            </button>
            <button
              type="button"
              onClick={() => setVista('java')}
              className={`py-5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                vista === 'java'
                  ? 'border-emerald-700 text-slate-900'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Código Java
            </button>
          </nav>

          <button
            type="button"
            onClick={manejarNuevaCompra}
            className="h-9 px-4 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Reiniciar caja
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 no-print">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight text-balance">
              {vista === 'caja' && 'Escáner de productos y facturación'}
              {vista === 'estructuras' && 'Memoria en tiempo real: Lista enlazada y arreglo'}
              {vista === 'java' && 'Código fuente Java e interfaz Swing'}
            </h1>
            <p className="text-sm text-slate-600 mt-1 tabular-nums">
              {productos.length} productos registrados · {resumenFactura.productosVendidos} unidades
              vendidas · Precio final {formatearMoneda(resumenFactura.precioFinal)}
            </p>
          </div>

          {vista === 'caja' && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={manejarIncrementarTodos}
                className="h-9 px-3.5 inline-flex items-center gap-1.5 text-xs font-medium text-amber-900 bg-amber-100 hover:bg-amber-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Incrementar +5% todos</span>
              </button>
              <button
                type="button"
                onClick={manejarCargarDiez}
                className="h-9 px-3.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ListPlus className="w-3.5 h-3.5" />
                <span>Cargar 10 productos</span>
              </button>
              <button
                type="button"
                onClick={manejarVaciar}
                className="h-9 px-3.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Vaciar lista</span>
              </button>
            </div>
          )}
        </div>

        {aviso && (
          <div className="bg-white border border-slate-200 rounded-lg px-4 py-2.5 flex items-center justify-between gap-4 text-xs text-slate-700 no-print">
            <span>{aviso}</span>
            <button
              type="button"
              onClick={() => setAviso(null)}
              className="text-slate-400 hover:text-slate-700 font-medium cursor-pointer"
            >
              Ocultar
            </button>
          </div>
        )}

        {vista === 'caja' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-6 no-print">
              <ScannerForm
                productoEnEdicion={productoEnEdicion}
                codigosExistentes={codigosExistentes}
                onAgregar={manejarAgregar}
                onModificar={manejarModificar}
                onCancelarEdicion={() => setProductoEnEdicion(null)}
              />

              <ProductTable
                productos={productos}
                busqueda={busqueda}
                onBusquedaChange={setBusqueda}
                codigoSeleccionado={codigoSeleccionado}
                onSeleccionar={(p) => setCodigoSeleccionado(p.codigo)}
                onEditar={(p) => {
                  setProductoEnEdicion(p);
                  setCodigoSeleccionado(p.codigo);
                }}
                onIncrementarUno={manejarIncrementarUno}
                onEliminar={manejarEliminar}
                onCargarDiezEjemplo={manejarCargarDiez}
              />

              <ProductInspector
                detalle={detalleSeleccionado}
                onCerrar={() => setCodigoSeleccionado(null)}
                onEditar={() => {
                  if (detalleSeleccionado) {
                    setProductoEnEdicion(detalleSeleccionado.producto);
                  }
                }}
                onIncrementar5={() => {
                  if (detalleSeleccionado) {
                    manejarIncrementarUno(detalleSeleccionado.producto.codigo);
                  }
                }}
                onEliminar={() => {
                  if (detalleSeleccionado) {
                    manejarEliminar(detalleSeleccionado.producto.codigo);
                  }
                }}
              />
            </div>

            <div className="lg:col-span-4 lg:sticky lg:top-6">
              <InvoiceReceipt resumen={resumenFactura} />
            </div>
          </div>
        )}

        {vista === 'estructuras' && (
          <DataStructuresView
            nodos={nodos}
            slotsArreglo={resumenFactura.slotsArreglo}
            onSeleccionarCodigo={(codigo) => {
              setCodigoSeleccionado(codigo);
              setVista('caja');
            }}
          />
        )}

        {vista === 'java' && <JavaCodeView />}
      </main>
    </div>
  );
}
