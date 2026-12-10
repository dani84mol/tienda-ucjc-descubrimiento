import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { EVENTO_PREFERENCIAS } from '../src/preferencias.js';

const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>');

globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.HTMLElement = dom.window.HTMLElement;
globalThis.customElements = dom.window.customElements;
globalThis.CustomEvent = dom.window.CustomEvent;
globalThis.FormData = dom.window.FormData;

const {
  EVENTO_ANADIR_AL_CARRITO,
  EVENTO_CAMPANA_CAMBIADA,
  EVENTO_MONEDA_CAMBIADA,
  EVENTO_SESION_CAMBIADA,
  EVENTO_SELECCION_CAMBIADA,
} = await import('../src/main.js');

after(() => {
  dom.window.close();
});

test('anadirAlCarrito emite ucjc:descubrimiento:anadir-al-carrito@1 con el detail correcto', () => {
  const componente = document.createElement('ucjc-descubrimiento');
  const producto = {
    id: 'prod-test-001',
    nombre: 'Producto de prueba',
    precioEUR: 24.50,
  };

  let eventoRecibido = null;
  const escucharEvento = (evento) => { eventoRecibido = evento; };
  window.addEventListener(EVENTO_ANADIR_AL_CARRITO, escucharEvento);

  componente.precioEnEuros = (p) => {
    assert.equal(p, producto);
    return 24.50;
  };
  componente.precioProducto = () => 24.50;
  componente.formatearPrecio = () => '24,50 €';
  componente.mostrarAviso = () => {};

  try {
    componente.anadirAlCarrito(producto);
  } finally {
    window.removeEventListener(EVENTO_ANADIR_AL_CARRITO, escucharEvento);
  }

  assert.ok(eventoRecibido, 'No se ha emitido anadir-al-carrito@1');
  assert.equal(eventoRecibido.type, 'ucjc:descubrimiento:anadir-al-carrito@1');
  assert.deepEqual(eventoRecibido.detail, {
    productoId: 'prod-test-001',
    nombre: 'Producto de prueba',
    precio: 24.50,
    cantidad: 1,
  });
});

test('notificarCampana emite ucjc:descubrimiento:campana-cambiada@1 con el detail correcto', () => {
  const componente = document.createElement('ucjc-descubrimiento');
  componente.estado.modoBlackFriday = true;

  let eventoRecibido = null;
  const escucharEvento = (evento) => { eventoRecibido = evento; };
  window.addEventListener(EVENTO_CAMPANA_CAMBIADA, escucharEvento);

  try {
    componente.notificarCampana();
  } finally {
    window.removeEventListener(EVENTO_CAMPANA_CAMBIADA, escucharEvento);
  }

  assert.ok(eventoRecibido, 'No se ha emitido campana-cambiada@1');
  assert.equal(eventoRecibido.type, 'ucjc:descubrimiento:campana-cambiada@1');
  assert.equal(eventoRecibido.detail.activa, true);
  assert.equal(eventoRecibido.detail.codigo, 'black-friday-2026');
  assert.equal(eventoRecibido.detail.etiqueta, 'Black Friday UCJC');
  assert.ok(!Number.isNaN(Date.parse(eventoRecibido.detail.momento)), 'momento debe ser ISO 8601 válido');
});

test('notificarMoneda emite ucjc:descubrimiento:moneda-cambiada@1 con el detail correcto', () => {
  const componente = document.createElement('ucjc-descubrimiento');
  componente.estado.moneda = 'GBP';

  let eventoRecibido = null;
  const escucharEvento = (evento) => { eventoRecibido = evento; };
  window.addEventListener(EVENTO_MONEDA_CAMBIADA, escucharEvento);

  try {
    componente.notificarMoneda();
  } finally {
    window.removeEventListener(EVENTO_MONEDA_CAMBIADA, escucharEvento);
  }

  assert.ok(eventoRecibido, 'No se ha emitido moneda-cambiada@1');
  assert.equal(eventoRecibido.type, 'ucjc:descubrimiento:moneda-cambiada@1');
  assert.equal(eventoRecibido.detail.moneda, 'GBP');
  assert.ok(!Number.isNaN(Date.parse(eventoRecibido.detail.momento)), 'momento debe ser ISO 8601 válido');
});

