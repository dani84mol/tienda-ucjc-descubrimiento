import { CATEGORIAS, TALLAS, PRODUCTOS } from './productos.js';
import paquete from '../package.json' with { type: 'json' };
import { ESTILOS } from './estilos.js';
import {
  EVENTO_PREFERENCIAS,
  PREFERENCIAS_INICIALES,
  traducir,
  validarPreferencias,
} from './preferencias.js';

export const EVENTO_ANADIR_AL_CARRITO = 'ucjc:descubrimiento:anadir-al-carrito@1';
export const EVENTO_ANADIR_AL_CARRITO_V2 = 'ucjc:descubrimiento:anadir-al-carrito@2';
export const EVENTO_CAMPANA_CAMBIADA = 'ucjc:descubrimiento:campana-cambiada@1';
export const EVENTO_MONEDA_CAMBIADA = 'ucjc:descubrimiento:moneda-cambiada@1';
export const EVENTO_SELECCION_CAMBIADA = 'ucjc:descubrimiento:seleccion-cambiada@1';
export const EVENTO_SESION_CAMBIADA = 'ucjc:identidad:sesion-cambiada@1';
export const EVENTO_LISTA_PEDIDOS_CAMBIADA = 'ucjc:datos:lista-pedidos-cambiada@1';
export const EVENTO_LISTA_PEDIDOS_CAMBIADA_V2 = 'ucjc:datos:lista-pedidos-cambiada@2';
export const EVENTO_CHECKOUT_INICIADO = 'ucjc:compra:checkout-iniciado@1';
export const EVENTO_CARRITO_CAMBIADO = 'ucjc:compra:carrito-cambiado@1';
export const EVENTO_CARRITO_CAMBIADO_V2 = 'ucjc:compra:carrito-cambiado@2';
export const EVENTO_PEDIDO_CONFIRMADO = 'ucjc:compra:pedido-confirmado@2';

const MONEDAS_VALIDAS = ['EUR', 'USD', 'GBP'];
const CAUSAS_LISTA_PEDIDOS = new Set(['carga', 'pedido', 'logout', 'login']);

const PRECIO_MAXIMO = { EUR: 60, USD: 70, GBP: 50 };
const TASA_USD = 1.1014;
const TASA_GBP = 0.8345;

