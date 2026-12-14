import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { EVENTO_PREFERENCIAS } from '../src/preferencias.js';
import paquete from '../package.json' with { type: 'json' };

const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>');

globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.HTMLElement = dom.window.HTMLElement;
globalThis.customElements = dom.window.customElements;
globalThis.CustomEvent = dom.window.CustomEvent;
globalThis.FormData = dom.window.FormData;

const {
  EVENTO_ANADIR_AL_CARRITO,
  EVENTO_ANADIR_AL_CARRITO_V2,
  EVENTO_CAMPANA_CAMBIADA,
  EVENTO_MONEDA_CAMBIADA,
  EVENTO_SESION_CAMBIADA,
  EVENTO_SELECCION_CAMBIADA,
  EVENTO_CHECKOUT_INICIADO,
  EVENTO_LISTA_PEDIDOS_CAMBIADA,
  EVENTO_LISTA_PEDIDOS_CAMBIADA_V2,
  EVENTO_CARRITO_CAMBIADO,
  EVENTO_CARRITO_CAMBIADO_V2,
  EVENTO_PEDIDO_CONFIRMADO,
} = await import('../src/main.js');

after(() => {
  dom.window.close();
});

test('anadirAlCarrito emite anadir-al-carrito@1 y @2 con el detail correcto', () => {
  const componente = document.createElement('ucjc-descubrimiento');
  componente.estado.moneda = 'USD';
  const producto = {
    id: 'prod-test-001',
    nombre: 'Producto de prueba',
    precioEUR: 24.50,
    precioUSD: 26.98,
    descuentoBF: 20,
  };

  let eventoV1 = null;
  let eventoV2 = null;
  const escucharV1 = (evento) => { eventoV1 = evento; };
  const escucharV2 = (evento) => { eventoV2 = evento; };
  window.addEventListener(EVENTO_ANADIR_AL_CARRITO, escucharV1);
  window.addEventListener(EVENTO_ANADIR_AL_CARRITO_V2, escucharV2);

  componente.formatearPrecio = () => '26,98 $';
  componente.mostrarAviso = () => {};

  try {
    componente.anadirAlCarrito(producto);
  } finally {
    window.removeEventListener(EVENTO_ANADIR_AL_CARRITO, escucharV1);
    window.removeEventListener(EVENTO_ANADIR_AL_CARRITO_V2, escucharV2);
  }

  assert.ok(eventoV1, 'No se ha emitido anadir-al-carrito@1');
  assert.deepEqual(eventoV1.detail, {
    productoId: 'prod-test-001',
    nombre: 'Producto de prueba',
    precio: 24.50,
    cantidad: 1,
  });

  assert.ok(eventoV2, 'No se ha emitido anadir-al-carrito@2');
  assert.equal(eventoV2.type, 'ucjc:descubrimiento:anadir-al-carrito@2');
  assert.deepEqual(eventoV2.detail, {
    productoId: 'prod-test-001',
    nombre: 'Producto de prueba',
    precio: 26.98,
    cantidad: 1,
    moneda: 'USD',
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

test('al montarse con ucjcCampus emite campaña y moneda iniciales, escucha los 8 contratos y libera todas las suscripciones', (t) => {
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

  const contratos = [
    EVENTO_SESION_CAMBIADA,
    EVENTO_PREFERENCIAS,
    EVENTO_CHECKOUT_INICIADO,
    EVENTO_LISTA_PEDIDOS_CAMBIADA,
    EVENTO_LISTA_PEDIDOS_CAMBIADA_V2,
    EVENTO_CARRITO_CAMBIADO,
    EVENTO_CARRITO_CAMBIADO_V2,
    EVENTO_PEDIDO_CONFIRMADO,
  ];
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
  const logsPreferencias = () =>
    registro.mock.calls.filter((c) => c.arguments[1] === EVENTO_PREFERENCIAS);

  preferencias('en', 'compacta');
  componente.remove();
  preferencias('es', 'comoda');
  assert.equal(componente.lang, 'en');
  assert.equal(logsPreferencias().length, 1);

  document.body.append(componente);
  preferencias('es', 'comoda');
  preferencias('en', 'compacta');
  preferencias('en', 'compacta');
  assert.equal(logsPreferencias().length, 4);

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

test('administración convierte automáticamente las monedas y añade el nuevo producto al catálogo con descuento BF', (t) => {
  const { componente, buscar } = montar(t);
  window.dispatchEvent(new CustomEvent(EVENTO_SESION_CAMBIADA, {
    detail: { autenticado: true, usuario: { id: 'a', nombre: 'Admin', email: 'admin@ucjc.edu' } },
  }));

  buscar('[data-accion="nuevo-producto"]').click();
  buscar('[name="nombre"]').value = 'Chaqueta Premium UCJC';

  const inputEUR = buscar('[name="precioEUR"]');
  const inputUSD = buscar('[name="precioUSD"]');
  const inputGBP = buscar('[name="precioGBP"]');
  const inputBF = buscar('[name="descuentoBF"]');

  inputEUR.value = '80';
  inputEUR.dispatchEvent(new window.Event('input', { bubbles: true }));
  inputBF.value = '0';

  assert.equal(inputUSD.value, '88.11');
  assert.equal(inputGBP.value, '66.76');

  buscar('#form-producto').dispatchEvent(new window.Event('submit', { cancelable: true, bubbles: true }));

  assert.equal(buscar('#form-producto'), null);
  assert.equal(buscar('.contador').textContent, '9 productos');
  const creado = componente.estado.listaProductos.at(-1);
  assert.equal(creado.nombre, 'Chaqueta Premium UCJC');
  assert.equal(creado.precioEUR, 80);
  assert.equal(creado.descuentoBF, 0);
});

test('si Black Friday está activo y el producto tiene descuento 0 %, avisa antes de añadir al carrito', (t) => {
  const c = montarPieza(t);
  const sinDto = [];
  const guardarSinDto = (e) => sinDto.push(e.detail);
  window.addEventListener('ucjc:interno:producto-sin-descuento', guardarSinDto);
  t.after(() => window.removeEventListener('ucjc:interno:producto-sin-descuento', guardarSinDto));

  c.shadowRoot.querySelector('.boton-black-friday').click();

  c.anadirAlCarrito(c.estado.listaProductos[0]);
  assert.equal(sinDto.length, 0);

  c.anadirAlCarrito({ id: 'prod-sin-bf', nombre: 'Producto fijo', precioEUR: 15, descuentoBF: 0 });
  assert.deepEqual(sinDto, [{ productoId: 'prod-sin-bf' }]);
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

// ---------- checkout-iniciado@1 y cobertura ----------

const CHECKOUT_EJEMPLO = { totalLineas: 2, totalImporte: 39.98, moneda: 'EUR', momento: '2026-12-09T16:30:00+01:00' };

function montarPieza(t) {
  delete window.ucjcCampus;
  t.mock.method(console, 'warn', () => {});
  t.mock.method(console, 'log', () => {});
  const componente = document.createElement('ucjc-descubrimiento');
  document.body.appendChild(componente);
  t.after(() => componente.remove());
  return componente;
}
const lanzarEvento = (nombre, detail) => window.dispatchEvent(new CustomEvent(nombre, { detail }));
const botonesAnadirTarjetas = (c) => [...c.shadowRoot.querySelectorAll('.rejilla .btn-anadir')];

test('checkout-iniciado@1 muestra «Pago en curso» con las unidades y el importe', (t) => {
  const c = montarPieza(t);
  const franja = c.shadowRoot.querySelector('.pago-en-curso');
  assert.equal(franja.hidden, true);
  lanzarEvento(EVENTO_CHECKOUT_INICIADO, CHECKOUT_EJEMPLO);
  assert.equal(franja.hidden, false);
  assert.match(franja.textContent, /Pago en curso/);
  assert.match(franja.textContent, /2 artículos/);
  assert.match(franja.textContent, /39,98/);
});

test('con un pago en curso, todos los botones «Añadir» quedan en pausa', (t) => {
  const c = montarPieza(t);
  assert.ok(botonesAnadirTarjetas(c).length > 0);
  assert.ok(botonesAnadirTarjetas(c).every((b) => !b.disabled));
  lanzarEvento(EVENTO_CHECKOUT_INICIADO, CHECKOUT_EJEMPLO);
  assert.ok(botonesAnadirTarjetas(c).every((b) => b.disabled));
});

test('con un pago en curso no se emite anadir-al-carrito@1 ni @2 (evita duplicados)', (t) => {
  const c = montarPieza(t);
  let emitidos = 0;
  const contar = () => { emitidos += 1; };
  window.addEventListener(EVENTO_ANADIR_AL_CARRITO, contar);
  window.addEventListener(EVENTO_ANADIR_AL_CARRITO_V2, contar);
  t.after(() => {
    window.removeEventListener(EVENTO_ANADIR_AL_CARRITO, contar);
    window.removeEventListener(EVENTO_ANADIR_AL_CARRITO_V2, contar);
  });
  const producto = c.estado.listaProductos[0];
  lanzarEvento(EVENTO_CHECKOUT_INICIADO, CHECKOUT_EJEMPLO);
  c.anadirAlCarrito(producto);
  assert.equal(emitidos, 0);
});

test('«Seguir comprando» quita el aviso, avisa a Compra y se vuelve a poder añadir', (t) => {
  const c = montarPieza(t);
  let emitidos = 0;
  let seguirEmitido = 0;
  const contar = () => { emitidos += 1; };
  const contarSeguir = () => { seguirEmitido += 1; };
  window.addEventListener(EVENTO_ANADIR_AL_CARRITO_V2, contar);
  window.addEventListener('ucjc:interno:seguir-comprando', contarSeguir);
  t.after(() => {
    window.removeEventListener(EVENTO_ANADIR_AL_CARRITO_V2, contar);
    window.removeEventListener('ucjc:interno:seguir-comprando', contarSeguir);
  });
  lanzarEvento(EVENTO_CHECKOUT_INICIADO, CHECKOUT_EJEMPLO);
  c.shadowRoot.querySelector('[data-accion="seguir-comprando"]').click();
  assert.equal(c.shadowRoot.querySelector('.pago-en-curso').hidden, true);
  assert.equal(seguirEmitido, 1);
  assert.ok(botonesAnadirTarjetas(c).every((b) => !b.disabled));
  botonesAnadirTarjetas(c)[0].click();
  assert.equal(emitidos, 1);
});

test('al recibir ucjc:interno:volver-al-carrito desde Compra se quita «Pago en curso» y se reactivan los botones', (t) => {
  const c = montarPieza(t);
  lanzarEvento(EVENTO_CHECKOUT_INICIADO, CHECKOUT_EJEMPLO);
  assert.equal(c.shadowRoot.querySelector('.pago-en-curso').hidden, false);
  assert.ok(botonesAnadirTarjetas(c).every((b) => b.disabled));

  lanzarEvento('ucjc:interno:volver-al-carrito');

  assert.equal(c.estado.pagoEnCurso, null);
  assert.equal(c.shadowRoot.querySelector('.pago-en-curso').hidden, true);
  assert.ok(botonesAnadirTarjetas(c).every((b) => !b.disabled));
});

test('al confirmar el pedido (pedido-confirmado@2) se quita «Pago en curso» y se vuelve a poder añadir', (t) => {
  const c = montarPieza(t);
  lanzarEvento(EVENTO_CHECKOUT_INICIADO, CHECKOUT_EJEMPLO);
  assert.equal(c.shadowRoot.querySelector('.pago-en-curso').hidden, false);
  assert.ok(botonesAnadirTarjetas(c).every((b) => b.disabled));

  lanzarEvento(EVENTO_PEDIDO_CONFIRMADO, {
    pedidoId: 'PED-2026-500',
    usuarioId: 'u-demo',
    creadoEn: '2026-12-12T10:00:00.000Z',
    moneda: 'EUR',
    total: 39.98,
    lineas: [{ productoId: 'prod-101', nombre: 'Camiseta Técnica UCJC', precio: 19.99, cantidad: 2 }],
  });

  assert.equal(c.estado.pagoEnCurso, null);
  assert.equal(c.shadowRoot.querySelector('.pago-en-curso').hidden, true);
  assert.ok(botonesAnadirTarjetas(c).every((b) => !b.disabled));
});

test('el importe del pago se escribe en la moneda que manda Compra', (t) => {
  const c = montarPieza(t);
  lanzarEvento(EVENTO_CHECKOUT_INICIADO, { ...CHECKOUT_EJEMPLO, totalLineas: 1, totalImporte: 22.01, moneda: 'USD' });
  const texto = c.shadowRoot.querySelector('.pago-en-curso').textContent;
  assert.match(texto, /1 artículo /);
  assert.match(texto, /22,01/);
  assert.match(texto, /US\$|\$/);
});

test('un checkout que no cumple el contrato se ignora y se avisa por consola', (t) => {
  const c = montarPieza(t);
  const malos = [
    { ...CHECKOUT_EJEMPLO, totalLineas: 0 },
    { ...CHECKOUT_EJEMPLO, moneda: 'JPY' },
    { ...CHECKOUT_EJEMPLO, totalImporte: 'mucho' },
    { totalLineas: 2, totalImporte: 39.98, moneda: 'EUR' },
  ];
  malos.forEach((d) => lanzarEvento(EVENTO_CHECKOUT_INICIADO, d));
  assert.equal(c.shadowRoot.querySelector('.pago-en-curso').hidden, true);
  assert.equal(console.warn.mock.calls.filter((l) => l.arguments[1] === EVENTO_CHECKOUT_INICIADO).length, 4);
});

test('el checkout recibido aparece en consola como [evento ucjc]', (t) => {
  montarPieza(t);
  lanzarEvento(EVENTO_CHECKOUT_INICIADO, CHECKOUT_EJEMPLO);
  const linea = console.log.mock.calls.find((l) => l.arguments[1] === EVENTO_CHECKOUT_INICIADO);
  assert.ok(linea);
  assert.deepEqual(linea.arguments, ['[evento ucjc]', EVENTO_CHECKOUT_INICIADO, CHECKOUT_EJEMPLO]);
});

test('con la ficha abierta, su «Añadir al carrito» también se pausa', (t) => {
  const c = montarPieza(t);
  c.shadowRoot.querySelector('.rejilla [data-accion="ver"]').click();
  const boton = () => c.shadowRoot.querySelector('[data-accion="anadir-modal"]');
  assert.equal(boton().disabled, false);
  lanzarEvento(EVENTO_CHECKOUT_INICIADO, CHECKOUT_EJEMPLO);
  assert.equal(boton().disabled, true);
});

test('el aviso de pago se traduce al inglés con las preferencias', (t) => {
  const c = montarPieza(t);
  lanzarEvento(EVENTO_CHECKOUT_INICIADO, CHECKOUT_EJEMPLO);
  lanzarEvento(EVENTO_PREFERENCIAS, { idioma: 'en', densidad: 'comoda', momento: '2026-12-09T16:20:00+01:00' });
  const franja = c.shadowRoot.querySelector('.pago-en-curso');
  assert.match(franja.textContent, /Payment in progress/);
  assert.match(franja.textContent, /2 items/);
  assert.equal(franja.querySelector('button').textContent, 'Keep shopping');
});

test('al quitar la pieza deja de escuchar checkout-iniciado@1', (t) => {
  const c = montarPieza(t);
  c.remove();
  lanzarEvento(EVENTO_CHECKOUT_INICIADO, CHECKOUT_EJEMPLO);
  assert.equal(c.estado.pagoEnCurso, null);
});

test('abrir la ficha emite seleccion-cambiada@1 y cerrarla la emite con null', (t) => {
  const c = montarPieza(t);
  const recibidos = [];
  const guardar = (e) => recibidos.push(e.detail);
  window.addEventListener(EVENTO_SELECCION_CAMBIADA, guardar);
  t.after(() => window.removeEventListener(EVENTO_SELECCION_CAMBIADA, guardar));
  const producto = c.estado.listaProductos[0];
  c.shadowRoot.querySelector(`.rejilla [data-accion="ver"][data-id="${producto.id}"]`).click();
  c.shadowRoot.querySelector('.modal-contenido [data-accion="cerrar"]').click();
  assert.equal(recibidos.length, 2);
  assert.deepEqual(
    { productoId: recibidos[0].productoId, nombre: recibidos[0].nombre, precio: recibidos[0].precio },
    { productoId: producto.id, nombre: producto.nombre, precio: producto.precioEUR },
  );
  assert.deepEqual(
    { productoId: recibidos[1].productoId, nombre: recibidos[1].nombre, precio: recibidos[1].precio },
    { productoId: null, nombre: null, precio: null },
  );
});

test('pulsar USD emite moneda-cambiada@1 con USD', (t) => {
  const c = montarPieza(t);
  const recibidos = [];
  const guardar = (e) => recibidos.push(e.detail.moneda);
  window.addEventListener(EVENTO_MONEDA_CAMBIADA, guardar);
  t.after(() => window.removeEventListener(EVENTO_MONEDA_CAMBIADA, guardar));
  c.shadowRoot.querySelector('.selector-moneda [data-moneda="USD"]').click();
  assert.equal(recibidos.at(-1), 'USD');
  assert.equal(c.estado.moneda, 'USD');
});

test('el botón de Black Friday activa la campaña y lo anuncia con campana-cambiada@1', (t) => {
  const c = montarPieza(t);
  const recibidos = [];
  const guardar = (e) => recibidos.push(e.detail);
  window.addEventListener(EVENTO_CAMPANA_CAMBIADA, guardar);
  t.after(() => window.removeEventListener(EVENTO_CAMPANA_CAMBIADA, guardar));
  c.shadowRoot.querySelector('.boton-black-friday').click();
  assert.equal(c.estado.modoBlackFriday, true);
  assert.equal(recibidos.at(-1).activa, true);
  assert.equal(recibidos.at(-1).codigo, 'black-friday-2026');
});

// ---------- Resto de la pieza: catálogo, filtros, precios, sesión y administración ----------

const contador = (c) => c.shadowRoot.querySelector('.contador').textContent;
const nombresTarjetas = (c) => [...c.shadowRoot.querySelectorAll('.tarjeta h4')].map((h) => h.textContent);
function buscar(c, texto) {
  const form = c.shadowRoot.querySelector('.barra-busqueda');
  form.elements.q.value = texto;
  form.dispatchEvent(new window.Event('submit', { cancelable: true }));
}

test('exporta los metadatos que pide el shell', async () => {
  const modulo = await import('../src/main.js');
  assert.deepEqual(modulo.default, { nombre: 'descubrimiento', version: paquete.version });
});

test('el catálogo arranca con los 8 productos', (t) => {
  const c = montarPieza(t);
  assert.equal(contador(c), '8 productos');
  assert.equal(c.shadowRoot.querySelectorAll('.tarjeta').length, 8);
});

test('la búsqueda filtra por nombre en español y en inglés', (t) => {
  const c = montarPieza(t);
  buscar(c, 'camiseta');
  assert.equal(contador(c), '1 producto');
  assert.deepEqual(nombresTarjetas(c), ['Camiseta Técnica UCJC']);
  buscar(c, 'hoodie');
  assert.deepEqual(nombresTarjetas(c), ['Sudadera con capucha']);
});

test('una búsqueda sin resultados muestra el mensaje de catálogo vacío', (t) => {
  const c = montarPieza(t);
  buscar(c, 'zzzz');
  assert.equal(c.shadowRoot.querySelector('.vacio').textContent, 'No hay productos con estos filtros.');
});

test('la navegación por categorías filtra el catálogo', (t) => {
  const c = montarPieza(t);
  c.shadowRoot.querySelector('.navegacion [data-categoria="regalos"]').click();
  assert.deepEqual(nombresTarjetas(c).sort(), ['Llavero metálico', 'Taza de graduación']);
  assert.equal(c.shadowRoot.querySelector('input[name="categoria"][value="regalos"]').checked, true);
});

test('el filtro de talla deja solo los productos con esa talla', (t) => {
  const c = montarPieza(t);
  const xs = c.shadowRoot.querySelector('.tallas [data-talla="XS"]');
  xs.click();
  assert.equal(xs.getAttribute('aria-pressed'), 'true');
  assert.deepEqual(nombresTarjetas(c), ['Sudadera con capucha']);
});

test('el precio máximo oculta lo que cuesta más', (t) => {
  const c = montarPieza(t);
  const rango = c.shadowRoot.querySelector('input[name="precio"]');
  rango.value = '10';
  rango.dispatchEvent(new window.Event('input'));
  assert.deepEqual(nombresTarjetas(c).sort(), ['Cuaderno A4', 'Llavero metálico', 'Taza de graduación']);
});

test('ordenar por precio de menor a mayor', (t) => {
  const c = montarPieza(t);
  const orden = c.shadowRoot.querySelector('select[name="orden"]');
  orden.value = 'precio-asc';
  orden.dispatchEvent(new window.Event('change'));
  const nombres = nombresTarjetas(c);
  assert.equal(nombres[0], 'Cuaderno A4');
  assert.equal(nombres.at(-1), 'Equipación oficial fútbol');
});

test('«Limpiar filtros» vuelve a mostrar todo el catálogo', (t) => {
  const c = montarPieza(t);
  c.shadowRoot.querySelector('.navegacion [data-categoria="regalos"]').click();
  buscar(c, 'taza');
  assert.equal(contador(c), '1 producto');
  c.shadowRoot.querySelector('.limpiar').click();
  assert.equal(contador(c), '8 productos');
  assert.equal(c.shadowRoot.querySelector('input[name="q"]').value, '');
});

test('con Black Friday las tarjetas muestran el precio anterior y el descuento', (t) => {
  const c = montarPieza(t);
  c.shadowRoot.querySelector('.boton-black-friday').click();
  const primera = c.shadowRoot.querySelector('.tarjeta');
  assert.ok(primera.querySelector('.precio-anterior'));
  assert.equal(primera.querySelector('.descuento-bf').textContent, '-20%');
  assert.match(primera.querySelector('.precio-rebajado').textContent, /15,99/);
});

test('con Black Friday, anadir-al-carrito@1 lleva el precio rebajado en euros y @2 en la moneda activa', (t) => {
  const c = montarPieza(t);
  let detalleV1 = null;
  let detalleV2 = null;
  const guardarV1 = (e) => { detalleV1 = e.detail; };
  const guardarV2 = (e) => { detalleV2 = e.detail; };
  window.addEventListener(EVENTO_ANADIR_AL_CARRITO, guardarV1);
  window.addEventListener(EVENTO_ANADIR_AL_CARRITO_V2, guardarV2);
  t.after(() => {
    window.removeEventListener(EVENTO_ANADIR_AL_CARRITO, guardarV1);
    window.removeEventListener(EVENTO_ANADIR_AL_CARRITO_V2, guardarV2);
  });
  c.shadowRoot.querySelector('.boton-black-friday').click();
  c.shadowRoot.querySelector('.rejilla [data-accion="anadir"][data-id="prod-101"]').click();
  assert.deepEqual(detalleV1, { productoId: 'prod-101', nombre: 'Camiseta Técnica UCJC', precio: 15.99, cantidad: 1 });
  assert.deepEqual(detalleV2, { productoId: 'prod-101', nombre: 'Camiseta Técnica UCJC', precio: 15.99, cantidad: 1, moneda: 'EUR' });
});

test('en dólares las tarjetas se ven en $, @1 sigue en euros y @2 lleva el precio en dólares', (t) => {
  const c = montarPieza(t);
  let detalleV1 = null;
  let detalleV2 = null;
  const guardarV1 = (e) => { detalleV1 = e.detail; };
  const guardarV2 = (e) => { detalleV2 = e.detail; };
  window.addEventListener(EVENTO_ANADIR_AL_CARRITO, guardarV1);
  window.addEventListener(EVENTO_ANADIR_AL_CARRITO_V2, guardarV2);
  t.after(() => {
    window.removeEventListener(EVENTO_ANADIR_AL_CARRITO, guardarV1);
    window.removeEventListener(EVENTO_ANADIR_AL_CARRITO_V2, guardarV2);
  });
  c.shadowRoot.querySelector('.selector-moneda [data-moneda="USD"]').click();
  assert.match(c.shadowRoot.querySelector('.tarjeta .precio').textContent, /\$/);
  c.shadowRoot.querySelector('.rejilla [data-accion="anadir"][data-id="prod-101"]').click();
  assert.equal(detalleV1.precio, 19.99);
  assert.deepEqual(detalleV2, {
    productoId: 'prod-101',
    nombre: 'Camiseta Técnica UCJC',
    precio: 21.99,
    cantidad: 1,
    moneda: 'USD',
  });
});

test('«Añadir al carrito» desde la ficha emite anadir-al-carrito@1 y @2 y muestra el aviso', (t) => {
  const c = montarPieza(t);
  let detalle = null;
  const guardar = (e) => { detalle = e.detail; };
  window.addEventListener(EVENTO_ANADIR_AL_CARRITO_V2, guardar);
  t.after(() => window.removeEventListener(EVENTO_ANADIR_AL_CARRITO_V2, guardar));
  c.shadowRoot.querySelector('.rejilla [data-accion="ver"][data-id="prod-107"]').click();
  c.shadowRoot.querySelector('[data-accion="anadir-modal"]').click();
  assert.deepEqual(detalle, {
    productoId: 'prod-107',
    nombre: 'Taza de graduación',
    precio: 9.95,
    cantidad: 1,
    moneda: 'EUR',
  });
  assert.match(c.shadowRoot.querySelector('.aviso').textContent, /Producto añadido: Taza de graduación/);
});

test('la sesión se refleja en la cabecera y al cerrarla vuelve «Invitado»', (t) => {
  const c = montarPieza(t);
  const hueco = () => c.shadowRoot.querySelector('.lateral-izq .hueco').textContent;
  assert.equal(hueco(), 'Invitado');
  lanzarEvento(EVENTO_SESION_CAMBIADA, { autenticado: true, usuario: { id: 'u-1', email: 'ana@alumno.ucjc.edu', nombre: 'Ana' } });
  assert.equal(hueco(), '👤 Ana');
  assert.equal(c.shadowRoot.querySelector('.btn-editar'), null);
  lanzarEvento(EVENTO_SESION_CAMBIADA, { autenticado: false, usuario: null });
  assert.equal(hueco(), 'Invitado');
});

test('un administrador ve «Editar» y «Eliminar» en cada tarjeta', (t) => {
  const c = montarPieza(t);
  lanzarEvento(EVENTO_SESION_CAMBIADA, { autenticado: true, usuario: { id: 'u-a', email: 'admin@ucjc.edu', nombre: 'Admin' } });
  assert.equal(c.shadowRoot.querySelectorAll('.btn-editar').length, 8);
  assert.equal(c.shadowRoot.querySelectorAll('.btn-eliminar').length, 8);
});

test('eliminar un producto pide confirmación y solo lo quita si se acepta', (t) => {
  const c = montarPieza(t);
  lanzarEvento(EVENTO_SESION_CAMBIADA, { autenticado: true, usuario: { id: 'u-a', email: 'admin@ucjc.edu', nombre: 'Admin' } });
  const confirmar = t.mock.method(window, 'confirm', () => false);
  c.shadowRoot.querySelector('.btn-eliminar[data-id="prod-108"]').click();
  assert.equal(contador(c), '8 productos');
  confirmar.mock.mockImplementation(() => true);
  c.shadowRoot.querySelector('.btn-eliminar[data-id="prod-108"]').click();
  assert.equal(contador(c), '7 productos');
  assert.match(c.shadowRoot.querySelector('.aviso').textContent, /Producto eliminado: Llavero metálico/);
});

// ---------- Contrato ucjc:datos:lista-pedidos-cambiada@1 y @2 ----------

const PEDIDOS_EJEMPLO = {
  usuarioId: 'u-123',
  totalPedidos: 3,
  ultimoPedidoId: 'PED-2026-1101',
  momento: '2026-12-09T16:25:00+01:00',
};

test('lista-pedidos-cambiada@1 muestra el resumen de pedidos sincronizados', (t) => {
  const c = montarPieza(t);
  const franja = c.shadowRoot.querySelector('.lista-pedidos');

  assert.ok(franja, 'Debe existir la franja de pedidos');
  assert.equal(franja.hidden, true);

  lanzarEvento(EVENTO_LISTA_PEDIDOS_CAMBIADA, PEDIDOS_EJEMPLO);

  assert.equal(franja.hidden, false);
  assert.match(franja.textContent, /Pedidos sincronizados/);
  assert.match(franja.textContent, /3/);
  assert.match(franja.textContent, /PED-2026-1101/);
  assert.deepEqual(c.estado.listaPedidos, PEDIDOS_EJEMPLO);
});

test('lista-pedidos-cambiada@2 actualiza por causa/revision e ignora ecos atrasados', (t) => {
  const c = montarPieza(t);
  const franja = c.shadowRoot.querySelector('.lista-pedidos');

  lanzarEvento(EVENTO_LISTA_PEDIDOS_CAMBIADA_V2, {
    usuarioId: 'u-123',
    totalPedidos: 4,
    ultimoPedidoId: 'PED-2026-1400',
    momento: '2026-12-14T16:00:00+01:00',
    causa: 'pedido',
    revision: 3,
  });

  assert.equal(franja.hidden, false);
  assert.match(franja.textContent, /4/);
  assert.match(franja.textContent, /PED-2026-1400/);

  // Eco viejo (revision <= 3) se ignora
  lanzarEvento(EVENTO_LISTA_PEDIDOS_CAMBIADA_V2, {
    usuarioId: 'u-123',
    totalPedidos: 1,
    ultimoPedidoId: 'PED-VIEJO',
    momento: '2026-12-14T15:59:00+01:00',
    causa: 'carga',
    revision: 2,
  });
  assert.match(franja.textContent, /4/);

  // Logout con causa: "logout" y revision propia para null
  lanzarEvento(EVENTO_LISTA_PEDIDOS_CAMBIADA_V2, {
    usuarioId: null,
    totalPedidos: 0,
    ultimoPedidoId: null,
    momento: '2026-12-14T16:01:00+01:00',
    causa: 'logout',
    revision: 1,
  });
  assert.match(franja.textContent, /Sesión cerrada/);
});

test('lista-pedidos-cambiada@1 muestra correctamente el estado después del logout', (t) => {
  const c = montarPieza(t);
  const franja = c.shadowRoot.querySelector('.lista-pedidos');

  lanzarEvento(EVENTO_LISTA_PEDIDOS_CAMBIADA, PEDIDOS_EJEMPLO);
  assert.equal(franja.hidden, false);

  lanzarEvento(EVENTO_LISTA_PEDIDOS_CAMBIADA, {
    usuarioId: null,
    totalPedidos: 0,
    ultimoPedidoId: null,
    momento: '2026-12-09T16:26:00+01:00',
  });

  assert.equal(franja.hidden, false);
  assert.match(franja.textContent, /Sesión cerrada/);
  assert.match(franja.textContent, /lista de pedidos está vacía/);
  assert.equal(c.estado.listaPedidos.usuarioId, null);
  assert.equal(c.estado.listaPedidos.totalPedidos, 0);
});

test('lista-pedidos-cambiada@1 contempla usuarios sin pedidos', (t) => {
  const c = montarPieza(t);

  lanzarEvento(EVENTO_LISTA_PEDIDOS_CAMBIADA, {
    usuarioId: 'u-456',
    totalPedidos: 0,
    ultimoPedidoId: null,
    momento: '2026-12-09T16:27:00+01:00',
  });

  const franja = c.shadowRoot.querySelector('.lista-pedidos');
  assert.equal(franja.hidden, false);
  assert.match(franja.textContent, /Todavía no tienes pedidos/);
});

test('lista-pedidos-cambiada@1 y @2 ignoran los datos que no cumplen el contrato', (t) => {
  const c = montarPieza(t);
  const malos = [
    null,
    {},
    { ...PEDIDOS_EJEMPLO, usuarioId: 123 },
    { ...PEDIDOS_EJEMPLO, totalPedidos: -1 },
    { ...PEDIDOS_EJEMPLO, totalPedidos: '3' },
    { ...PEDIDOS_EJEMPLO, totalPedidos: NaN },
    { ...PEDIDOS_EJEMPLO, ultimoPedidoId: 123 },
    { ...PEDIDOS_EJEMPLO, momento: undefined },
    { ...PEDIDOS_EJEMPLO, momento: 'fecha incorrecta' },
  ];

  for (const detail of malos) {
    lanzarEvento(EVENTO_LISTA_PEDIDOS_CAMBIADA, detail);
  }

  lanzarEvento(EVENTO_LISTA_PEDIDOS_CAMBIADA_V2, {
    ...PEDIDOS_EJEMPLO,
    causa: 'inventada',
    revision: 0,
  });

  assert.equal(c.shadowRoot.querySelector('.lista-pedidos').hidden, true);
  assert.equal(c.estado.listaPedidos, null);
});

test('la franja de pedidos se traduce al inglés al cambiar las preferencias', (t) => {
  const c = montarPieza(t);

  lanzarEvento(EVENTO_LISTA_PEDIDOS_CAMBIADA, PEDIDOS_EJEMPLO);
  preferencias('en', 'comoda');

  const franja = c.shadowRoot.querySelector('.lista-pedidos');

  assert.match(franja.textContent, /Synchronized orders/);
  assert.match(franja.textContent, /Latest order/);
  assert.match(franja.textContent, /PED-2026-1101/);

  preferencias('es', 'comoda');

  assert.match(franja.textContent, /Pedidos sincronizados/);
  assert.match(franja.textContent, /Último pedido/);
});

test('al desmontar el componente deja de escuchar lista-pedidos-cambiada@1 y @2', (t) => {
  const c = montarPieza(t);

  c.remove();

  lanzarEvento(EVENTO_LISTA_PEDIDOS_CAMBIADA, PEDIDOS_EJEMPLO);
  lanzarEvento(EVENTO_LISTA_PEDIDOS_CAMBIADA_V2, {
    ...PEDIDOS_EJEMPLO,
    causa: 'pedido',
    revision: 1,
  });

  assert.equal(c.estado.listaPedidos, null);
});

// ---------- Contrato ucjc:compra:carrito-cambiado@1 y @2 ----------

const CARRITO_EJEMPLO = {
  lineas: [
    {
      productoId: 'prod-101',
      nombre: 'Camiseta Técnica UCJC',
      precio: 19.99,
      cantidad: 2,
    },
  ],
  totalLineas: 2,
  momento: '2026-12-09T16:00:00+01:00',
};

test('carrito-cambiado@1 y @2 marcan en tarjeta y ficha los productos que ya están en el carrito', (t) => {
  const c = montarPieza(t);

  lanzarEvento(EVENTO_CARRITO_CAMBIADO_V2, { ...CARRITO_EJEMPLO, moneda: 'EUR' });

  const tarjeta101 = c.shadowRoot.querySelector('[data-id="prod-101"]').closest('.tarjeta');
  const tarjeta102 = c.shadowRoot.querySelector('[data-id="prod-102"]').closest('.tarjeta');
  assert.match(tarjeta101.querySelector('.badge-carrito').textContent, /En el carrito \(2\)/);
  assert.equal(tarjeta102.querySelector('.badge-carrito'), null);

  tarjeta101.querySelector('[data-accion="ver"]').click();
  assert.match(c.shadowRoot.querySelector('.estado-carrito-modal').textContent, /Ya está en tu carrito \(2\)/);
});

test('carrito-cambiado@2 se traduce al inglés y limpia los badges al vaciar el carrito', (t) => {
  const c = montarPieza(t);

  lanzarEvento(EVENTO_CARRITO_CAMBIADO_V2, { ...CARRITO_EJEMPLO, moneda: 'USD' });
  preferencias('en', 'comoda');

  const tarjeta101 = c.shadowRoot.querySelector('[data-id="prod-101"]').closest('.tarjeta');
  assert.match(tarjeta101.querySelector('.badge-carrito').textContent, /In cart \(2\)/);

  lanzarEvento(EVENTO_CARRITO_CAMBIADO_V2, {
    lineas: [],
    totalLineas: 0,
    moneda: 'USD',
    momento: '2026-12-14T16:05:00+01:00',
  });

  assert.equal(c.shadowRoot.querySelectorAll('.badge-carrito').length, 0);
  assert.equal(c.estado.carritoLineas.size, 0);
});

test('carrito-cambiado@1 y @2 ignoran payloads inválidos y avisan por consola', (t) => {
  const c = montarPieza(t);
  const malos = [
    null,
    {},
    { ...CARRITO_EJEMPLO, lineas: 'no-es-lista' },
    { ...CARRITO_EJEMPLO, totalLineas: -1 },
    { ...CARRITO_EJEMPLO, momento: 'fecha-invalida' },
    { ...CARRITO_EJEMPLO, lineas: [{ productoId: 'prod-101', nombre: 'X', precio: 10, cantidad: 0 }] },
  ];

  for (const detail of malos) {
    lanzarEvento(EVENTO_CARRITO_CAMBIADO, detail);
  }
  lanzarEvento(EVENTO_CARRITO_CAMBIADO_V2, { ...CARRITO_EJEMPLO, moneda: 'JPY' });

  assert.equal(c.estado.carritoLineas.size, 0);
  assert.equal(
    console.warn.mock.calls.filter((l) => l.arguments[1] === EVENTO_CARRITO_CAMBIADO).length,
    malos.length
  );
  assert.equal(
    console.warn.mock.calls.filter((l) => l.arguments[1] === EVENTO_CARRITO_CAMBIADO_V2).length,
    1
  );
});

test('al desmontar el componente deja de escuchar carrito-cambiado@1 y @2', (t) => {
  const c = montarPieza(t);
  c.remove();
  lanzarEvento(EVENTO_CARRITO_CAMBIADO, CARRITO_EJEMPLO);
  lanzarEvento(EVENTO_CARRITO_CAMBIADO_V2, { ...CARRITO_EJEMPLO, moneda: 'EUR' });
  assert.equal(c.estado.carritoLineas.size, 0);
});

// ---------- Cobertura extra de seleccion-cambiada@1 ----------

test('activar Black Friday con la ficha abierta vuelve a emitir seleccion-cambiada@1 con el precio rebajado', (t) => {
  const c = montarPieza(t);
  const recibidos = [];
  const guardar = (e) => recibidos.push(e.detail);
  window.addEventListener(EVENTO_SELECCION_CAMBIADA, guardar);
  t.after(() => window.removeEventListener(EVENTO_SELECCION_CAMBIADA, guardar));

  c.shadowRoot.querySelector('.rejilla [data-accion="ver"][data-id="prod-101"]').click();
  c.shadowRoot.querySelector('.boton-black-friday').click();

  assert.equal(recibidos.length, 2);
  assert.equal(recibidos[0].precio, 19.99);
  assert.equal(recibidos[1].precio, 15.99);
});

test('abrir edición directa desde la tarjeta y cancelar no emite seleccion-cambiada@1', (t) => {
  const c = montarPieza(t);
  lanzarEvento(EVENTO_SESION_CAMBIADA, { autenticado: true, usuario: { id: 'u-a', email: 'admin@ucjc.edu', nombre: 'Admin' } });
  const recibidos = [];
  const guardar = (e) => recibidos.push(e.detail);
  window.addEventListener(EVENTO_SELECCION_CAMBIADA, guardar);
  t.after(() => window.removeEventListener(EVENTO_SELECCION_CAMBIADA, guardar));

  c.shadowRoot.querySelector('.btn-editar[data-id="prod-101"]').click();
  c.shadowRoot.querySelector('.modal-contenido [data-accion="cerrar"]').click();

  assert.equal(recibidos.length, 0);
});

test('guardar edición desde una ficha abierta cierra el modal y emite seleccion-cambiada@1 con null', (t) => {
  const c = montarPieza(t);
  lanzarEvento(EVENTO_SESION_CAMBIADA, { autenticado: true, usuario: { id: 'u-a', email: 'admin@ucjc.edu', nombre: 'Admin' } });
  const recibidos = [];
  const guardar = (e) => recibidos.push(e.detail);
  window.addEventListener(EVENTO_SELECCION_CAMBIADA, guardar);
  t.after(() => window.removeEventListener(EVENTO_SELECCION_CAMBIADA, guardar));

  c.shadowRoot.querySelector('.rejilla [data-accion="ver"][data-id="prod-101"]').click();
  c.shadowRoot.querySelector('.btn-editar-modal').click();
  c.shadowRoot.querySelector('#form-producto').dispatchEvent(new window.Event('submit', { cancelable: true, bubbles: true }));

  assert.equal(recibidos.length, 2);
  assert.equal(recibidos[0].productoId, 'prod-101');
  assert.deepEqual(
    { productoId: recibidos[1].productoId, nombre: recibidos[1].nombre, precio: recibidos[1].precio },
    { productoId: null, nombre: null, precio: null }
  );
});