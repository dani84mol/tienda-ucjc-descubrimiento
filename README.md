# Tienda UCJC - Descubrimiento (Variante A)

Repositorio del micro-frontend de **Descubrimiento** para el proyecto conjunto *Tienda UCJC*.

---

## 1. Información del Equipo

- **Pieza:** Descubrimiento — Variante A (Catálogo, búsqueda, campañas, multimoneda y ficha de producto).
- **Custom Element:** `<ucjc-descubrimiento>`
- **Versión del componente en esta rama:** `0.2.23`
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

Vite abre la demo de desarrollo en `/tienda-ucjc-descubrimiento/dev.html`. Si el navegador no se abre, añade `dev.html` a la URL local que imprime Vite. Esta página carga `src/main.js`.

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

El siguiente ejemplo carga la entrega anterior `v0.2.22`. Cuando se publique la versión que incorpora las preferencias, sustituye ese tag por el que genere el workflow.

    <ucjc-descubrimiento></ucjc-descubrimiento>
    <script type="module" src="https://dani84mol.github.io/tienda-ucjc-descubrimiento/v0.2.22/remote.js"></script>

---

## Versión 0.2.25

Añade la escucha del contrato **`ucjc:compra:checkout-iniciado@1`**: franja «Pago en curso» y botones «Añadir» en pausa. El resto de contratos que ya teníamos sigue igual. Las versiones ya publicadas no se han modificado.

## 7. Contratos de Eventos y Presentación

El componente se comunica a través del bus oficial del shell (`window.ucjcCampus` versión `'1'`), manteniendo respaldo automático sobre `window` (`CustomEvent`) para su ejecución aislada.

### Eventos emitidos

1. **`ucjc:descubrimiento:anadir-al-carrito@1`**  
   Se emite al añadir desde una tarjeta o desde su ficha. El precio viaja siempre en euros (`EUR`) con el descuento de campaña ya aplicado si está activa:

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

4. **`ucjc:descubrimiento:seleccion-cambiada@1`**
   Abrir una ficha anuncia `productoId`, `nombre`, `precio` en euros y `momento`. Cerrar la ficha anuncia los tres primeros campos con valor `null`. El nombre del producto que reciben los consumidores se mantiene en su forma original aunque la ficha esté en inglés.

### Eventos escuchados

- **`ucjc:compra:checkout-iniciado@1`** (desde la 0.2.25): al recibirlo se muestra la franja «💳 Pago en curso: 2 artículos · 39,98 €» con el importe en la moneda que manda Compra, y todos los botones «Añadir» (tarjetas y ficha) quedan en pausa para no duplicar el pedido. El botón «Seguir comprando» los reactiva. Valida los 4 campos del contrato (`totalLineas` ≥ 1, `totalImporte`, `moneda` EUR/USD/GBP y `momento`); si no cumplen, se ignora con un aviso en consola. Cada recepción se registra como `[evento ucjc]`. [Contrato firmado](https://github.com/cesar-andress/tienda-ucjc-contratos/blob/main/eventos/ucjc-compra-checkout-iniciado%401.md)
- **`ucjc:identidad:sesion-cambiada@1`**: actualiza la barra superior de estado de sesión y habilita los controles de administración si el correo corresponde a un administrador. El listener se registra al conectarse al DOM y se libera automáticamente en `disconnectedCallback()`.

#### Preferencias de Identidad

Descubrimiento A consume `ucjc:identidad:preferencias-cambiadas@1` cuando Identidad anuncia las preferencias al cargar o al cambiarlas. Cada montaje registra una suscripción en `ucjcCampus.escuchar` (v1), o en `window` para la demo aislada. El desmontaje libera esa suscripción y la de sesión. [Contrato firmado](https://github.com/cesar-andress/tienda-ucjc-contratos/blob/main/eventos/ucjc-identidad-preferencias-cambiadas%401.md)

| Campo obligatorio de `detail` | Comportamiento |
| --- | --- |
| `idioma` | Código BCP 47. El catálogo ofrece español e inglés, incluidas variantes como `en-GB`. Los demás idiomas usan español. |
| `densidad` | `comoda` o `compacta`. En modo compacto disminuyen la altura de las imágenes, el relleno de las tarjetas y la separación de la rejilla. |
| `momento` | Fecha ISO 8601. Se admiten las marcas UTC de `toISOString()` y las que llevan desplazamiento, como `2026-12-09T16:20:00+01:00`. |

La vista inicial usa español y densidad cómoda. Si un campo obligatorio falta o es inválido, se mantienen las preferencias anteriores. La consola identifica la recepción con `[evento ucjc]`. Cambiar las preferencias conserva la consulta enviada, el texto que se está escribiendo, los filtros, el orden, la moneda, la campaña y la ficha abierta. Limpiar los filtros conserva las preferencias.

La búsqueda reconoce el nombre del artículo en ambos idiomas. La ordenación alfabética usa los nombres del idioma visible. Los productos creados o renombrados en administración muestran el nombre introducido por el administrador.

#### Prueba manual en la demo local

1. Ejecuta `npm run dev`. Selecciona GBP, activa Black Friday y filtra por Ropa.
2. En la consola del navegador, ejecuta el siguiente bloque.

```js
function anunciarPreferencias(idioma, densidad) {
  window.dispatchEvent(new CustomEvent('ucjc:identidad:preferencias-cambiadas@1', {
    detail: { idioma, densidad, momento: new Date().toISOString() },
  }));
}
anunciarPreferencias('en', 'compacta');
```

3. Comprueba que aparecen **Clothing**, **Clear filters** y **Disable Black Friday**, que las tarjetas son más bajas y que sigue seleccionado GBP. Abre una ficha y pulsa **Add to cart** para ver el aviso en inglés.
4. Ejecuta `anunciarPreferencias('es', 'comoda')` con la ficha abierta. El título, los botones y el formato del precio vuelven al español. Prueba también `anunciarPreferencias('lt', 'compacta')` para ver el idioma de reserva.
5. Para comprobar el artefacto de entrega, ejecuta `npm run build` y `npm run preview`. Abre la **raíz** de la URL de preview que imprime Vite y repite la prueba.

### Conformidad visual (`ucjc-presentacion-campus@1`)

- Todos los colores, tipografías, radios, espaciados y curvas de animación consumen los tokens `--ucjc-*` del shell con valores de reserva.
- Sin declaraciones `!important` ni estilos inline.

---

## 8. Estructura

- `src/main.js`: componente `<ucjc-descubrimiento>`, ciclo de vida y bus de eventos.
- `src/preferencias.js`: validación del evento, selección de idioma y traducciones de la interfaz.
- `src/productos.js`: catálogo base, categorías, tallas y precios por divisa.
- `src/estilos.js`: hoja de estilos encapsulada conforme a `ucjc-presentacion-campus@1`.
- `tests/detail.test.js`: pruebas de contratos, ciclo de vida con y sin campus, traducción, conservación de estado, administración y conformidad CSS.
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

1. **Incremento automático (Patch):** Cada `push` a `main` detecta la última etiqueta publicada, incrementa automáticamente el número de versión dentro de la serie `v0.2.*`, crea el tag en el repositorio y despliega tanto la subcarpeta de la nueva versión como la raíz (`latest`) sin sobrescribir entregas anteriores.
2. **Comprobación de la entrega.** Tras integrar el PR autorizado en `main`, comprueba el resultado de *Deploy to GitHub Pages*, el tag generado y la demo servida desde ese tag. Actualiza la referencia del shell a esa URL y prueba el evento emitido por Identidad y la recepción del carrito en Compra.
