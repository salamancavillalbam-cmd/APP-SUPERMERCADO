export interface ZipEntrada {
  ruta: string;
  contenido: string;
}

const CRC_TABLE = (() => {
  const tabla = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    tabla[n] = c >>> 0;
  }
  return tabla;
})();

function calcularCrc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

export function crearArchivoZip(entradas: ZipEntrada[]): Blob {
  const encoder = new TextEncoder();
  const partesLocales: Uint8Array[] = [];
  const partesCentrales: Uint8Array[] = [];
  let offsetLocal = 0;

  for (const entrada of entradas) {
    const nombreBytes = encoder.encode(entrada.ruta);
    const datosBytes = encoder.encode(entrada.contenido);
    const crc = calcularCrc32(datosBytes);

    // Local File Header (30 bytes + filename)
    const cabeceraLocal = new Uint8Array(30 + nombreBytes.length);
    const vistaLocal = new DataView(cabeceraLocal.buffer);
    vistaLocal.setUint32(0, 0x04034b50, true);
    vistaLocal.setUint16(4, 20, true); // version needed
    vistaLocal.setUint16(6, 0x0800, true); // UTF-8 flag
    vistaLocal.setUint16(8, 0, true); // compression: store (0)
    vistaLocal.setUint16(10, 0, true); // mod time
    vistaLocal.setUint16(12, 0x5421, true); // mod date
    vistaLocal.setUint32(14, crc, true);
    vistaLocal.setUint32(18, datosBytes.length, true);
    vistaLocal.setUint32(22, datosBytes.length, true);
    vistaLocal.setUint16(26, nombreBytes.length, true);
    vistaLocal.setUint16(28, 0, true); // extra length
    cabeceraLocal.set(nombreBytes, 30);

    partesLocales.push(cabeceraLocal, datosBytes);

    // Central Directory Header (46 bytes + filename)
    const cabeceraCentral = new Uint8Array(46 + nombreBytes.length);
    const vistaCentral = new DataView(cabeceraCentral.buffer);
    vistaCentral.setUint32(0, 0x02014b50, true);
    vistaCentral.setUint16(4, 20, true);
    vistaCentral.setUint16(6, 20, true);
    vistaCentral.setUint16(8, 0x0800, true); // UTF-8 flag
    vistaCentral.setUint16(10, 0, true);
    vistaCentral.setUint16(12, 0, true);
    vistaCentral.setUint16(14, 0x5421, true);
    vistaCentral.setUint32(16, crc, true);
    vistaCentral.setUint32(20, datosBytes.length, true);
    vistaCentral.setUint32(24, datosBytes.length, true);
    vistaCentral.setUint16(28, nombreBytes.length, true);
    vistaCentral.setUint16(30, 0, true);
    vistaCentral.setUint16(32, 0, true);
    vistaCentral.setUint16(34, 0, true);
    vistaCentral.setUint16(36, 0, true);
    vistaCentral.setUint32(38, 0, true);
    vistaCentral.setUint32(42, offsetLocal, true);
    cabeceraCentral.set(nombreBytes, 46);

    partesCentrales.push(cabeceraCentral);
    offsetLocal += cabeceraLocal.length + datosBytes.length;
  }

  let tamanoCentral = 0;
  for (const parte of partesCentrales) {
    tamanoCentral += parte.length;
  }

  const finCentral = new Uint8Array(22);
  const vistaFin = new DataView(finCentral.buffer);
  vistaFin.setUint32(0, 0x06054b50, true);
  vistaFin.setUint16(4, 0, true);
  vistaFin.setUint16(6, 0, true);
  vistaFin.setUint16(8, entradas.length, true);
  vistaFin.setUint16(10, entradas.length, true);
  vistaFin.setUint32(12, tamanoCentral, true);
  vistaFin.setUint32(16, offsetLocal, true);
  vistaFin.setUint16(20, 0, true);

  const partesBlob: BlobPart[] = [
    ...partesLocales.map((u) => u.buffer.slice(u.byteOffset, u.byteOffset + u.byteLength) as ArrayBuffer),
    ...partesCentrales.map((u) => u.buffer.slice(u.byteOffset, u.byteOffset + u.byteLength) as ArrayBuffer),
    finCentral.buffer.slice(finCentral.byteOffset, finCentral.byteOffset + finCentral.byteLength) as ArrayBuffer,
  ];

  return new Blob(partesBlob, { type: 'application/zip' });
}
