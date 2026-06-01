export type ViajeGuardado = {
  _id: string;
  title: string;
  destination: string;
  price: number;
  image: string;
};

const STORAGE_KEY = "carritoViajes";

export function obtenerViajes(): ViajeGuardado[] {
  const data = localStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : [];
}

export function agregarViaje(
  viaje: ViajeGuardado
) {
  const viajes = obtenerViajes();

  const existe = viajes.some(
    (item) => item._id === viaje._id
  );

  if (existe) {
    return false;
  }

  viajes.push(viaje);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(viajes)
  );

  window.dispatchEvent(
    new Event("carritoActualizado")
  );

  return true;
}

export function eliminarViaje(
  id: string
) {
  const viajes = obtenerViajes().filter(
    (item) => item._id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(viajes)
  );


  window.dispatchEvent(
    new Event("carritoActualizado")
  );
}

export function vaciarCarrito() {
  localStorage.removeItem(STORAGE_KEY);

  window.dispatchEvent(
    new Event("carritoActualizado")
  );
}

export function cantidadViajes() {
  return obtenerViajes().length;
}