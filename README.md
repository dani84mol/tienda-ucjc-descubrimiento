# Tienda UCJC - Descubrimiento (Variante A)

Repositorio del micro-frontend de **Descubrimiento** para el proyecto conjunto *Tienda UCJC*.

---

## 1. Información del Equipo

- **Pieza:** Descubrimiento — Variante A (Catálogo, búsqueda, campañas, multimoneda y ficha de producto).
- **Custom Element:** `<ucjc-descubrimiento>`
- **Versión actual:** `0.2.18`
- **Conformidad de presentación:** `ucjc-presentacion-campus@1`
- **Responsable:** Daniel Molina Vitón
- **Integrantes:**
  - Daniel Molina Vitón (Responsable)
  - Mario González Baranda
  - Juan Cruz Romero
  - Jaime Moraleda Loran
  - Jaime Nicolás Mas

---

## 2. Descripción

Microfrontend de Descubrimiento de la Tienda UCJC.

Permite consultar un catálogo de productos, buscar por nombre, filtrar por categoría, precio máximo y talla, ordenar los resultados y consultar la ficha detallada de cada artículo. Además, incorpora:

- **Campaña Black Friday:** activación y desactivación dinámica en tiempo real con aplicación de descuentos por producto y tema visual propio (`data-black-friday`).
- **Multimoneda (`EUR`, `USD`, `GBP`):** conversión de precios en el catálogo, ajuste automático del filtro de precio máximo y sincronización de divisa con el resto del campus.
- **Gestión de administración:** alta, edición y eliminación de productos en catálogo cuando la sesión autenticada pertenece a un administrador.

Al pulsar **Añadir**, emite un evento para que el microfrontend de Compra gestione la incorporación al carrito.

---

## 3. Tecnologías

- HTML5, CSS3 (Custom Properties / Design Tokens `--ucjc-*`) y JavaScript (ES Modules).
- Web Components: Custom Elements y Shadow DOM encapsulado.
- Vite (empaquetado de librería ES Module en `remote.js`).
- Node.js Test Runner (`node:test`) y JSDOM para pruebas unitarias y de conformidad.
- GitHub Actions y GitHub Pages para publicación y versionado automático.

---

## 4. Ejecución local

Desde la carpeta del proyecto:

    npm ci
    npm run dev

Abrir la dirección que indique Vite en la terminal.

---

## 5. Pruebas, compilación y comprobación

    # Ejecutar tests unitarios, ciclo de vida y conformidad CSS
    npm test

    # Generar el bundle de integración
    npm run build
    npm run preview

La compilación genera la carpeta `dist` con el módulo de integración `dist/remote.js` y la página de demostración lista para comprobar el catálogo publicado.

---

## 6. Integración

Cargar el módulo e incluir el Custom Element apuntando a la versión fijada `v0.2.18`:

    <ucjc-descubrimiento></ucjc-descubrimiento>
    <script type="module" src="https://dani84mol.github.io/tienda-ucjc-descubrimiento/v0.2.18/remote.js"></script>

---

## 7. Contratos de Eventos y Presentación

El componente se comunica a través del bus oficial del shell (`window.ucjcCampus` versión `'1'`), manteniendo respaldo automático sobre `window` (`CustomEvent`) para su ejecución aislada.

### Eventos emitidos

1. **`ucjc:descubrimiento:anadir-al-carrito@1`**  
   Se emite al pulsar **Añadir** en una tarjeta. El precio viaja siempre en euros (`EUR`) con el descuento de campaña ya aplicado si está activa:

       {
         "productoId": "prod-101",
         "nombre": "Camiseta Técnica UCJC",
         "precio": 19.99,
         "cantidad": 1
       }

2. **`ucjc:descubrimiento:campana-cambiada@1`**  
   Se emite al montarse el componente y cada vez que se activa o desactiva la campaña Black Friday:

       {
         "activa": true,
         "codigo": "black-friday-2026",
         "etiqueta": "Black Friday UCJC",
         "momento": "2026-11-28T18:00:00.000Z"
       }

3. **`ucjc:descubrimiento:moneda-cambiada@1`**  
   Se emite al montarse el componente y cada vez que el usuario selecciona `EUR`, `USD` o `GBP`:

       {
         "moneda": "USD",
         "momento": "2026-11-28T18:00:00.000Z"
       }

### Eventos escuchados

- **`ucjc:identidad:sesion-cambiada@1`**: actualiza la barra superior de estado de sesión y habilita los controles de administración si el correo corresponde a un administrador. El listener se registra al conectarse al DOM y se libera automáticamente en `disconnectedCallback()`.

### Conformidad visual (`ucjc-presentacion-campus@1`)

- Todos los colores, tipografías, radios, espaciados y curvas de animación consumen los tokens `--ucjc-*` del shell con valores de reserva.
- Sin declaraciones `!important` ni estilos inline.

---

## 8. Estructura

- `src/main.js`: componente `<ucjc-descubrimiento>`, ciclo de vida y bus de eventos.
- `src/productos.js`: catálogo base, categorías, tallas y precios por divisa.
- `src/estilos.js`: hoja de estilos encapsulada conforme a `ucjc-presentacion-campus@1`.
- `tests/detail.test.js`: suite de pruebas de eventos, ciclo de vida (`ucjcCampus`) y conformidad CSS.
- `dev.html`: página de demostración para desarrollo y comprobación aislada.
- `vite.config.js`: configuración de compilación de `remote.js`.
- `.github/workflows/deploy.yml`: despliegue y versionado automático en GitHub Pages.
- `TIEMPO.md`: registro de dedicación del equipo.

---

## 9. Publicación y Versionado

El despliegue se realiza automáticamente mediante GitHub Actions, manteniendo el historial de versiones publicadas:

- **Web (demo):** https://dani84mol.github.io/tienda-ucjc-descubrimiento/
- **Módulo versionado (por tag):** `https://dani84mol.github.io/tienda-ucjc-descubrimiento/v<VERSION>/remote.js`

### Flujo de versiones

1. **Incremento automático (Patch):** Cada `push` a `main` detecta la última etiqueta publicada, incrementa automáticamente el número de versión (`v0.2.1` → `v0.2.2` → ... → `v0.2.18`), crea el tag en el repositorio y despliega tanto la subcarpeta de la nueva versión como la raíz (`latest`) sin sobrescribir entregas anteriores.
2. **Salto de versión manual (Minor / Major):** Para iniciar una nueva serie (por ejemplo `v0.3.0`), basta con actualizar la versión y subir el tag desde local (`git tag v0.3.0 && git push origin v0.3.0`).