test('al montarse con ucjcCampus emite campaña y moneda iniciales, escucha sesión y preferencias y libera ambas suscripciones', (t) => {
  const bus = new window.EventTarget();
  const altas = [];
  const emitidos = [];
  const quitados = [];
  window.ucjcCampus = {
    version: '1',
    emitir(nombre, detail) {
      emitidos.push({ nombre, detail });
    },
    escuchar(nombre, fn) {
      altas.push(nombre);
      bus.addEventListener(nombre, fn);
      return () => {
        quitados.push(nombre);
        bus.removeEventListener(nombre, fn);
      };
    },
  };

  const componente = document.createElement('ucjc-descubrimiento');
  document.body.appendChild(componente);

  assert.deepEqual(
    emitidos.map((e) => e.nombre),
    [EVENTO_CAMPANA_CAMBIADA, EVENTO_MONEDA_CAMBIADA]
  );

  t.after(() => { componente.remove(); delete window.ucjcCampus; });
  bus.dispatchEvent(
    new CustomEvent(EVENTO_SESION_CAMBIADA, {
      detail: { autenticado: true, usuario: { id: 'u-admin', email: 'admin@ucjc.edu', nombre: 'Admin' } },
    })
  );
  assert.equal(componente.estado.esAdmin, true);

  const contratos = [EVENTO_SESION_CAMBIADA, EVENTO_PREFERENCIAS];
  const detalle = { idioma: 'en', densidad: 'compacta', momento: '2026-12-09T16:20:00+01:00' };
  const registro = t.mock.method(console, 'log', () => {});
  for (let i = 0; i < 3; i++) bus.dispatchEvent(new CustomEvent(EVENTO_PREFERENCIAS, { detail: detalle }));
  assert.deepEqual(altas, contratos);
  assert.equal(registro.mock.callCount(), 3);
  assert.deepEqual(registro.mock.calls[0].arguments, ['[evento ucjc]', EVENTO_PREFERENCIAS, detalle]);
  assert.equal(componente.shadowRoot.querySelector('.limpiar').textContent, 'Clear filters');
  assert.equal(emitidos.length, 2);

  componente.remove();
  assert.deepEqual(quitados, contratos);
  bus.dispatchEvent(new CustomEvent(EVENTO_PREFERENCIAS, { detail: detalle }));
  assert.equal(registro.mock.callCount(), 3);
});