class UcjcDescubrimiento extends HTMLElement {
  #quitar = [];
  #avisoActivo = null;
  #revisionesLista = new Map();

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.estado = this.estadoInicial();
  }

  estadoInicial() {
    return {
      idioma: PREFERENCIAS_INICIALES.idioma,
      densidad: PREFERENCIAS_INICIALES.densidad,
      busqueda: '',
      categoria: 'todo',
      precioMax: PRECIO_MAXIMO.EUR,
      moneda: 'EUR',
      modoBlackFriday: false,
      tallas: [],
      orden: 'relevancia',
      productoSeleccionado: null,
      usuarioActivo: null,
      esAdmin: false,
      pagoEnCurso: null, // { totalLineas, totalImporte, moneda } mientras Compra tiene un pago abierto
      listaPedidos: null, // Último estado recibido desde Datos
      carritoLineas: new Map(), // Map<productoId, cantidad> según carrito-cambiado@1 / @2
      listaProductos: PRODUCTOS.map((p) => ({ ...p, tallas: [...p.tallas] })),
    };
  }

  emitirEvento(nombre, detail) {
    console.log('[evento ucjc]', nombre, detail);
    if (window.ucjcCampus?.version === '1' && typeof window.ucjcCampus.emitir === 'function') {
      window.ucjcCampus.emitir(nombre, detail);
    } else {
      window.dispatchEvent(new CustomEvent(nombre, { detail }));
    }
  }

  escucharEvento(nombre, manejador) {
    if (window.ucjcCampus?.version === '1' && typeof window.ucjcCampus.escuchar === 'function') {
      return window.ucjcCampus.escuchar(nombre, manejador);
    }
    window.addEventListener(nombre, manejador);
    return () => window.removeEventListener(nombre, manejador);
  }

  #onPreferencias = (e) => {
    const preferencias = validarPreferencias(e.detail);

    if (!preferencias) {
      console.warn('[evento ucjc]', EVENTO_PREFERENCIAS, 'Preferencias incorrectas', e.detail);
      return;
    }

    console.log('[evento ucjc]', EVENTO_PREFERENCIAS, e.detail);
    const cambiaIdioma = this.estado.idioma !== preferencias.idioma;
    Object.assign(this.estado, preferencias);
    this.setAttribute('data-densidad', preferencias.densidad);
    if (cambiaIdioma) this.actualizarIdioma();
  };

  nombreVisible(producto) {
    return this.estado.idioma === 'en' ? producto.nombreEN ?? producto.nombre : producto.nombre;
  }

  t(clave) {
    return traducir(this.estado.idioma, clave);
  }

  #onSesion = (e) => {
    const d = e.detail || {};
    const u = d.autenticado === true && d.usuario && d.usuario.id != null ? d.usuario : null;
    this.estado.usuarioActivo = u;
    this.estado.esAdmin = Boolean(u?.email?.includes('admin'));
    this.actualizarBarraAdmin();
    this.pintarProductos();
  };

  // ---------- Escucha: checkout-iniciado@1 ----------
  #onCheckout = (e) => {
    const d = e.detail || {};
    const valido = Number.isInteger(d.totalLineas) && d.totalLineas >= 1 &&
      Number.isFinite(d.totalImporte) && d.totalImporte >= 0 &&
      MONEDAS_VALIDAS.includes(d.moneda) &&
      typeof d.momento === 'string' && !Number.isNaN(Date.parse(d.momento));
    if (!valido) {
      console.warn('[evento ucjc]', EVENTO_CHECKOUT_INICIADO, 'Datos que no cumplen el contrato; se ignora', d);
      return;
    }
    console.log('[evento ucjc]', EVENTO_CHECKOUT_INICIADO, d);
    this.estado.pagoEnCurso = { totalLineas: d.totalLineas, totalImporte: d.totalImporte, moneda: d.moneda };
    this.pintarPago();
    this.pintarProductos();
    this.actualizarModal();
  };

  // ---------- Escucha: pedido-confirmado@2 ----------
  #onPedidoConfirmado = (e) => {
    const d = e.detail || {};
    const valido =
      typeof d.pedidoId === 'string' &&
      d.pedidoId.length > 0 &&
      typeof d.usuarioId === 'string' &&
      d.usuarioId.length > 0 &&
      typeof d.creadoEn === 'string' &&
      !Number.isNaN(Date.parse(d.creadoEn)) &&
      MONEDAS_VALIDAS.includes(d.moneda) &&
      typeof d.total === 'number' &&
      Number.isFinite(d.total) &&
      Array.isArray(d.lineas);

    if (!valido) {
      console.warn('[evento ucjc]', EVENTO_PEDIDO_CONFIRMADO, 'Datos que no cumplen el contrato; se ignora', d);
      return;
    }

    console.log('[evento ucjc]', EVENTO_PEDIDO_CONFIRMADO, d);
    if (!this.estado.pagoEnCurso) return;
    this.estado.pagoEnCurso = null;
    this.pintarPago();
    this.pintarProductos();
    this.actualizarModal();
  };

  // ---------- Escucha interna: volver-al-carrito desde Compra ----------
  #onVolverAlCarrito = () => {
    if (!this.estado.pagoEnCurso) return;
    this.estado.pagoEnCurso = null;
    this.pintarPago();
    this.pintarProductos();
    this.actualizarModal();
  };

  // ---------- Escucha: lista-pedidos-cambiada@1 y @2 ----------
  #validarListaPedidos(d, { version2 = false } = {}) {
    if (!d || typeof d !== 'object' || Array.isArray(d)) return false;

    const baseValida =
      (typeof d.usuarioId === 'string' || d.usuarioId === null) &&
      typeof d.totalPedidos === 'number' &&
      Number.isInteger(d.totalPedidos) &&
      d.totalPedidos >= 0 &&
      (typeof d.ultimoPedidoId === 'string' || d.ultimoPedidoId === null) &&
      typeof d.momento === 'string' &&
      !Number.isNaN(Date.parse(d.momento));

    if (!baseValida) return false;
    if (d.totalPedidos === 0 && d.ultimoPedidoId !== null) return false;
    if (d.totalPedidos > 0 && d.ultimoPedidoId === null) return false;
    if (d.usuarioId === null && (d.totalPedidos !== 0 || d.ultimoPedidoId !== null)) return false;

    if (version2) {
      if (!CAUSAS_LISTA_PEDIDOS.has(d.causa)) return false;
      if (!Number.isInteger(d.revision) || d.revision < 1) return false;
    }

    return true;
  }

  #onListaPedidos = (e) => {
    const d = e.detail || {};

    if (!this.#validarListaPedidos(d, { version2: false })) {
      console.warn(
        '[evento ucjc]',
        EVENTO_LISTA_PEDIDOS_CAMBIADA,
        'Datos que no cumplen el contrato; se ignora',
        d
      );
      return;
    }

    console.log('[evento ucjc]', EVENTO_LISTA_PEDIDOS_CAMBIADA, d);

    this.estado.listaPedidos = {
      usuarioId: d.usuarioId,
      totalPedidos: d.totalPedidos,
      ultimoPedidoId: d.ultimoPedidoId,
      momento: d.momento,
    };

    this.pintarListaPedidos();
  };

  #onListaPedidosV2 = (e) => {
    const d = e.detail || {};

    if (!this.#validarListaPedidos(d, { version2: true })) {
      console.warn(
        '[evento ucjc]',
        EVENTO_LISTA_PEDIDOS_CAMBIADA_V2,
        'Datos que no cumplen el contrato; se ignora',
        d
      );
      return;
    }

    const claveRev = d.usuarioId ?? '__null__';
    const revAnterior = this.#revisionesLista.get(claveRev) ?? 0;
    if (d.revision <= revAnterior) return;
    this.#revisionesLista.set(claveRev, d.revision);

    console.log('[evento ucjc]', EVENTO_LISTA_PEDIDOS_CAMBIADA_V2, d);

    this.estado.listaPedidos = {
      usuarioId: d.usuarioId,
      totalPedidos: d.totalPedidos,
      ultimoPedidoId: d.ultimoPedidoId,
      momento: d.momento,
      causa: d.causa,
      revision: d.revision,
    };

    this.pintarListaPedidos();
  };

  // ---------- Escucha: carrito-cambiado@1 y @2 ----------
  #procesarCarrito(d, nombreEvento, { exigirMoneda = false } = {}) {
    const lineasValidas =
      Array.isArray(d.lineas) &&
      d.lineas.every(
        (l) =>
          l &&
          typeof l.productoId === 'string' &&
          l.productoId.length > 0 &&
          typeof l.nombre === 'string' &&
          typeof l.precio === 'number' &&
          Number.isFinite(l.precio) &&
          Number.isInteger(l.cantidad) &&
          l.cantidad >= 1
      );

    const valido =
      lineasValidas &&
      Number.isInteger(d.totalLineas) &&
      d.totalLineas >= 0 &&
      (!exigirMoneda || MONEDAS_VALIDAS.includes(d.moneda)) &&
      typeof d.momento === 'string' &&
      !Number.isNaN(Date.parse(d.momento));

    if (!valido) {
      console.warn(
        '[evento ucjc]',
        nombreEvento,
        'Datos que no cumplen el contrato; se ignora',
        d
      );
      return;
    }

    console.log('[evento ucjc]', nombreEvento, d);

    const mapa = new Map();
    for (const linea of d.lineas) {
      mapa.set(linea.productoId, (mapa.get(linea.productoId) ?? 0) + linea.cantidad);
    }
    this.estado.carritoLineas = mapa;

    if (d.totalLineas === 0 && this.estado.pagoEnCurso) {
      this.estado.pagoEnCurso = null;
      this.pintarPago();
    }

    this.pintarProductos();
    this.actualizarModal();
  }

  #onCarrito = (e) => {
    this.#procesarCarrito(e.detail || {}, EVENTO_CARRITO_CAMBIADO, { exigirMoneda: false });
  };

  #onCarritoV2 = (e) => {
    this.#procesarCarrito(e.detail || {}, EVENTO_CARRITO_CAMBIADO_V2, { exigirMoneda: true });
  };

  seguirComprando() {
    this.estado.pagoEnCurso = null;
    this.pintarPago();
    this.pintarProductos();
    this.actualizarModal();
    window.dispatchEvent(new CustomEvent('ucjc:interno:seguir-comprando'));
  }

  pintarPago() {
    const franja = this.shadowRoot.querySelector('.pago-en-curso');
    const pago = this.estado.pagoEnCurso;
    if (!franja) return;
    franja.hidden = !pago;
    if (!pago) {
      franja.innerHTML = '';
      return;
    }
    const importe = new Intl.NumberFormat(this.estado.idioma === 'en' ? 'en-GB' : 'es-ES',
      { style: 'currency', currency: pago.moneda }).format(pago.totalImporte);
    const unidades = `${pago.totalLineas} ${this.t(pago.totalLineas === 1 ? 'artículo' : 'artículos')}`;
    franja.innerHTML = `
      <span>💳 <strong>${this.t('Pago en curso')}</strong>: ${unidades} · ${importe}</span>
      <small>${this.t('«Añadir» está en pausa para no duplicar el pedido.')}</small>
      <button type="button" data-accion="seguir-comprando">${this.t('Seguir comprando')}</button>`;
  }

  pintarListaPedidos() {
    const franja = this.shadowRoot.querySelector('.lista-pedidos');
    const pedidos = this.estado.listaPedidos;

    if (!franja) return;

    franja.hidden = !pedidos;

    if (!pedidos) {
      franja.textContent = '';
      return;
    }

    if (pedidos.usuarioId === null && pedidos.totalPedidos === 0) {
      franja.textContent = `📦 ${this.t('Sesión cerrada. La lista de pedidos está vacía.')}`;
      return;
    }

    if (pedidos.totalPedidos === 0) {
      franja.textContent = `📦 ${this.t('Todavía no tienes pedidos.')}`;
      return;
    }

    const resumen = this.t('Pedidos sincronizados') + `: ${pedidos.totalPedidos}`;

    franja.textContent = pedidos.ultimoPedidoId
      ? `📦 ${resumen} · ${this.t('Último pedido')}: ${pedidos.ultimoPedidoId}`
      : `📦 ${resumen}`;
  }

  precioBaseProducto(producto) {
    if (this.estado.moneda === 'USD') return producto.precioUSD;
    if (this.estado.moneda === 'GBP') {
      return producto.precioGBP ?? Math.floor(Math.round(producto.precioEUR * 100) * TASA_GBP + 1e-9) / 100;
    }
    return producto.precioEUR;
  }

  precioProducto(producto) {
    const base = this.precioBaseProducto(producto);
    if (!this.estado.modoBlackFriday) return base;
    const descuento = Number(producto.descuentoBF) || 0;
    return Math.round(base * (100 - descuento)) / 100;
  }

  precioEnEuros(producto) {
    const base = producto.precioEUR;
    if (!this.estado.modoBlackFriday) return base;
    const descuento = Number(producto.descuentoBF) || 0;
    return Math.round(base * (100 - descuento)) / 100;
  }

  detallePrecio(producto) {
    const actual = this.formatearPrecio(this.precioProducto(producto));
    if (!this.estado.modoBlackFriday || !producto.descuentoBF) {
      return `<span class="precio">${actual}</span>`;
    }
    return `<span class="precio-anterior">${this.formatearPrecio(this.precioBaseProducto(producto))}</span>
      <span class="precio precio-rebajado">${actual}</span>
      <span class="descuento-bf">-${producto.descuentoBF}%</span>`;
  }

  formatearPrecio(precio) {
    return new Intl.NumberFormat(
      this.estado.idioma === 'en' ? 'en-GB' : 'es-ES', { style: 'currency', currency: this.estado.moneda }).format(precio);
  }

  notificarCampana() {
    this.emitirEvento(EVENTO_CAMPANA_CAMBIADA, {
      activa: this.estado.modoBlackFriday,
      codigo: 'black-friday-2026',
      etiqueta: 'Black Friday UCJC',
      momento: new Date().toISOString(),
    });
  }

  notificarMoneda() {
    this.emitirEvento(EVENTO_MONEDA_CAMBIADA, {
      moneda: this.estado.moneda,
      momento: new Date().toISOString(),
    });
  }

  connectedCallback() {
    if (window.ucjcCampus?.version !== '1') {
      console.warn('[descubrimiento] sin campus v1; usando valores de reserva');
    }
    if (!this.shadowRoot.firstChild) {
      this.pintarEstructura();
      this.conectarEventos();
      this.setAttribute('data-densidad', this.estado.densidad);
      this.actualizarIdioma();
    }
    window.addEventListener('ucjc:interno:volver-al-carrito', this.#onVolverAlCarrito);
    this.#quitar = [
      this.escucharEvento(EVENTO_SESION_CAMBIADA, this.#onSesion),
      this.escucharEvento(EVENTO_PREFERENCIAS, this.#onPreferencias),
      this.escucharEvento(EVENTO_CHECKOUT_INICIADO, this.#onCheckout),
      this.escucharEvento(EVENTO_LISTA_PEDIDOS_CAMBIADA, this.#onListaPedidos),
      this.escucharEvento(EVENTO_LISTA_PEDIDOS_CAMBIADA_V2, this.#onListaPedidosV2),
      this.escucharEvento(EVENTO_CARRITO_CAMBIADO, this.#onCarrito),
      this.escucharEvento(EVENTO_CARRITO_CAMBIADO_V2, this.#onCarritoV2),
      this.escucharEvento(EVENTO_PEDIDO_CONFIRMADO, this.#onPedidoConfirmado),
      () => window.removeEventListener('ucjc:interno:volver-al-carrito', this.#onVolverAlCarrito),
    ];
    this.notificarCampana();
    this.notificarMoneda();
  }

  disconnectedCallback() {
    this.#quitar.forEach((q) => q());
    this.#quitar = [];
    clearTimeout(this.temporizadorAviso);
    this.#avisoActivo = null;
    this.shadowRoot.querySelector('.aviso')?.classList.remove('visible');
  }

  pintarEstructura() {
    this.shadowRoot.innerHTML = `
      <style>${ESTILOS}</style>
      <div class="cabecera-fija">
        <header class="barra-superior">
          <div class="lateral lateral-izq">
            <slot name="usuario"><span class="hueco"></span></slot>
          </div>
          <form class="barra-busqueda" role="search">
            <input type="search" name="q" data-aria="Buscar productos" />
            <button type="submit" data-texto="Buscar"></button>
          </form>
          <div class="lateral lateral-der">
            <slot name="carrito"><span class="hueco" data-texto="Carrito"></span></slot>
          </div>
        </header>

        <div class="selector-moneda" role="group" data-aria="Seleccionar moneda">
          <span data-texto="Moneda"></span>
          <button type="button" data-moneda="EUR" aria-pressed="true">€ EUR</button>
          <button type="button" data-moneda="USD" aria-pressed="false">$ USD</button>
          <button type="button" data-moneda="GBP" aria-pressed="false">£ GBP</button>
        </div>
        <section class="franja-black-friday" data-aria="Promoción Black Friday">
          <div class="bf-titulo">
            <strong>BLACK FRIDAY</strong>
            <span data-texto="Descuentos especiales de la tienda UCJC"></span>
          </div>
          <button type="button" class="boton-black-friday" aria-pressed="false"></button>
        </section>
      </div>
      <section class="pago-en-curso" role="status" aria-live="polite" hidden></section>
      <section class="lista-pedidos" role="status" aria-live="polite" hidden></section>
      <div id="admin-bar-container"></div>

      <nav class="navegacion" data-aria="Categorías">
        <button data-categoria="todo" aria-current="true" data-texto="Todo"></button>
        ${CATEGORIAS.map((c) => `<button data-categoria="${c.id}" data-texto="${c.nombre}"></button>`).join('')}
      </nav>

      <div class="cuerpo">
        <aside class="filtros" data-aria="Filtros">
          <section>
            <h3 data-texto="Categoría"></h3>
            ${CATEGORIAS.map((c) => `
              <label><input type="radio" name="categoria" value="${c.id}" /> <span data-texto="${c.nombre}"></span></label>
            `).join('')}
            <label><input type="radio" name="categoria" value="todo" checked /> <span data-texto="Todas"></span></label>
          </section>
          <section>
            <h3><span data-texto="Precio máximo"></span> <span class="valor-precio">${this.formatearPrecio(this.estado.precioMax)}</span></h3>
            <input type="range" name="precio" min="0" max="${PRECIO_MAXIMO.EUR}" step="5" value="${PRECIO_MAXIMO.EUR}" data-aria="Precio máximo" />
          </section>
          <section>
            <h3 data-texto="Talla"></h3>
            <div class="tallas">
              ${TALLAS.map((t) => `<button type="button" data-talla="${t}" aria-pressed="false">${t}</button>`).join('')}
            </div>
          </section>
          <button type="button" class="limpiar" data-texto="Limpiar filtros"></button>
        </aside>

        <main>
          <div class="cabecera-resultados">
            <p class="contador" aria-live="polite"></p>
            <select name="orden" data-aria="Ordenar">
              <option value="relevancia" data-texto="Relevancia"></option>
              <option value="precio-asc" data-texto="Precio: menor a mayor"></option>
              <option value="precio-desc" data-texto="Precio: mayor a menor"></option>
              <option value="nombre" data-texto="Nombre (A-Z)"></option>
            </select>
          </div>
          <div class="rejilla"></div>
        </main>
      </div>

      <div id="modal-container"></div>

      <div class="aviso" role="status" aria-live="polite"></div>
    `;
  }

  traducirEtiquetas(raiz) {
    for (const nodo of raiz.querySelectorAll('[data-texto]')) {
      nodo.textContent = this.t(nodo.dataset.texto);
    }
    for (const nodo of raiz.querySelectorAll('[data-aria]')) {
      nodo.setAttribute('aria-label', this.t(nodo.dataset.aria));
    }
  }

  actualizarIdioma() {
    this.lang = this.estado.idioma;
    const raiz = this.shadowRoot;
    this.traducirEtiquetas(raiz);
    raiz.querySelector('[name="q"]').placeholder = this.t('Buscar') + '...';
    raiz.querySelector('.valor-precio').textContent = this.formatearPrecio(this.estado.precioMax);
    this.actualizarBotonCampana();
    this.actualizarBarraAdmin();
    this.pintarProductos();
    if (raiz.querySelector('#form-producto')) {
      const prod = this.estado.productoSeleccionado;
      if (prod.id !== 'nuevo') raiz.querySelector('.modal-contenido h3').textContent = this.nombreVisible(prod);
    } else {
      this.actualizarModal();
    }
    if (this.#avisoActivo) this.pintarAviso();
    this.pintarPago();
    this.pintarListaPedidos();
  }

  actualizarBotonCampana() {
    const activo = this.estado.modoBlackFriday;
    this.toggleAttribute('data-black-friday', activo);
    const boton = this.shadowRoot.querySelector('.boton-black-friday');
    boton.textContent = this.t(activo ? 'Desactivar Black Friday' : 'Activar Black Friday');
    boton.setAttribute('aria-pressed', String(activo));
  }

  actualizarBarraAdmin() {
    const usuario = this.estado.usuarioActivo;

    // 1. Actualiza la píldora "Usuario" de la cabecera superior izquierda (fallback del slot)
    const huecoUsuario = this.shadowRoot.querySelector('.lateral-izq .hueco');
    if (huecoUsuario) {
      huecoUsuario.textContent = usuario
        ? `👤 ${usuario.nombre || usuario.email}`
        : this.t('Invitado');
      huecoUsuario.title = usuario
        ? `${this.t('Sesión iniciada')}: ${usuario.nombre || usuario.email}`
        : this.t('Sin sesión iniciada');
    }

    // 2. La franja inferior solo se muestra si hay permisos de administración
    const contenedorAdmin = this.shadowRoot.querySelector('#admin-bar-container');
    if (!this.estado.esAdmin) {
      contenedorAdmin.innerHTML = '';
      return;
    }

    contenedorAdmin.innerHTML = `
      <div class="barra-admin" role="status">
        <span>⚙️ ${this.t('Panel de Administración')} (<span class="admin-nombre"></span>)</span>
        <button type="button" class="btn-admin" data-accion="nuevo-producto">+ ${this.t('Añadir Producto')}</button>
      </div>
    `;
    contenedorAdmin.querySelector('.admin-nombre').textContent = usuario?.nombre || usuario?.email || 'Admin';
  }

  actualizarModal() {
    const contenedorModal = this.shadowRoot.querySelector('#modal-container');
    const prod = this.estado.productoSeleccionado;

    if (!prod) {
      contenedorModal.innerHTML = '';
      return;
    }

    const esNuevo = prod.id === 'nuevo';
    const cantidadEnCarrito = this.estado.carritoLineas.get(prod.id) ?? 0;

    contenedorModal.innerHTML = `
      <div class="modal-overlay" data-accion="cerrar">
        <div class="modal-contenido" role="dialog" aria-modal="true">
          <h3 ${esNuevo ? 'data-texto="Añadir Nuevo Producto"' : ''}></h3>
          ${
            this.estado.esAdmin && (esNuevo || prod.editando)
              ? `
                <form id="form-producto" class="form-producto">
                  <label><span data-texto="Nombre"></span> <input type="text" name="nombre" required /></label>
                  <label><span><span data-texto="Precio"></span> (€):</span> <input type="number" min="0" step="0.01" name="precioEUR" value="${esNuevo ? '' : prod.precioEUR}" required /></label>
                  <label><span><span data-texto="Precio"></span> ($):</span> <input type="number" min="0" step="0.01" name="precioUSD" value="${esNuevo ? '' : prod.precioUSD}" required /></label>
                  <label><span><span data-texto="Precio"></span> (£):</span> <input type="number" min="0" step="0.01" name="precioGBP" value="${esNuevo ? '' : (prod.precioGBP ?? '')}" required /></label>
                  <label><span><span data-texto="Descuento Black Friday (%)"></span>:</span> <input type="number" min="0" max="100" step="1" name="descuentoBF" value="${esNuevo ? 20 : (prod.descuentoBF ?? 0)}" /></label>
                  <label><span data-texto="Categoría"></span>
                    <select name="categoria">
                      ${CATEGORIAS.map((c) => `<option value="${c.id}" ${prod.categoria === c.id ? 'selected' : ''} data-texto="${c.nombre}"></option>`).join('')}
                    </select>
                  </label>
                  <div class="form-acciones">
                    <button type="submit" class="btn-admin" data-texto="Guardar"></button>
                    <button type="button" class="btn-cerrar-modal" data-accion="cerrar" data-texto="Cancelar"></button>
                  </div>
                </form>
              `
              : `
                ${
                  cantidadEnCarrito > 0
                    ? `<span class="estado-carrito-modal">🛒 ${this.t('Ya está en tu carrito')} (${cantidadEnCarrito})</span>`
                    : ''
                }
                <div class="precios-modal">${this.detallePrecio(prod)}</div>
                <p><strong>${this.t('Categoría')}:</strong> ${this.t(CATEGORIAS.find((c) => c.id === prod.categoria)?.nombre ?? prod.categoria)}</p>
                <p><strong>${this.t('Tallas disponibles')}:</strong> ${prod.tallas.length > 0 ? prod.tallas.join(', ') : this.t('Única')}</p>
                <p>${this.t('Vista detallada del producto dentro del micro-frontend de Descubrimiento.')}</p>
                ${
                  this.estado.esAdmin
                    ? `<button type="button" class="btn-admin btn-editar-modal" data-accion="pasar-a-editar">${this.t('Modificar / Editar este producto')}</button>`
                    : ''
                }
                <div class="acciones-modal">
                  <button type="button" class="btn-anadir btn-anadir-modal" data-accion="anadir-modal" ${this.estado.pagoEnCurso ? `disabled title="${this.t('Pago en curso')}"` : ''}>${this.t('Añadir al carrito')}</button>
                  <button type="button" class="btn-cerrar-modal" data-accion="cerrar">${this.t('Cerrar')}</button>
                </div>
              `
          }
        </div>
      </div>
    `;
    this.traducirEtiquetas(contenedorModal);
    if (!esNuevo) contenedorModal.querySelector('h3').textContent = this.nombreVisible(prod);
    const campoNombre = contenedorModal.querySelector('[name="nombre"]');
    if (campoNombre) campoNombre.value = prod.nombre;
  }

  conectarEventos() {
    const raiz = this.shadowRoot;

    raiz.querySelector('.boton-black-friday').addEventListener('click', () => {
      this.estado.modoBlackFriday = !this.estado.modoBlackFriday;
      this.actualizarBotonCampana();
      this.pintarProductos();
      this.actualizarModal();
      this.notificarCampana();
      const sel = this.estado.productoSeleccionado;
      if (sel && sel.id !== 'nuevo' && !sel.editando) {
        const actual = this.estado.listaProductos.find((p) => p.id === sel.id) ?? sel;
        this.emitirSeleccion(actual);
      }
    });

    raiz.querySelector('.selector-moneda').addEventListener('click', (e) => {
      const boton = e.target.closest('button[data-moneda]');
      if (!boton) return;
      this.estado.moneda = boton.dataset.moneda;
      this.estado.precioMax = PRECIO_MAXIMO[this.estado.moneda];
      raiz.querySelectorAll('.selector-moneda button').forEach((b) =>
        b.setAttribute('aria-pressed', String(b.dataset.moneda === this.estado.moneda))
      );
      const rango = raiz.querySelector('input[name="precio"]');
      rango.max = this.estado.precioMax;
      rango.value = this.estado.precioMax;
      raiz.querySelector('.valor-precio').textContent = this.formatearPrecio(this.estado.precioMax);
      this.pintarProductos();
      this.actualizarModal();
      this.notificarMoneda();
    });

    raiz.querySelector('.barra-busqueda').addEventListener('submit', (e) => {
      e.preventDefault();
      this.estado.busqueda = e.target.elements.q.value.trim().toLowerCase();
      this.pintarProductos();
    });

    raiz.querySelector('.navegacion').addEventListener('click', (e) => {
      const boton = e.target.closest('[data-categoria]');
      if (boton) this.cambiarCategoria(boton.dataset.categoria);
    });

    raiz.querySelectorAll('input[name="categoria"]').forEach((radio) =>
      radio.addEventListener('change', () => this.cambiarCategoria(radio.value))
    );

    raiz.querySelector('input[name="precio"]').addEventListener('input', (e) => {
      this.estado.precioMax = Number(e.target.value);
      raiz.querySelector('.valor-precio').textContent = this.formatearPrecio(this.estado.precioMax);
      this.pintarProductos();
    });

    raiz.querySelector('.tallas').addEventListener('click', (e) => {
      const boton = e.target.closest('[data-talla]');
      if (!boton) return;
      const talla = boton.dataset.talla;
      const activa = this.estado.tallas.includes(talla);
      this.estado.tallas = activa
        ? this.estado.tallas.filter((t) => t !== talla)
        : [...this.estado.tallas, talla];
      boton.setAttribute('aria-pressed', String(!activa));
      this.pintarProductos();
    });

    raiz.querySelector('select[name="orden"]').addEventListener('change', (e) => {
      this.estado.orden = e.target.value;
      this.pintarProductos();
    });

    raiz.querySelector('.limpiar').addEventListener('click', () => this.limpiarFiltros());

    raiz.querySelector('.pago-en-curso').addEventListener('click', (e) => {
      if (e.target.closest('[data-accion="seguir-comprando"]')) this.seguirComprando();
    });

    raiz.querySelector('#admin-bar-container').addEventListener('click', (e) => {
      const btnAdmin = e.target.closest('[data-accion="nuevo-producto"]');
      if (btnAdmin) {
        this.estado.productoSeleccionado = {
          id: 'nuevo',
          nombre: '',
          precioEUR: 0,
          precioUSD: 0,
          precioGBP: 0,
          descuentoBF: 20,
          categoria: 'ropa',
          tallas: [],
          fichaAbierta: false,
        };
        this.actualizarModal();
      }
    });

    raiz.querySelector('.rejilla').addEventListener('click', (e) => {
      const boton = e.target.closest('button[data-accion]');
      if (!boton) return;
      const id = boton.dataset.id;
      const producto = this.estado.listaProductos.find((p) => p.id === id);

      if (boton.dataset.accion === 'anadir') this.anadirAlCarrito(producto);
      if (boton.dataset.accion === 'ver') {
        this.estado.productoSeleccionado = { ...producto, editando: false, fichaAbierta: true };
        this.actualizarModal();
        this.emitirSeleccion(producto);
      }
      if (boton.dataset.accion === 'editar') {
        this.estado.productoSeleccionado = { ...producto, editando: true, fichaAbierta: false };
        this.actualizarModal();
      }
      if (boton.dataset.accion === 'eliminar') {
        if (window.confirm(`${this.t('¿Eliminar este producto?')} ${this.nombreVisible(producto)}`)) {
          this.estado.listaProductos = this.estado.listaProductos.filter((p) => p.id !== id);
          const sel = this.estado.productoSeleccionado;
          if (sel && sel.id === id) {
            const habiaFicha = Boolean(sel.fichaAbierta);
            this.estado.productoSeleccionado = null;
            this.actualizarModal();
            if (habiaFicha) this.emitirSeleccion(null);
          }
          this.pintarProductos();
          this.mostrarAviso(producto, 'eliminado');
        }
      }
    });

    raiz.querySelector('#modal-container').addEventListener('click', (e) => {
      if (e.target.closest('.modal-contenido') && !e.target.closest('button[data-accion="cerrar"]')) {
        if (e.target.closest('[data-accion="anadir-modal"]')) {
          const sel = this.estado.productoSeleccionado;
          const producto = this.estado.listaProductos.find((p) => p.id === sel.id) ?? sel;
          this.anadirAlCarrito(producto);
          return;
        }
        const accionEditar = e.target.closest('[data-accion="pasar-a-editar"]');
        if (accionEditar) {
          this.estado.productoSeleccionado.editando = true;
          this.actualizarModal();
        }
        return;
      }

      const sel = this.estado.productoSeleccionado;
      const habiaFicha = Boolean(sel && sel.id !== 'nuevo' && sel.fichaAbierta);
      this.estado.productoSeleccionado = null;
      this.actualizarModal();
      if (habiaFicha) this.emitirSeleccion(null);
    });

    raiz.querySelector('#modal-container').addEventListener('input', (e) => {
      if (e.target.form?.id !== 'form-producto') return;
      const campo = e.target.name;
      if (!['precioEUR', 'precioUSD', 'precioGBP'].includes(campo)) return;

      const valor = parseFloat(String(e.target.value).replace(',', '.'));
      const form = e.target.form;

      if (!Number.isFinite(valor) || valor < 0) {
        if (campo !== 'precioEUR') form.elements.precioEUR.value = '';
        if (campo !== 'precioUSD') form.elements.precioUSD.value = '';
        if (campo !== 'precioGBP') form.elements.precioGBP.value = '';
        return;
      }

      const euros =
        campo === 'precioEUR'
          ? valor
          : campo === 'precioUSD'
            ? valor / TASA_USD
            : valor / TASA_GBP;

      const redondear = (n) => (Math.round(n * 100) / 100).toFixed(2);

      if (campo !== 'precioEUR') form.elements.precioEUR.value = redondear(euros);
      if (campo !== 'precioUSD') form.elements.precioUSD.value = redondear(euros * TASA_USD);
      if (campo !== 'precioGBP') form.elements.precioGBP.value = redondear(euros * TASA_GBP);
    });

    raiz.querySelector('#modal-container').addEventListener('submit', (e) => {
      e.preventDefault();
      if (e.target.id === 'form-producto') {
        const formData = new FormData(e.target);
        const nombre = String(formData.get('nombre') ?? '').trim();
        let precioEUR = parseFloat(String(formData.get('precioEUR') ?? '').replace(',', '.'));
        let precioUSD = parseFloat(String(formData.get('precioUSD') ?? '').replace(',', '.'));
        let precioGBP = parseFloat(String(formData.get('precioGBP') ?? '').replace(',', '.'));

        // Si solo se introdujo una moneda (por ejemplo en pruebas programáticas), calcula las otras dos
        const redondear = (n) => Math.round(n * 100) / 100;
        if (Number.isFinite(precioEUR) && precioEUR >= 0) {
          if (!Number.isFinite(precioUSD)) precioUSD = redondear(precioEUR * TASA_USD);
          if (!Number.isFinite(precioGBP)) precioGBP = redondear(precioEUR * TASA_GBP);
        } else if (Number.isFinite(precioUSD) && precioUSD >= 0) {
          precioEUR = redondear(precioUSD / TASA_USD);
          if (!Number.isFinite(precioGBP)) precioGBP = redondear(precioEUR * TASA_GBP);
        } else if (Number.isFinite(precioGBP) && precioGBP >= 0) {
          precioEUR = redondear(precioGBP / TASA_GBP);
          if (!Number.isFinite(precioUSD)) precioUSD = redondear(precioEUR * TASA_USD);
        }

        const descuentoRaw = parseFloat(String(formData.get('descuentoBF') ?? '0').replace(',', '.'));
        const descuentoBF =
          Number.isFinite(descuentoRaw) && descuentoRaw >= 0 && descuentoRaw <= 100
            ? Math.round(descuentoRaw)
            : 0;

        if (!nombre || ![precioEUR, precioUSD, precioGBP].every((p) => Number.isFinite(p) && p >= 0)) return;
        const categoria = formData.get('categoria');

        let productoGuardado = null;

        if (this.estado.productoSeleccionado.id === 'nuevo') {
          productoGuardado = {
            id: `prod-${Date.now()}`,
            nombre,
            precioEUR,
            precioUSD,
            precioGBP,
            descuentoBF,
            categoria,
            tallas: ['M', 'L'],
          };
          this.estado.listaProductos.push(productoGuardado);

          // Asegura que el producto recién creado sea visible en el catálogo
          const precioEnMonedaActual = this.precioProducto(productoGuardado);
          if (precioEnMonedaActual > this.estado.precioMax) {
            this.estado.precioMax = Math.ceil(precioEnMonedaActual / 5) * 5;
            const rango = raiz.querySelector('input[name="precio"]');
            if (Number(rango.max) < this.estado.precioMax) rango.max = this.estado.precioMax;
            rango.value = this.estado.precioMax;
            raiz.querySelector('.valor-precio').textContent = this.formatearPrecio(this.estado.precioMax);
          }
          if (this.estado.categoria !== 'todo' && this.estado.categoria !== categoria) {
            this.cambiarCategoria('todo');
          }
        } else {
          const idActual = this.estado.productoSeleccionado.id;
          const prod = this.estado.listaProductos.find((p) => p.id === idActual);
          if (prod) {
            if (prod.nombre !== nombre) delete prod.nombreEN;
            prod.nombre = nombre;
            prod.precioEUR = precioEUR;
            prod.precioUSD = precioUSD;
            prod.precioGBP = precioGBP;
            prod.descuentoBF = descuentoBF;
            prod.categoria = categoria;
            productoGuardado = prod;
          }
        }

        const selAnterior = this.estado.productoSeleccionado;
        const habiaFicha = Boolean(selAnterior && selAnterior.id !== 'nuevo' && selAnterior.fichaAbierta);
        this.estado.productoSeleccionado = null;
        this.actualizarModal();
        if (habiaFicha) this.emitirSeleccion(null);
        this.pintarProductos();
        if (productoGuardado) {
          this.mostrarAviso(productoGuardado, 'anadido');
        }
      }
    });
  }

  cambiarCategoria(categoria) {
    this.estado.categoria = categoria;
    const raiz = this.shadowRoot;
    raiz.querySelectorAll('.navegacion button').forEach((b) =>
      b.setAttribute('aria-current', String(b.dataset.categoria === categoria))
    );
    raiz.querySelector(`input[name="categoria"][value="${categoria}"]`).checked = true;
    this.pintarProductos();
  }

  limpiarFiltros() {
    Object.assign(this.estado, {
      busqueda: '', orden: 'relevancia', tallas: [], precioMax: PRECIO_MAXIMO[this.estado.moneda],
    });
    const raiz = this.shadowRoot;
    raiz.querySelector('input[name="q"]').value = '';
    raiz.querySelector('input[name="precio"]').max = this.estado.precioMax;
    raiz.querySelector('input[name="precio"]').value = this.estado.precioMax;
    raiz.querySelector('.valor-precio').textContent = this.formatearPrecio(this.estado.precioMax);
    raiz.querySelector('select[name="orden"]').value = 'relevancia';
    raiz.querySelectorAll('.tallas button').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    this.cambiarCategoria('todo');
  }

  productosFiltrados() {
    const { busqueda, categoria, precioMax, tallas, orden, listaProductos } = this.estado;
    const lista = listaProductos.filter((p) =>
      (categoria === 'todo' || p.categoria === categoria) &&
      this.precioProducto(p) <= precioMax &&
      (!busqueda || [p.nombre, p.nombreEN].some((nombre) => nombre?.toLowerCase().includes(busqueda))) &&
      (tallas.length === 0 || tallas.some((t) => p.tallas.includes(t)))
    );

    if (orden === 'precio-asc') lista.sort((a, b) => this.precioProducto(a) - this.precioProducto(b));
    if (orden === 'precio-desc') lista.sort((a, b) => this.precioProducto(b) - this.precioProducto(a));
    if (orden === 'nombre') lista.sort((a, b) => this.nombreVisible(a).localeCompare(this.nombreVisible(b), this.estado.idioma));

    return lista;
  }

  pintarProductos() {
    const lista = this.productosFiltrados();
    const raiz = this.shadowRoot;
    raiz.querySelector('.contador').textContent =
      `${lista.length} ${this.t(lista.length === 1 ? 'producto' : 'productos')}`;

    raiz.querySelector('.rejilla').innerHTML = lista.length
      ? lista.map((p) => {
          const cantidadEnCarrito = this.estado.carritoLineas.get(p.id) ?? 0;
          return `
          <article class="tarjeta">
            <div class="imagen">
              ${this.t('Imagen')}
              ${cantidadEnCarrito > 0 ? `<span class="badge-carrito">🛒 ${this.t('En el carrito')} (${cantidadEnCarrito})</span>` : ''}
            </div>
            <div class="info">
              <h4></h4>
              <div class="precios-tarjeta">${this.detallePrecio(p)}</div>
              <div class="acciones">
                <button class="btn-ver" data-accion="ver" data-id="${p.id}">${this.t('Ver')}</button>
                <button class="btn-anadir" data-accion="anadir" data-id="${p.id}" ${this.estado.pagoEnCurso ? `disabled title="${this.t('Pago en curso')}"` : ''}>${this.t('Añadir')}</button>
              </div>
              ${
                this.estado.esAdmin
                  ? `
                    <div class="acciones-tarjeta-admin">
                      <button class="btn-editar" data-accion="editar" data-id="${p.id}">${this.t('Editar')}</button>
                      <button class="btn-eliminar" data-accion="eliminar" data-id="${p.id}">${this.t('Eliminar')}</button>
                    </div>
                  `
                  : ''
              }
            </div>
          </article>
        `;
        }).join('')
      : `<p class="vacio">${this.t('No hay productos con estos filtros.')}</p>`;
    raiz.querySelectorAll('.tarjeta h4').forEach((titulo, i) => {
      titulo.textContent = this.nombreVisible(lista[i]);
    });
  }

  emitirSeleccion(producto) {
    this.emitirEvento(EVENTO_SELECCION_CAMBIADA, {
      productoId: producto ? producto.id : null,
      nombre: producto ? producto.nombre : null,
      precio: producto ? this.precioEnEuros(producto) : null,
      momento: new Date().toISOString(),
    });
  }

  anadirAlCarrito(producto) {
    // Con un pago en curso no se añade nada: evita duplicar productos en el pedido que se está pagando.
    if (this.estado.pagoEnCurso) return;
    if (this.estado.modoBlackFriday && !(Number(producto.descuentoBF) > 0)) {
      window.dispatchEvent(
        new CustomEvent('ucjc:interno:producto-sin-descuento', {
          detail: { productoId: producto.id },
        })
      );
    }
    this.emitirEvento(EVENTO_ANADIR_AL_CARRITO, {
      productoId: producto.id,
      nombre: producto.nombre,
      precio: this.precioEnEuros(producto),
      cantidad: 1,
    });
    this.emitirEvento(EVENTO_ANADIR_AL_CARRITO_V2, {
      productoId: producto.id,
      nombre: producto.nombre,
      precio: this.precioProducto(producto),
      cantidad: 1,
      moneda: this.estado.moneda,
    });
    this.mostrarAviso(producto, 'anadido');
  }

  pintarAviso() {
    const { producto, tipo } = this.#avisoActivo;
    const nombre = this.nombreVisible(producto);
    const aviso = this.shadowRoot.querySelector('.aviso');
    aviso.textContent = tipo === 'anadido'
      ? `✅ ${this.t('Producto añadido')}: ${nombre} — ${this.formatearPrecio(this.precioProducto(producto))}`
      : `🗑️ ${this.t('Producto eliminado')}: ${nombre}`;
    aviso.className = `aviso ${tipo} visible`;
  }

  mostrarAviso(producto, tipo) {
    this.#avisoActivo = { producto, tipo };
    this.pintarAviso();
    clearTimeout(this.temporizadorAviso);
    this.temporizadorAviso = setTimeout(() => {
      this.#avisoActivo = null;
      this.shadowRoot.querySelector('.aviso').classList.remove('visible');
    }, 2500);
  }
}

if (!customElements.get('ucjc-descubrimiento')) {
  customElements.define('ucjc-descubrimiento', UcjcDescubrimiento);
}

export default {
  nombre: 'descubrimiento',
  version: paquete.version,
};