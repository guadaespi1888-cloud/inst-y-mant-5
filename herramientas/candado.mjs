// Cierra una unidad: la cifra para que solo se pueda leer con su código.
// Los códigos y el material sin cifrar viven en el repositorio PRIVADO, nunca acá.
import crypto from 'node:crypto';
const LETRAS = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; // sin 0, O, 1, I ni L, que se confunden en el pizarrón
export const VUELTAS = 310000;
export const codigoNuevo = grupos => Array.from({ length: grupos }, () => Array.from({ length: 4 }, () => LETRAS[crypto.randomInt(LETRAS.length)]).join('')).join('-');
export const limpiar = c => c.toUpperCase().replace(/[^A-Z0-9]/g, '');
const derivadas = new Map();
function derivar(codigo, sal) {
  const k = limpiar(codigo) + '|' + sal;
  if (!derivadas.has(k)) derivadas.set(k, crypto.pbkdf2Sync(limpiar(codigo), Buffer.from(sal, 'base64'), VUELTAS, 32, 'sha256'));
  return derivadas.get(k);
}
// El número de arranque sale del propio contenido: si no cambió nada, el archivo queda igual y nadie lo vuelve a bajar.
function cifrar(llave, dato) {
  const iv = crypto.createHmac('sha256', llave).update(dato).digest().subarray(0, 12), c = crypto.createCipheriv('aes-256-gcm', llave, iv);
  return Buffer.concat([iv, c.update(dato), c.final(), c.getAuthTag()]).toString('base64');
}
// secreto: { sal, maestro, unidades: { N: { codigo, llave } } }
export function cerrar(n, secreto, contenido) {
  const { codigo, llave } = secreto.unidades[n], K = Buffer.from(llave, 'base64');
  return JSON.stringify({ numero: n, cerrada: 1, sal: secreto.sal, vueltas: VUELTAS,
    llaves: [codigo, secreto.maestro].map(c => cifrar(derivar(c, secreto.sal), K)), dato: cifrar(K, Buffer.from(JSON.stringify(contenido))) });
}
export function completar(secreto, numeros) {
  secreto.sal ||= crypto.randomBytes(16).toString('base64'); secreto.maestro ||= codigoNuevo(4); secreto.unidades ||= {};
  for (const n of numeros) secreto.unidades[n] ||= { codigo: codigoNuevo(2), llave: crypto.randomBytes(32).toString('base64') };
  return secreto;
}
