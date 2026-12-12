export const EVENTO_PREFERENCIAS = 'ucjc:identidad:preferencias-cambiadas@1';

export const PREFERENCIAS_INICIALES = { idioma: 'es', densidad: 'comoda' };

// Las claves son los textos en español, también utilizados como reserva.
const INGLES = new Map(Object.entries({
  'Buscar': 'Search',
  'Buscar productos': 'Search products',
  'Carrito': 'Cart',
  'Seleccionar moneda': 'Select currency',
  'Moneda': 'Currency',
  'Promoción Black Friday': 'Black Friday promotion',
  'Descuentos especiales de la tienda UCJC': 'Special discounts at the UCJC store',
  'Activar Black Friday': 'Enable Black Friday',
  'Desactivar Black Friday': 'Disable Black Friday',
  'Categorías': 'Categories',
  'Todo': 'All',
  'Todas': 'All',
  'Ropa': 'Clothing',
  'Deporte': 'Sports',
  'Material': 'Supplies',
  'Regalos': 'Gifts',
  'Filtros': 'Filters',
  'Categoría': 'Category',
  'Precio máximo': 'Maximum price',
  'Talla': 'Size',
  'Limpiar filtros': 'Clear filters',
  'Ordenar': 'Sort by',
  'Relevancia': 'Relevance',
  'Precio: menor a mayor': 'Price: low to high',
  'Precio: mayor a menor': 'Price: high to low',
  'Nombre (A-Z)': 'Name (A-Z)',
  'Invitado': 'Guest',
  'Sesión iniciada': 'Signed in',
  'Sin sesión iniciada': 'Signed out',
  'Panel de Administración': 'Administration panel',
  'Añadir Producto': 'Add product',
  'Añadir Nuevo Producto': 'Add new product',
  'Nombre': 'Name',
  'Precio': 'Price',
  'Descuento Black Friday (%)': 'Black Friday discount (%)',
  'Guardar': 'Save',
  'Cancelar': 'Cancel',
  'Tallas disponibles': 'Available sizes',
  'Única': 'One size',
  'Vista detallada del producto dentro del micro-frontend de Descubrimiento.': 'Product details from the Discovery catalogue.',
  'Modificar / Editar este producto': 'Edit this product',
  'Añadir al carrito': 'Add to cart',
  'Cerrar': 'Close',
  'Editar': 'Edit',
  'Eliminar': 'Delete',
  '¿Eliminar este producto?': 'Delete this product?',
  'Producto eliminado': 'Product deleted',
  'Producto añadido': 'Product added',
  'producto': 'product',
  'productos': 'products',
  'Imagen': 'Image',
  'Ver': 'View',
  'Añadir': 'Add',
  'No hay productos con estos filtros.': 'No products match these filters.',
  'Pago en curso': 'Payment in progress',
  'artículo': 'item',
  'artículos': 'items',
  '«Añadir» está en pausa para no duplicar el pedido.': '“Add” is paused so the order is not duplicated.',
  'Seguir comprando': 'Keep shopping',
  'Pedidos sincronizados': 'Synchronized orders',
  'Último pedido': 'Latest order',
  'Todavía no tienes pedidos.': 'You do not have any orders yet.',
  'Sesión cerrada. La lista de pedidos está vacía.': 'Session closed. The order list is empty.',
  'En el carrito': 'In cart',
  'Ya está en tu carrito': 'Already in your cart',
}));

export function traducir(idioma, texto) {
  return idioma === 'en' ? INGLES.get(texto) ?? texto : texto;
}

function momentoValido(valor) {
  if (typeof valor !== 'string') return false;
  const partes = /^(\d{4}-\d{2}-\d{2})(?:T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:[.,]\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):?[0-5]\d)?)?$/.exec(valor);
  if (!partes) return false;
  // Date.parse acepta fechas imposibles como el 30 de febrero y las normaliza.
  const fecha = new Date(partes[1] + 'T00:00:00Z');
  return Number.isFinite(fecha.getTime()) && fecha.toISOString().startsWith(partes[1] + 'T');
}

export function validarPreferencias(detail) {
  if (!detail || typeof detail.idioma !== 'string' ||
      !['comoda', 'compacta'].includes(detail.densidad) || !momentoValido(detail.momento)) {
    return null;
  }
  try {
    const { language } = new Intl.Locale(detail.idioma);
    return { idioma: language === 'en' ? 'en' : 'es', densidad: detail.densidad };
  } catch (error) {
    if (error instanceof RangeError) return null;
    throw error;
  }
}