test('el CSS cumple presentacion-campus@1 (sin !important ni colores sueltos)', () => {
  const componente = document.createElement('ucjc-descubrimiento');
  document.body.appendChild(componente);
  const hoja = componente.shadowRoot.querySelector('style').textContent;

  assert.equal(hoja.includes('!important'), false);
  const sueltos = hoja.match(/(?<!var\(--ucjc-[a-z-]+,\s*)(#[0-9a-fA-F]{3,8}\b|rgba?\()/g);
  assert.equal(sueltos, null);
  componente.remove();
});

function montar(t) {
  const componente = document.createElement('ucjc-descubrimiento');
  document.body.append(componente);
  t.after(() => componente.remove());
  return { componente, buscar: (selector) => componente.shadowRoot.querySelector(selector) };
}

function preferencias(idioma, densidad) {
  window.dispatchEvent(new CustomEvent(EVENTO_PREFERENCIAS, {
    detail: { idioma, densidad, momento: new Date().toISOString() },
  }));
}

test('window traduce el catálogo, la ficha abierta y el aviso, y conserva los payloads', (t) => {
  const { componente, buscar } = montar(t);
  const seleccion = t.mock.fn();
  const carrito = t.mock.fn();
  window.addEventListener(EVENTO_SELECCION_CAMBIADA, seleccion);
  window.addEventListener(EVENTO_ANADIR_AL_CARRITO, carrito);
  t.after(() => {
    window.removeEventListener(EVENTO_SELECCION_CAMBIADA, seleccion);
    window.removeEventListener(EVENTO_ANADIR_AL_CARRITO, carrito);
  });

  assert.equal(componente.lang, 'es');
  assert.equal(componente.dataset.densidad, 'comoda');
  assert.equal(buscar('.btn-ver').textContent, 'Ver');
  buscar('[data-moneda="USD"]').click();
  buscar('.boton-black-friday').click();
  preferencias('en', 'compacta');
  assert.equal(buscar('.btn-ver').textContent, 'View');
  assert.equal(buscar('[name="q"]').getAttribute('aria-label'), 'Search products');
  assert.equal(buscar('slot[name="carrito"]').textContent, 'Cart');
  assert.equal(buscar('.contador').textContent, '8 products');
  assert.equal(buscar('option[value="precio-asc"]').textContent, 'Price: low to high');
  assert.equal(buscar('[data-id="prod-107"]').closest('article').querySelector('h4').textContent, 'Graduation mug');
  buscar('.btn-ver').click();
  assert.equal(buscar('.modal-contenido h3').textContent, 'UCJC performance T-shirt');
  assert.match(buscar('.modal-contenido').textContent, /Category: Sports/);
  assert.match(buscar('.modal-contenido').textContent, /Available sizes/);
  assert.equal(buscar('.btn-anadir-modal').textContent, 'Add to cart');
  buscar('.btn-anadir-modal').click();
  assert.equal(carrito.mock.callCount(), 1);
  assert.deepEqual(carrito.mock.calls[0].arguments[0].detail, {
    productoId: 'prod-101', nombre: 'Camiseta Técnica UCJC', precio: 15.99, cantidad: 1,
  });
  assert.match(buscar('.aviso').textContent, /Product added: UCJC performance T-shirt/);
  preferencias('es', 'comoda');
  assert.equal(buscar('.modal-contenido h3').textContent, 'Camiseta Técnica UCJC');
  assert.match(buscar('.aviso').textContent, /Producto añadido: Camiseta Técnica UCJC/);
  assert.equal(seleccion.mock.callCount(), 1);
  const { momento, ...producto } = seleccion.mock.calls[0].arguments[0].detail;
  assert.ok(Number.isFinite(Date.parse(momento)));
  assert.deepEqual(producto, { productoId: 'prod-101', nombre: 'Camiseta Técnica UCJC', precio: 15.99 });
  buscar('button[data-accion="cerrar"]').click();
  assert.equal(seleccion.mock.callCount(), 2);
  assert.equal(seleccion.mock.calls[1].arguments[0].detail.productoId, null);
});

test('la búsqueda, los filtros, el orden, la moneda y la campaña sobreviven al cambio de preferencias', (t) => {
  const { componente, buscar } = montar(t);
  buscar('[data-moneda="GBP"]').click();
  buscar('.boton-black-friday').click();
  buscar('[data-categoria="ropa"]').click();
  buscar('[data-talla="M"]').click();
  buscar('[name="precio"]').value = '35';
  buscar('[name="precio"]').dispatchEvent(new window.Event('input'));
  buscar('[name="orden"]').value = 'precio-desc';
  buscar('[name="orden"]').dispatchEvent(new window.Event('change'));
  buscar('[name="q"]').value = 'Sudadera';
  buscar('.barra-busqueda').requestSubmit();
  buscar('[name="q"]').value = 'borrador';
  preferencias('en-GB', 'compacta');

  assert.equal(componente.dataset.densidad, 'compacta');
  assert.equal(buscar('.contador').textContent, '1 product');
  assert.equal(buscar('h4').textContent, 'Hoodie');
  assert.equal(buscar('[name="q"]').value, 'borrador');
  assert.equal(componente.estado.busqueda, 'sudadera');
  assert.equal(buscar('[name="orden"]').value, 'precio-desc');
  assert.equal(buscar('[name="precio"]').value, '35');
  assert.equal(buscar('[name="precio"]').max, '50');
  assert.equal(buscar('.valor-precio').textContent, '£35.00');
  assert.equal(buscar('[data-moneda][aria-pressed="true"]').dataset.moneda, 'GBP');
  assert.equal(buscar('[name="categoria"]:checked').value, 'ropa');
  assert.equal(buscar('[data-categoria][aria-current="true"]').textContent, 'Clothing');
  assert.equal(buscar('[data-talla][aria-pressed="true"]').textContent, 'M');
  assert.equal(buscar('.boton-black-friday').textContent, 'Disable Black Friday');
  assert.equal(buscar('.boton-black-friday').getAttribute('aria-pressed'), 'true');
  assert.ok(componente.hasAttribute('data-black-friday'));
  assert.equal(buscar('.precio-rebajado').textContent, '£23.34');

  buscar('.barra-busqueda').requestSubmit();
  assert.equal(buscar('.vacio').textContent, 'No products match these filters.');
  buscar('.limpiar').click();
  assert.equal(buscar('.contador').textContent, '8 products');
  assert.equal(buscar('[name="q"]').value, '');
  assert.equal(buscar('[name="precio"]').value, '50');
  assert.equal(componente.lang, 'en');
  assert.equal(componente.dataset.densidad, 'compacta');
  assert.equal(componente.estado.moneda, 'GBP');
  assert.ok(componente.estado.modoBlackFriday);
});

test('eventos inválidos se ignoran por completo y un idioma válido sin traducción utiliza español', (t) => {
  const { componente, buscar } = montar(t);
  preferencias('en', 'comoda');
  t.mock.method(console, 'warn', () => {});
  const valido = { idioma: 'lt', densidad: 'compacta', momento: '2026-12-09T16:20:00+01:00' };
  const invalidos = [
    null, {}, { ...valido, idioma: undefined }, { ...valido, idioma: 'en_US' },
    { ...valido, idioma: '  ' }, { ...valido, densidad: undefined }, { ...valido, densidad: 'alta' },
    { ...valido, momento: undefined }, { ...valido, momento: 0 }, { ...valido, momento: '12/09/2026' },
    { ...valido, momento: '2026-02-30T00:00:00Z' }, { ...valido, momento: '2026-12-09T26:00:00Z' },
  ];
  for (const detail of invalidos) {
    window.dispatchEvent(new CustomEvent(EVENTO_PREFERENCIAS, { detail }));
    assert.equal(componente.lang, 'en');
    assert.equal(componente.dataset.densidad, 'comoda');
    assert.equal(buscar('.limpiar').textContent, 'Clear filters');
  }
  window.dispatchEvent(new CustomEvent(EVENTO_PREFERENCIAS, { detail: valido }));
  assert.equal(componente.lang, 'es');
  assert.equal(buscar('.limpiar').textContent, 'Limpiar filtros');
  assert.equal(componente.dataset.densidad, 'compacta');
});

test('window libera el listener y al remontar solo hay una reacción por evento o clic', (t) => {
  const { componente, buscar } = montar(t);
  const registro = t.mock.method(console, 'log', () => {});
  preferencias('en', 'compacta');
  componente.remove();
  preferencias('es', 'comoda');
  assert.equal(componente.lang, 'en');
  assert.equal(registro.mock.callCount(), 1);
  document.body.append(componente);
  preferencias('es', 'comoda');
  preferencias('en', 'compacta');
  preferencias('en', 'compacta');
  assert.equal(registro.mock.callCount(), 4);
  const mostrar = t.mock.method(componente, 'actualizarModal');
  window.dispatchEvent(new CustomEvent(EVENTO_SESION_CAMBIADA, {
    detail: { autenticado: true, usuario: { id: 'a', nombre: 'Admin', email: 'admin@ucjc.edu' } },
  }));
  const antes = mostrar.mock.callCount();
  buscar('[data-accion="nuevo-producto"]').click();
  assert.equal(mostrar.mock.callCount(), antes + 1);
  assert.equal(buscar('.modal-contenido h3').textContent, 'Add new product');
});

test('administración conserva el borrador y muestra el nombre escrito cuando falta traducción', (t) => {
  const { buscar } = montar(t);
  window.dispatchEvent(new CustomEvent(EVENTO_SESION_CAMBIADA, {
    detail: { autenticado: true, usuario: { id: 'a', nombre: 'Ana', email: 'admin@ucjc.edu' } },
  }));
  buscar('.btn-ver').click();
  buscar('.btn-editar-modal').click();
  buscar('[name="nombre"]').value = 'Mi camiseta';
  preferencias('en', 'compacta');
  assert.equal(buscar('[name="nombre"]').value, 'Mi camiseta');
  assert.equal(buscar('.form-acciones [type="submit"]').textContent, 'Save');
  buscar('.form-acciones [type="submit"]').click();
  assert.equal(buscar('#form-producto'), null);
  assert.equal(buscar('h4').textContent, 'Mi camiseta');
  assert.equal(buscar('.btn-eliminar').textContent, 'Delete');
  const confirmar = t.mock.method(window, 'confirm', () => true);
  buscar('.btn-eliminar').click();
  assert.match(confirmar.mock.calls[0].arguments[0], /Delete this product.*Mi camiseta/);
  assert.match(buscar('.aviso').textContent, /Product deleted: Mi camiseta/);
});

test('cambiar solo la densidad conserva las tarjetas, el foco y el orden alfabético traducido', (t) => {
  const { componente, buscar } = montar(t);
  preferencias('en', 'comoda');
  const orden = buscar('[name="orden"]');
  orden.value = 'nombre';
  orden.dispatchEvent(new window.Event('change'));
  const titulos = () => [...componente.shadowRoot.querySelectorAll('h4')].map((nodo) => nodo.textContent);
  assert.deepEqual(titulos(), [
    'A4 notebook', 'Graduation mug', 'Hoodie', 'Metal keyring', 'Official football kit',
    'UCJC backpack', 'UCJC performance T-shirt', 'Windbreaker jacket',
  ]);
  const tarjeta = buscar('.tarjeta');
  orden.focus();
  preferencias('en', 'compacta');
  assert.equal(componente.dataset.densidad, 'compacta');
  assert.equal(buscar('.tarjeta'), tarjeta);
  assert.equal(componente.shadowRoot.activeElement, orden);
  buscar('[name="q"]').value = 'Hoodie';
  buscar('.barra-busqueda').requestSubmit();
  assert.deepEqual(titulos(), ['Hoodie']);
  preferencias('es', 'compacta');
  assert.deepEqual(titulos(), ['Sudadera con capucha']);
  assert.equal(buscar('[name="q"]').value, 'Hoodie');
});
