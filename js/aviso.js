import { escribir } from './diario.js';

const b64url = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

export const sePuede = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;

/** Pide permiso, inscribe este celular y le deja el encargo a illumi-diario, que manda el aviso. */
export async function pedirAviso() {
  // El permiso va primero: iPhone solo lo muestra como respuesta directa a un toque.
  if (await Notification.requestPermission() !== 'granted') {
    throw new Error('El celular no dio permiso. Actívalo en los ajustes de notificaciones de illumi.');
  }
  const sw = await navigator.serviceWorker.ready;
  const vieja = await sw.pushManager.getSubscription();
  if (vieja) await vieja.unsubscribe();

  const par = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  const publica = await crypto.subtle.exportKey('raw', par.publicKey);
  const privada = (await crypto.subtle.exportKey('jwk', par.privateKey)).d;
  let inscripcion;
  try {
    inscripcion = await sw.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: publica });
  } catch {
    throw new Error('Este celular no pudo inscribirse para recibir avisos.');
  }
  await escribir('aviso/celular.json', { publica: b64url(publica), privada, inscripcion: inscripcion.toJSON() }, 'Inscribir celular');
  await escribir('aviso/pedido.json', { titulo: 'illumi', texto: 'Llegó la luz. Abre y márcalo.', pedido: new Date().toISOString() }, 'Pedir aviso de prueba');
}
