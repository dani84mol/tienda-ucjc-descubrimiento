// src/productos.js
var e = [
	{
		id: "ropa",
		nombre: "Ropa"
	},
	{
		id: "deporte",
		nombre: "Deporte"
	},
	{
		id: "material",
		nombre: "Material"
	},
	{
		id: "regalos",
		nombre: "Regalos"
	}
], t = [
	"XS",
	"S",
	"M",
	"L",
	"XL"
], n = [
	{
		id: "prod-101",
		nombre: "Camiseta Técnica UCJC",
		categoria: "deporte",
		precioEUR: 19.99,
		precioUSD: 21.99,
		precioGBP: 16.68,
		descuentoBF: 20,
		tallas: [
			"S",
			"M",
			"L",
			"XL"
		]
	},
	{
		id: "prod-102",
		nombre: "Sudadera con capucha",
		categoria: "ropa",
		precioEUR: 39.95,
		precioUSD: 43.95,
		precioGBP: 33.34,
		descuentoBF: 30,
		tallas: [
			"XS",
			"S",
			"M",
			"L",
			"XL"
		]
	},
	{
		id: "prod-103",
		nombre: "Chaqueta cortavientos",
		categoria: "ropa",
		precioEUR: 45,
		precioUSD: 49.5,
		precioGBP: 37.55,
		descuentoBF: 25,
		tallas: [
			"M",
			"L",
			"XL"
		]
	},
	{
		id: "prod-104",
		nombre: "Equipación oficial fútbol",
		categoria: "deporte",
		precioEUR: 55,
		precioUSD: 60.5,
		precioGBP: 45.9,
		descuentoBF: 35,
		tallas: [
			"S",
			"M",
			"L"
		]
	},
	{
		id: "prod-105",
		nombre: "Mochila UCJC",
		categoria: "material",
		precioEUR: 29.9,
		precioUSD: 32.89,
		precioGBP: 24.95,
		descuentoBF: 20,
		tallas: []
	},
	{
		id: "prod-106",
		nombre: "Cuaderno A4",
		categoria: "material",
		precioEUR: 4.5,
		precioUSD: 4.95,
		precioGBP: 3.76,
		descuentoBF: 15,
		tallas: []
	},
	{
		id: "prod-107",
		nombre: "Taza de graduación",
		categoria: "regalos",
		precioEUR: 9.95,
		precioUSD: 10.95,
		precioGBP: 8.3,
		descuentoBF: 40,
		tallas: []
	},
	{
		id: "prod-108",
		nombre: "Llavero metálico",
		categoria: "regalos",
		precioEUR: 5,
		precioUSD: 5.5,
		precioGBP: 4.17,
		descuentoBF: 10,
		tallas: []
	}
], r = "\n  /* ==========================================================\n     1. TOKENS OFICIALES DEL SHELL (ucjc-presentacion-campus@1)\n     ========================================================== */\n  :host {\n    /* Marca y estados */\n    --azul: var(--ucjc-brand, #16307a);\n    --azul-claro: var(--ucjc-brand-bright, #2f6bff);\n    --azul-suave: color-mix(in srgb, var(--azul) 8%, var(--superficie));\n    --oro: var(--ucjc-brand-bright, #e9b10c);\n    --oro-brillo: color-mix(in srgb, var(--oro) 75%, var(--superficie));\n\n    /* Superficies, bordes y texto */\n    --fondo: var(--ucjc-fog, #f6f7f9);\n    --superficie: var(--ucjc-panel, #ffffff);\n    --gris: var(--ucjc-mist, #eff1f5);\n    --borde: var(--ucjc-edge, #e4e7ec);\n    --borde-fuerte: color-mix(in srgb, var(--ucjc-ink, #0b1324) 22%, var(--superficie));\n    --texto: var(--ucjc-ink, #0b1324);\n    --texto-2: var(--ucjc-muted, #5b6578);\n    --texto-3: color-mix(in srgb, var(--ucjc-muted, #5b6578) 70%, var(--superficie));\n    --texto-inverso: var(--ucjc-panel, #ffffff);\n\n    /* Semánticos */\n    --exito: var(--ucjc-leaf, #15803d);\n    --peligro: var(--ucjc-warn, #c81e1e);\n    --peligro-suave: color-mix(in srgb, var(--peligro) 8%, var(--superficie));\n    --peligro-borde: color-mix(in srgb, var(--peligro) 25%, var(--superficie));\n    --aviso: var(--ucjc-warn, #b45309);\n    --aviso-intenso: color-mix(in srgb, var(--aviso) 85%, var(--superficie));\n    --aviso-suave: color-mix(in srgb, var(--aviso) 10%, var(--superficie));\n    --aviso-borde: color-mix(in srgb, var(--aviso) 28%, var(--superficie));\n    --campana-bg: var(--ucjc-ink, #0c0c0e);\n    --campana-texto: var(--ucjc-panel, #ffffff);\n    --campana-texto-suave: color-mix(in srgb, var(--ucjc-panel, #ffffff) 68%, transparent);\n\n    /* Sistema: tipografía, radios, espaciados y curvas */\n    --fuente-sans: var(--ucjc-font-sans, \"Segoe UI\", sans-serif);\n    --fuente-display: var(--ucjc-font-display, Georgia, serif);\n    --r-sm: var(--ucjc-radius, 6px);\n    --r-md: calc(var(--ucjc-radius, 6px) * 1.5);\n    --r-lg: calc(var(--ucjc-radius, 6px) * 2);\n    --r-full: 999px;\n    --espacio: var(--ucjc-space, 0.75rem);\n    --espacio-lg: var(--ucjc-space-lg, 1.25rem);\n    --ancho-max: var(--ucjc-max, 72rem);\n    --sombra-sm: 0 1px 2px color-mix(in srgb, var(--texto) 6%, transparent);\n    --sombra-md: 0 12px 28px -12px color-mix(in srgb, var(--texto) 22%, transparent);\n    --sombra-lg: 0 28px 60px -18px color-mix(in srgb, var(--texto) 35%, transparent);\n    --rapido: 160ms var(--ucjc-ease, cubic-bezier(.22, 1, .36, 1));\n    --medio: 240ms var(--ucjc-ease, cubic-bezier(.22, 1, .36, 1));\n\n    display: block;\n    min-height: 100vh;\n    font-family: var(--fuente-sans);\n    font-size: 1rem;\n    line-height: 1.5;\n    color: var(--texto);\n    background: var(--fondo);\n    -webkit-font-smoothing: antialiased;\n  }\n\n  * { box-sizing: border-box; }\n  button, input, select { font: inherit; color: inherit; }\n\n  /* ==========================================================\n     2. CABECERA: usuario | buscador | carrito\n     ========================================================== */\n  .barra-superior {\n    position: sticky;\n    top: 0;\n    z-index: 50;\n    display: grid;\n    grid-template-columns: 180px 1fr 180px;\n    align-items: center;\n    gap: 1rem;\n    padding: var(--espacio) 2rem;\n    background:\n      radial-gradient(120% 140% at 0% 0%, color-mix(in srgb, var(--azul-claro) 35%, transparent), transparent 55%),\n      var(--azul);\n    box-shadow:\n      0 1px 0 color-mix(in srgb, var(--texto-inverso) 6%, transparent),\n      var(--sombra-md);\n  }\n  .lateral { display: flex; align-items: center; min-height: 2.5rem; color: var(--texto-inverso); }\n  .lateral-izq { justify-content: flex-start; }\n  .lateral-der { justify-content: flex-end; }\n  .hueco {\n    max-width: 100%;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    padding: .45rem .9rem;\n    border: 1px solid color-mix(in srgb, var(--texto-inverso) 18%, transparent);\n    border-radius: var(--r-full);\n    background: color-mix(in srgb, var(--texto-inverso) 8%, transparent);\n    color: color-mix(in srgb, var(--texto-inverso) 90%, transparent);\n    font-size: .85rem;\n    font-weight: 500;\n  }\n\n  .barra-busqueda {\n    position: relative;\n    display: flex;\n    align-items: center;\n    gap: .25rem;\n    max-width: 640px;\n    width: 100%;\n    margin: 0 auto;\n    padding: .3rem .3rem .3rem 2.6rem;\n    border-radius: var(--r-full);\n    background: var(--superficie);\n  }\n  .barra-busqueda::before {\n    content: \"\";\n    position: absolute;\n    left: 1rem;\n    width: 18px;\n    height: 18px;\n    background-color: var(--texto-3);\n    -webkit-mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='m20 20-3.5-3.5'/%3E%3C/svg%3E\") no-repeat center / contain;\n    mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='m20 20-3.5-3.5'/%3E%3C/svg%3E\") no-repeat center / contain;\n    pointer-events: none;\n  }\n  .barra-busqueda:focus-within {\n    box-shadow: 0 0 0 4px color-mix(in srgb, var(--azul-claro) 40%, transparent);\n  }\n  .barra-busqueda input {\n    flex: 1;\n    min-width: 0;\n    padding: .55rem .4rem;\n    border: none;\n    background: transparent;\n    color: var(--texto);\n  }\n  .barra-busqueda input::placeholder { color: var(--texto-3); }\n  .barra-busqueda input:focus-visible { outline: none; }\n  .barra-busqueda button {\n    padding: .55rem 1.3rem;\n    border: none;\n    border-radius: var(--r-full);\n    background: var(--azul);\n    color: var(--texto-inverso);\n    font-weight: 600;\n    cursor: pointer;\n  }\n  .barra-busqueda button:hover { background: var(--azul-claro); }\n  .barra-busqueda button:active { transform: scale(.96); }\n\n  /* ==========================================================\n     3. MONEDA (control segmentado)\n     ========================================================== */\n  .selector-moneda {\n    display: flex;\n    justify-content: flex-end;\n    align-items: center;\n    gap: .35rem;\n    padding: .55rem 2rem;\n    background: var(--superficie);\n    border-bottom: 1px solid var(--borde);\n    font-size: .8rem;\n    color: var(--texto-3);\n  }\n  .selector-moneda span { margin-right: .35rem; }\n  .selector-moneda button {\n    padding: .3rem var(--espacio);\n    border: 1px solid transparent;\n    border-radius: var(--r-full);\n    background: var(--gris);\n    color: var(--texto-2);\n    font-size: .8rem;\n    font-weight: 600;\n    cursor: pointer;\n  }\n  .selector-moneda button:hover { color: var(--texto); }\n  .selector-moneda button[aria-pressed=\"true\"] {\n    background: var(--superficie);\n    border-color: var(--borde);\n    color: var(--azul);\n    box-shadow: var(--sombra-sm);\n  }\n\n  /* ==========================================================\n     4. FRANJA BLACK FRIDAY\n     ========================================================== */\n  .franja-black-friday {\n    position: relative;\n    overflow: hidden;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 1rem;\n    padding: 1.1rem 2rem;\n    color: var(--campana-texto);\n    background:\n      repeating-linear-gradient(\n        -45deg,\n        color-mix(in srgb, var(--oro) 7%, transparent) 0 12px,\n        transparent 12px 24px\n      ),\n      var(--campana-bg);\n  }\n  .franja-black-friday::after {\n    content: \"\";\n    position: absolute;\n    left: 0; right: 0; bottom: 0;\n    height: 2px;\n    background: linear-gradient(90deg, transparent, var(--oro), transparent);\n  }\n  .bf-titulo { display: flex; flex-direction: column; gap: .15rem; }\n  .bf-titulo strong {\n    font-family: var(--fuente-display);\n    font-size: 1.15rem;\n    font-weight: 800;\n    letter-spacing: .16em;\n    background: linear-gradient(90deg, var(--campana-texto) 30%, var(--oro-brillo));\n    -webkit-background-clip: text;\n    background-clip: text;\n    color: transparent;\n  }\n  .bf-titulo span { color: var(--campana-texto-suave); font-size: .85rem; }\n  .boton-black-friday {\n    padding: .65rem var(--espacio-lg);\n    border: 1px solid var(--oro);\n    border-radius: var(--r-full);\n    background: var(--oro);\n    color: var(--campana-bg);\n    font-weight: 800;\n    letter-spacing: .02em;\n    cursor: pointer;\n  }\n  .boton-black-friday:hover {\n    box-shadow:\n      0 0 0 5px color-mix(in srgb, var(--oro) 22%, transparent),\n      0 0 24px color-mix(in srgb, var(--oro) 35%, transparent);\n  }\n  .boton-black-friday:active { transform: scale(.96); }\n\n  /* ==========================================================\n     5. BARRA DE SESIÓN / ADMINISTRACIÓN\n     ========================================================== */\n  .barra-admin {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 1rem;\n    padding: .6rem 2rem;\n    background: var(--azul-suave);\n    border-bottom: 1px solid var(--borde);\n    color: var(--azul);\n    font-size: .85rem;\n    font-weight: 500;\n  }\n  .btn-admin {\n    padding: .5rem 1rem;\n    border: none;\n    border-radius: var(--r-full);\n    background: var(--azul);\n    color: var(--texto-inverso);\n    font-weight: 600;\n    cursor: pointer;\n  }\n  .btn-admin:hover { background: var(--azul-claro); }\n  .btn-admin:active { transform: scale(.96); }\n\n  /* ==========================================================\n     6. CATEGORÍAS\n     ========================================================== */\n  .navegacion {\n    display: flex;\n    gap: .4rem;\n    overflow-x: auto;\n    padding: .85rem 2rem;\n    background: var(--superficie);\n    border-bottom: 1px solid var(--borde);\n    scrollbar-width: none;\n  }\n  .navegacion::-webkit-scrollbar { display: none; }\n  .navegacion button {\n    padding: .45rem 1rem;\n    border: 1px solid var(--borde);\n    border-radius: var(--r-full);\n    background: var(--superficie);\n    color: var(--texto-2);\n    font-size: .9rem;\n    font-weight: 500;\n    white-space: nowrap;\n    cursor: pointer;\n  }\n  .navegacion button:hover { border-color: var(--borde-fuerte); color: var(--texto); }\n  .navegacion button:active { transform: scale(.96); }\n  .navegacion button[aria-current=\"true\"] {\n    background: var(--texto);\n    border-color: var(--texto);\n    color: var(--superficie);\n    font-weight: 600;\n  }\n\n  /* ==========================================================\n     7. CUERPO: filtros + resultados\n     ========================================================== */\n  .cuerpo {\n    display: grid;\n    grid-template-columns: 236px 1fr;\n    gap: 2.5rem;\n    max-width: var(--ancho-max);\n    margin: 0 auto;\n    padding: 2rem 2rem 4rem;\n  }\n\n  .filtros {\n    position: sticky;\n    top: 5.5rem;\n    align-self: start;\n    display: flex;\n    flex-direction: column;\n  }\n  .filtros section { padding: var(--espacio-lg) 0; border-bottom: 1px solid var(--borde); }\n  .filtros section:first-child { padding-top: 0; }\n  .filtros h3 {\n    display: flex;\n    justify-content: space-between;\n    align-items: baseline;\n    margin: 0 0 var(--espacio);\n    font-size: .72rem;\n    font-weight: 700;\n    letter-spacing: .1em;\n    text-transform: uppercase;\n    color: var(--texto-3);\n  }\n  .valor-precio {\n    font-size: .9rem;\n    font-weight: 700;\n    letter-spacing: 0;\n    text-transform: none;\n    color: var(--texto);\n    font-variant-numeric: tabular-nums;\n  }\n  .filtros label {\n    display: flex;\n    align-items: center;\n    gap: .6rem;\n    margin: 0 -.5rem;\n    padding: .4rem .5rem;\n    border-radius: var(--r-sm);\n    color: var(--texto-2);\n    cursor: pointer;\n  }\n  .filtros label:hover { background: var(--gris); color: var(--texto); }\n  .filtros label:has(input:checked) { color: var(--texto); font-weight: 600; }\n  .filtros input[type=\"radio\"] { width: 1rem; height: 1rem; margin: 0; accent-color: var(--azul); }\n  .filtros input[type=\"range\"] { width: 100%; accent-color: var(--azul); cursor: pointer; }\n\n  .tallas { display: grid; grid-template-columns: repeat(5, 1fr); gap: .4rem; }\n  .tallas button {\n    padding: .5rem 0;\n    border: 1px solid var(--borde);\n    border-radius: var(--r-sm);\n    background: var(--superficie);\n    color: var(--texto-2);\n    font-size: .82rem;\n    font-weight: 600;\n    cursor: pointer;\n  }\n  .tallas button:hover { border-color: var(--borde-fuerte); color: var(--texto); }\n  .tallas button:active { transform: scale(.94); }\n  .tallas button[aria-pressed=\"true\"] {\n    background: var(--texto);\n    border-color: var(--texto);\n    color: var(--superficie);\n  }\n\n  .limpiar {\n    margin-top: var(--espacio-lg);\n    padding: .6rem;\n    border: none;\n    border-radius: var(--r-sm);\n    background: transparent;\n    color: var(--azul-claro);\n    font-weight: 600;\n    text-align: left;\n    cursor: pointer;\n  }\n  .limpiar:hover { background: var(--azul-suave); }\n\n  .cabecera-resultados {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: 1rem;\n    margin-bottom: var(--espacio-lg);\n  }\n  .cabecera-resultados p {\n    margin: 0;\n    font-size: .9rem;\n    font-weight: 600;\n    color: var(--texto-2);\n    font-variant-numeric: tabular-nums;\n  }\n  .cabecera-resultados select {\n    appearance: none;\n    padding: .5rem 2.2rem .5rem .9rem;\n    border: 1px solid var(--borde);\n    border-radius: var(--r-full);\n    background-color: var(--superficie);\n    color: var(--texto);\n    font-size: .85rem;\n    font-weight: 500;\n    cursor: pointer;\n  }\n  .cabecera-resultados select:hover { border-color: var(--borde-fuerte); }\n\n  /* ==========================================================\n     8. REJILLA Y TARJETAS DE PRODUCTO\n     ========================================================== */\n  .rejilla {\n    display: grid;\n    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n    gap: 1.5rem var(--espacio-lg);\n  }\n  .tarjeta {\n    display: flex;\n    flex-direction: column;\n    padding: .6rem;\n    border: 1px solid var(--borde);\n    border-radius: var(--r-lg);\n    background: var(--superficie);\n    box-shadow: var(--sombra-sm);\n  }\n  .tarjeta:hover {\n    transform: translateY(-4px);\n    border-color: var(--borde-fuerte);\n    box-shadow: var(--sombra-md);\n  }\n\n  .tarjeta .imagen {\n    position: relative;\n    aspect-ratio: 4 / 5;\n    border-radius: var(--r-md);\n    font-size: 0;\n    background: linear-gradient(160deg, var(--fondo), var(--gris));\n  }\n  .tarjeta .imagen::after {\n    content: \"\";\n    position: absolute;\n    inset: 0;\n    margin: auto;\n    width: 44px;\n    height: 44px;\n    background-color: var(--texto-3);\n    -webkit-mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.4' stroke-linejoin='round'%3E%3Cpath d='M5 8h14l-1 12H6L5 8Z'/%3E%3Cpath d='M9 8V6a3 3 0 0 1 6 0v2'/%3E%3C/svg%3E\") no-repeat center / contain;\n    mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.4' stroke-linejoin='round'%3E%3Cpath d='M5 8h14l-1 12H6L5 8Z'/%3E%3Cpath d='M9 8V6a3 3 0 0 1 6 0v2'/%3E%3C/svg%3E\") no-repeat center / contain;\n  }\n  .tarjeta:hover .imagen { transform: scale(1.015); }\n\n  .tarjeta .info { display: flex; flex-direction: column; gap: .35rem; flex: 1; padding: .9rem .4rem .3rem; }\n  .tarjeta h4 {\n    margin: 0;\n    font-size: .98rem;\n    font-weight: 600;\n    line-height: 1.35;\n    letter-spacing: -.005em;\n    display: -webkit-box;\n    -webkit-line-clamp: 2;\n    -webkit-box-orient: vertical;\n    overflow: hidden;\n  }\n  .tarjeta .precio {\n    font-size: 1.15rem;\n    font-weight: 700;\n    letter-spacing: -.01em;\n    color: var(--texto);\n    font-variant-numeric: tabular-nums;\n  }\n  .tarjeta .acciones { display: flex; gap: .45rem; margin-top: auto; padding-top: var(--espacio); }\n  .tarjeta .acciones button {\n    padding: .6rem .5rem;\n    border-radius: var(--r-md);\n    font-size: .85rem;\n    font-weight: 600;\n    cursor: pointer;\n  }\n  .tarjeta .acciones button:active { transform: scale(.96); }\n  .btn-ver { flex: 0 0 auto; min-width: 4.5rem; border: 1px solid var(--borde); background: var(--superficie); color: var(--texto); }\n  .btn-ver:hover { border-color: var(--borde-fuerte); background: var(--gris); }\n  .btn-anadir { flex: 1; border: 1px solid var(--azul); background: var(--azul); color: var(--texto-inverso); }\n  .btn-anadir::before { content: \"+ \"; font-weight: 700; }\n  .btn-anadir:hover { background: var(--azul-claro); border-color: var(--azul-claro); }\n\n  .acciones-tarjeta-admin { display: flex; gap: .4rem; margin-top: .4rem; }\n  .btn-editar, .btn-eliminar {\n    flex: 1;\n    padding: .42rem;\n    border-radius: var(--r-sm);\n    font-size: .78rem;\n    font-weight: 600;\n    cursor: pointer;\n  }\n  .btn-editar { background: var(--aviso-suave); color: var(--aviso); border: 1px solid var(--aviso-borde); }\n  .btn-editar:hover { background: var(--aviso-intenso); border-color: var(--aviso-intenso); color: var(--texto-inverso); }\n  .btn-eliminar { background: var(--peligro-suave); color: var(--peligro); border: 1px solid var(--peligro-borde); }\n  .btn-eliminar:hover { background: var(--peligro); border-color: var(--peligro); color: var(--texto-inverso); }\n\n  .vacio {\n    grid-column: 1 / -1;\n    padding: 4rem 1rem;\n    border: 1.5px dashed var(--borde-fuerte);\n    border-radius: var(--r-lg);\n    text-align: center;\n    color: var(--texto-2);\n    font-weight: 500;\n  }\n\n  .precios-tarjeta, .precios-modal { display: flex; align-items: baseline; flex-wrap: wrap; gap: .25rem .55rem; }\n  .precio-anterior { text-decoration: line-through; color: var(--texto-3); font-size: .85rem; }\n  .tarjeta .precio.precio-rebajado,\n  .modal-contenido .precio.precio-rebajado { color: var(--peligro); font-weight: 800; }\n  .descuento-bf {\n    align-self: center;\n    padding: .12rem .5rem;\n    border-radius: var(--r-full);\n    background: var(--peligro);\n    color: var(--texto-inverso);\n    font-size: .7rem;\n    font-weight: 800;\n    letter-spacing: .02em;\n  }\n\n  /* ==========================================================\n     9. MODAL Y AVISO FLOTANTE\n     ========================================================== */\n  .modal-overlay {\n    position: fixed;\n    inset: 0;\n    z-index: 1000;\n    display: grid;\n    place-items: center;\n    padding: 1rem;\n    background: color-mix(in srgb, var(--texto) 50%, transparent);\n    backdrop-filter: blur(6px);\n  }\n  .modal-contenido {\n    display: flex;\n    flex-direction: column;\n    gap: .9rem;\n    width: 100%;\n    max-width: 520px;\n    max-height: calc(100vh - 2rem);\n    overflow-y: auto;\n    padding: 2rem;\n    border-radius: var(--r-lg);\n    background: var(--superficie);\n    box-shadow: var(--sombra-lg);\n  }\n  .modal-contenido h3 {\n    margin: 0;\n    font-family: var(--fuente-display);\n    font-size: 1.5rem;\n    font-weight: 700;\n    letter-spacing: -.015em;\n    color: var(--texto);\n  }\n  .modal-contenido p { margin: 0; color: var(--texto-2); }\n  .modal-contenido p strong { color: var(--texto); font-weight: 600; }\n  .modal-contenido .precio { font-size: 1.6rem; font-weight: 800; letter-spacing: -.02em; color: var(--azul); }\n  .modal-contenido label { display: flex; flex-direction: column; gap: .35rem; font-size: .82rem; font-weight: 600; color: var(--texto-2); }\n  .modal-contenido input, .modal-contenido select {\n    border: 1px solid var(--borde);\n    border-radius: var(--r-sm);\n    background: var(--superficie);\n    color: var(--texto);\n  }\n  .modal-contenido input:focus, .modal-contenido select:focus {\n    outline: none;\n    border-color: var(--azul-claro);\n    box-shadow: 0 0 0 3px color-mix(in srgb, var(--azul-claro) 20%, transparent);\n  }\n\n  .form-producto {\n    display: flex;\n    flex-direction: column;\n    gap: var(--espacio);\n  }\n  .form-producto input,\n  .form-producto select {\n    width: 100%;\n    padding: 0.4rem;\n  }\n  .form-acciones {\n    display: flex;\n    gap: 0.5rem;\n    margin-top: var(--espacio-lg);\n  }\n  .form-acciones button {\n    flex: 1;\n    margin-top: 0;\n  }\n  .btn-editar-modal {\n    margin-top: 0.5rem;\n  }\n\n  .btn-cerrar-modal {\n    margin-top: .5rem;\n    padding: .7rem;\n    border: 1px solid var(--borde);\n    border-radius: var(--r-full);\n    background: var(--gris);\n    color: var(--texto);\n    font-weight: 600;\n    cursor: pointer;\n  }\n  .btn-cerrar-modal:hover { background: var(--borde); }\n  .acciones-modal { display: flex; flex-direction: column; gap: .5rem; margin-top: .5rem; }\n  .acciones-modal .btn-cerrar-modal { margin-top: 0; }\n  .btn-anadir-modal { width: 100%; padding: .7rem; border-radius: var(--r-full); font: inherit; font-weight: 600; cursor: pointer; }\n\n  .aviso {\n    position: fixed;\n    bottom: 1.5rem;\n    left: 50%;\n    transform: translate(-50%, 1rem);\n    padding: var(--espacio) var(--espacio-lg);\n    border-radius: var(--r-md);\n    color: var(--texto-inverso);\n    font-weight: 600;\n    box-shadow: var(--sombra-md);\n    opacity: 0;\n    pointer-events: none;\n    transition: opacity var(--medio), transform var(--medio);\n    z-index: 2000;\n  }\n  .aviso.visible { opacity: 1; transform: translate(-50%, 0); }\n  .aviso.anadido { background: var(--exito); }\n  .aviso.eliminado { background: var(--peligro); }\n\n  /* ==========================================================\n     10. FOCO Y ANIMACIONES\n     ========================================================== */\n  button:focus-visible, input:focus-visible, select:focus-visible {\n    outline: 2px solid var(--azul-claro);\n    outline-offset: 2px;\n  }\n\n  @media (prefers-reduced-motion: no-preference) {\n    .barra-busqueda,\n    .modal-contenido input,\n    .modal-contenido select { transition: border-color var(--rapido), box-shadow var(--rapido); }\n    .barra-busqueda button,\n    .btn-admin { transition: background var(--rapido), transform var(--rapido); }\n    .selector-moneda button { transition: background var(--rapido), color var(--rapido), box-shadow var(--rapido); }\n    .boton-black-friday { transition: transform var(--rapido), box-shadow var(--rapido), background var(--rapido); }\n    .navegacion button,\n    .tallas button,\n    .tarjeta .acciones button { transition: background var(--rapido), color var(--rapido), border-color var(--rapido), transform var(--rapido); }\n    .filtros label { transition: background var(--rapido), color var(--rapido); }\n    .limpiar,\n    .btn-cerrar-modal { transition: background var(--rapido); }\n    .cabecera-resultados select { transition: border-color var(--rapido); }\n    .btn-editar,\n    .btn-eliminar { transition: background var(--rapido), color var(--rapido), border-color var(--rapido); }\n    .tarjeta {\n      transition: transform var(--medio), box-shadow var(--medio), border-color var(--medio);\n      animation: entrar 320ms var(--ucjc-ease, cubic-bezier(.22, 1, .36, 1)) both;\n    }\n    .tarjeta:nth-child(2) { animation-delay: 30ms; }\n    .tarjeta:nth-child(3) { animation-delay: 60ms; }\n    .tarjeta:nth-child(4) { animation-delay: 90ms; }\n    .tarjeta:nth-child(n+5) { animation-delay: 120ms; }\n    .tarjeta .imagen { transition: transform var(--medio); }\n    .modal-overlay { animation: aparecer 180ms var(--ucjc-ease, ease-out); }\n    .modal-contenido { animation: subir 260ms var(--ucjc-ease, cubic-bezier(.22, 1, .36, 1)); }\n  }\n\n  @keyframes entrar { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }\n  @keyframes aparecer { from { opacity: 0; } to { opacity: 1; } }\n  @keyframes subir { from { opacity: 0; transform: translateY(14px) scale(.98); } to { opacity: 1; transform: none; } }\n\n  /* ==========================================================\n     11. TEMA BLACK FRIDAY\n     ========================================================== */\n  :host([data-black-friday]) .barra-superior {\n    background:\n      radial-gradient(120% 140% at 0% 0%, color-mix(in srgb, var(--oro) 18%, transparent), transparent 55%),\n      var(--campana-bg);\n  }\n  :host([data-black-friday]) .barra-busqueda { background-color: var(--gris); }\n  :host([data-black-friday]) .barra-busqueda button,\n  :host([data-black-friday]) .btn-anadir,\n  :host([data-black-friday]) .btn-admin {\n    background: var(--oro);\n    border-color: var(--oro);\n    color: var(--campana-bg);\n  }\n  :host([data-black-friday]) .btn-anadir:hover,\n  :host([data-black-friday]) .btn-admin:hover {\n    background: var(--oro-brillo);\n    border-color: var(--oro-brillo);\n  }\n  :host([data-black-friday]) .selector-moneda button[aria-pressed=\"true\"] { color: var(--oro); }\n  :host([data-black-friday]) .navegacion button[aria-current=\"true\"],\n  :host([data-black-friday]) .tallas button[aria-pressed=\"true\"] {\n    background: var(--oro);\n    border-color: var(--oro);\n    color: var(--campana-bg);\n  }\n  :host([data-black-friday]) .tarjeta:hover {\n    box-shadow: var(--sombra-lg), 0 0 0 1px color-mix(in srgb, var(--oro) 25%, transparent);\n  }\n  :host([data-black-friday]) .tarjeta .precio.precio-rebajado,\n  :host([data-black-friday]) .modal-contenido .precio { color: var(--oro); }\n  :host([data-black-friday]) .descuento-bf { background: var(--oro); color: var(--campana-bg); }\n  :host([data-black-friday]) .barra-admin { color: var(--texto-2); border-color: var(--borde); }\n  :host([data-black-friday]) .limpiar { color: var(--oro); }\n  :host([data-black-friday]) .boton-black-friday { background: transparent; color: var(--oro); }\n  :host([data-black-friday]) .boton-black-friday:hover {\n    background: color-mix(in srgb, var(--oro) 12%, transparent);\n  }\n\n  /* ==========================================================\n     12. RESPONSIVE\n     ========================================================== */\n  @media (max-width: 960px) {\n    .barra-superior { padding: .8rem var(--espacio-lg); grid-template-columns: 140px 1fr 140px; }\n    .selector-moneda, .franja-black-friday, .barra-admin, .navegacion { padding-left: var(--espacio-lg); padding-right: var(--espacio-lg); }\n    .cuerpo { grid-template-columns: 200px 1fr; gap: 1.5rem; padding: 1.5rem var(--espacio-lg) 3rem; }\n  }\n  @media (max-width: 700px) {\n    .barra-superior { position: static; grid-template-columns: 1fr 1fr; padding: var(--espacio) 1rem; }\n    .barra-busqueda { grid-column: 1 / -1; grid-row: 2; }\n    .selector-moneda, .franja-black-friday, .barra-admin, .navegacion { padding-left: 1rem; padding-right: 1rem; }\n    .cuerpo { grid-template-columns: 1fr; padding: 1rem 1rem 3rem; }\n    .filtros { position: static; }\n    .rejilla { grid-template-columns: repeat(2, 1fr); gap: .85rem; }\n    .tarjeta { padding: .45rem; }\n    .tarjeta .acciones { flex-direction: column; }\n    .btn-ver { min-width: 0; }\n  }\n", i = "ucjc:descubrimiento:anadir-al-carrito@1", a = "ucjc:descubrimiento:campana-cambiada@1", o = "ucjc:descubrimiento:moneda-cambiada@1", s = "ucjc:descubrimiento:seleccion-cambiada@1", c = "ucjc:identidad:sesion-cambiada@1", l = {
	EUR: 60,
	USD: 70,
	GBP: 50
}, u = .8345, d = class extends HTMLElement {
	#e = [];
	constructor() {
		super(), this.attachShadow({ mode: "open" }), this.estado = this.estadoInicial();
	}
	estadoInicial() {
		return {
			busqueda: "",
			categoria: "todo",
			precioMax: l.EUR,
			moneda: "EUR",
			modoBlackFriday: !1,
			tallas: [],
			orden: "relevancia",
			productoSeleccionado: null,
			usuarioActivo: null,
			esAdmin: !1,
			listaProductos: n.map((e) => ({
				...e,
				tallas: [...e.tallas]
			}))
		};
	}
	emitirEvento(e, t) {
		window.ucjcCampus?.version === "1" && typeof window.ucjcCampus.emitir == "function" ? window.ucjcCampus.emitir(e, t) : window.dispatchEvent(new CustomEvent(e, { detail: t }));
	}
	escucharEvento(e, t) {
		return window.ucjcCampus?.version === "1" && typeof window.ucjcCampus.escuchar == "function" ? window.ucjcCampus.escuchar(e, t) : (window.addEventListener(e, t), () => window.removeEventListener(e, t));
	}
	#t = (e) => {
		let t = e.detail || {}, n = t.autenticado === !0 && t.usuario && t.usuario.id != null ? t.usuario : null;
		this.estado.usuarioActivo = n, this.estado.esAdmin = !!n?.email?.includes("admin"), this.actualizarBarraAdmin(), this.pintarProductos();
	};
	precioBaseProducto(e) {
		return this.estado.moneda === "USD" ? e.precioUSD : this.estado.moneda === "GBP" ? e.precioGBP ?? Math.floor(Math.round(e.precioEUR * 100) * u + 1e-9) / 100 : e.precioEUR;
	}
	precioProducto(e) {
		let t = this.precioBaseProducto(e);
		if (!this.estado.modoBlackFriday) return t;
		let n = Number(e.descuentoBF) || 0;
		return Math.round(t * (100 - n)) / 100;
	}
	precioEnEuros(e) {
		let t = e.precioEUR;
		if (!this.estado.modoBlackFriday) return t;
		let n = Number(e.descuentoBF) || 0;
		return Math.round(t * (100 - n)) / 100;
	}
	detallePrecio(e) {
		let t = this.formatearPrecio(this.precioProducto(e));
		return !this.estado.modoBlackFriday || !e.descuentoBF ? `<span class="precio">${t}</span>` : `<span class="precio-anterior">${this.formatearPrecio(this.precioBaseProducto(e))}</span>
      <span class="precio precio-rebajado">${t}</span>
      <span class="descuento-bf">-${e.descuentoBF}%</span>`;
	}
	formatearPrecio(e) {
		return new Intl.NumberFormat("es-ES", {
			style: "currency",
			currency: this.estado.moneda
		}).format(e);
	}
	notificarCampana() {
		this.emitirEvento(a, {
			activa: this.estado.modoBlackFriday,
			codigo: "black-friday-2026",
			etiqueta: "Black Friday UCJC",
			momento: (/* @__PURE__ */ new Date()).toISOString()
		});
	}
	notificarMoneda() {
		this.emitirEvento(o, {
			moneda: this.estado.moneda,
			momento: (/* @__PURE__ */ new Date()).toISOString()
		});
	}
	connectedCallback() {
		window.ucjcCampus?.version !== "1" && console.warn("[descubrimiento] sin campus v1; usando valores de reserva"), this.pintarEstructura(), this.conectarEventos(), this.pintarProductos(), this.#e.forEach((e) => e()), this.#e = [this.escucharEvento(c, this.#t)], this.notificarCampana(), this.notificarMoneda();
	}
	disconnectedCallback() {
		this.#e.forEach((e) => e()), this.#e = [];
	}
	pintarEstructura() {
		this.shadowRoot.innerHTML = `
      <style>${r}</style>

      <header class="barra-superior">
        <div class="lateral lateral-izq">
          <slot name="usuario"><span class="hueco">Usuario</span></slot>
        </div>
        <form class="barra-busqueda" role="search">
          <input type="search" name="q" placeholder="Buscar productos..." aria-label="Buscar productos" />
          <button type="submit">Buscar</button>
        </form>
        <div class="lateral lateral-der">
          <slot name="carrito"><span class="hueco">Carrito</span></slot>
        </div>
      </header>

      <div class="selector-moneda" role="group" aria-label="Seleccionar moneda">
        <span>Moneda:</span>
        <button type="button" data-moneda="EUR" aria-pressed="true">€ EUR</button>
        <button type="button" data-moneda="USD" aria-pressed="false">$ USD</button>
        <button type="button" data-moneda="GBP" aria-pressed="false">£ GBP</button>
      </div>
      <section class="franja-black-friday" aria-label="Promoción Black Friday">
        <div class="bf-titulo">
          <strong>BLACK FRIDAY</strong>
          <span>Descuentos especiales de la tienda UCJC</span>
        </div>
        <button type="button" class="boton-black-friday" aria-pressed="false">Activar Black Friday</button>
      </section>
      <div id="admin-bar-container"></div>

      <nav class="navegacion" aria-label="Categorías">
        <button data-categoria="todo" aria-current="true">Todo</button>
        ${e.map((e) => `<button data-categoria="${e.id}">${e.nombre}</button>`).join("")}
      </nav>

      <div class="cuerpo">
        <aside class="filtros" aria-label="Filtros">
          <section>
            <h3>Categoría</h3>
            ${e.map((e) => `
              <label><input type="radio" name="categoria" value="${e.id}" /> ${e.nombre}</label>
            `).join("")}
            <label><input type="radio" name="categoria" value="todo" checked /> Todas</label>
          </section>
          <section>
            <h3>Precio máximo: <span class="valor-precio">${this.formatearPrecio(this.estado.precioMax)}</span></h3>
            <input type="range" name="precio" min="0" max="${l.EUR}" step="5" value="${l.EUR}" aria-label="Precio máximo" />
          </section>
          <section>
            <h3>Talla</h3>
            <div class="tallas">
              ${t.map((e) => `<button type="button" data-talla="${e}" aria-pressed="false">${e}</button>`).join("")}
            </div>
          </section>
          <button type="button" class="limpiar">Limpiar filtros</button>
        </aside>

        <main>
          <div class="cabecera-resultados">
            <p class="contador" aria-live="polite"></p>
            <select name="orden" aria-label="Ordenar">
              <option value="relevancia">Relevancia</option>
              <option value="precio-asc">Precio: menor a mayor</option>
              <option value="precio-desc">Precio: mayor a menor</option>
              <option value="nombre">Nombre (A-Z)</option>
            </select>
          </div>
          <div class="rejilla"></div>
        </main>
      </div>

      <div id="modal-container"></div>

      <div class="aviso" role="status" aria-live="polite"></div>
    `, this.actualizarBarraAdmin(), this.actualizarModal();
	}
	actualizarBarraAdmin() {
		let e = this.estado.usuarioActivo, t = this.shadowRoot.querySelector(".lateral-izq .hueco");
		t && (t.textContent = e ? `👤 ${e.nombre || e.email}` : "Invitado", t.title = e ? `Sesión iniciada: ${e.nombre || e.email}` : "Sin sesión iniciada");
		let n = this.shadowRoot.querySelector("#admin-bar-container");
		n.innerHTML = this.estado.esAdmin ? `
      <div class="barra-admin" role="status">
        <span>⚙️ Panel de Administración (${e?.nombre || e?.email || "Admin"})</span>
        <button type="button" class="btn-admin" data-accion="nuevo-producto">+ Añadir Producto</button>
      </div>
    ` : "";
	}
	actualizarModal() {
		let t = this.shadowRoot.querySelector("#modal-container"), n = this.estado.productoSeleccionado;
		if (!n) {
			t.innerHTML = "";
			return;
		}
		let r = n.id === "nuevo";
		t.innerHTML = `
      <div class="modal-overlay" data-accion="cerrar">
        <div class="modal-contenido" role="dialog" aria-modal="true">
          <h3>${r ? "Añadir Nuevo Producto" : n.nombre}</h3>
          ${this.estado.esAdmin && (r || n.editando) ? `
                <form id="form-producto" class="form-producto">
                  <label>Nombre: <input type="text" name="nombre" value="${r ? "" : n.nombre}" required /></label>
                  <label>Precio (€): <input type="number" step="0.01" name="precioEUR" value="${r ? "" : n.precioEUR}" required /></label>
                  <label>Precio ($): <input type="number" min="0" step="0.01" name="precioUSD" value="${r ? "" : n.precioUSD}" required /></label>
                  <label>Precio (£): <input type="number" min="0" step="0.01" name="precioGBP" value="${r ? "" : n.precioGBP ?? ""}" required /></label>
                  <label>Categoría: 
                    <select name="categoria">
                      ${e.map((e) => `<option value="${e.id}" ${n.categoria === e.id ? "selected" : ""}>${e.nombre}</option>`).join("")}
                    </select>
                  </label>
                  <div class="form-acciones">
                    <button type="submit" class="btn-admin">Guardar</button>
                    <button type="button" class="btn-cerrar-modal" data-accion="cerrar">Cancelar</button>
                  </div>
                </form>
              ` : `
                <div class="precios-modal">${this.detallePrecio(n)}</div>
                <p><strong>Categoría:</strong> ${n.categoria}</p>
                <p><strong>Tallas disponibles:</strong> ${n.tallas.length > 0 ? n.tallas.join(", ") : "Única"}</p>
                <p>Vista detallada del producto dentro del micro-frontend de Descubrimiento.</p>
                ${this.estado.esAdmin ? "<button type=\"button\" class=\"btn-admin btn-editar-modal\" data-accion=\"pasar-a-editar\">Modificar / Editar este producto</button>" : ""}
                <div class="acciones-modal">
                  <button type="button" class="btn-anadir btn-anadir-modal" data-accion="anadir-modal">Añadir al carrito</button>
                  <button type="button" class="btn-cerrar-modal" data-accion="cerrar">Cerrar</button>
                </div>
              `}
        </div>
      </div>
    `;
	}
	conectarEventos() {
		let e = this.shadowRoot;
		e.querySelector(".boton-black-friday").addEventListener("click", () => {
			this.estado.modoBlackFriday = !this.estado.modoBlackFriday;
			let t = this.estado.modoBlackFriday;
			this.toggleAttribute("data-black-friday", t);
			let n = e.querySelector(".boton-black-friday");
			n.textContent = t ? "Desactivar Black Friday" : "Activar Black Friday", n.setAttribute("aria-pressed", String(t)), this.pintarProductos(), this.actualizarModal(), this.notificarCampana();
		}), e.querySelector(".selector-moneda").addEventListener("click", (t) => {
			let n = t.target.closest("button[data-moneda]");
			if (!n) return;
			this.estado.moneda = n.dataset.moneda, this.estado.precioMax = l[this.estado.moneda], e.querySelectorAll(".selector-moneda button").forEach((e) => e.setAttribute("aria-pressed", String(e.dataset.moneda === this.estado.moneda)));
			let r = e.querySelector("input[name=\"precio\"]");
			r.max = this.estado.precioMax, r.value = this.estado.precioMax, e.querySelector(".valor-precio").textContent = this.formatearPrecio(this.estado.precioMax), this.pintarProductos(), this.actualizarModal(), this.notificarMoneda();
		}), e.querySelector(".barra-busqueda").addEventListener("submit", (e) => {
			e.preventDefault(), this.estado.busqueda = e.target.q.value.trim().toLowerCase(), this.pintarProductos();
		}), e.querySelector(".navegacion").addEventListener("click", (e) => {
			let t = e.target.closest("[data-categoria]");
			t && this.cambiarCategoria(t.dataset.categoria);
		}), e.querySelectorAll("input[name=\"categoria\"]").forEach((e) => e.addEventListener("change", () => this.cambiarCategoria(e.value))), e.querySelector("input[name=\"precio\"]").addEventListener("input", (t) => {
			this.estado.precioMax = Number(t.target.value), e.querySelector(".valor-precio").textContent = this.formatearPrecio(this.estado.precioMax), this.pintarProductos();
		}), e.querySelector(".tallas").addEventListener("click", (e) => {
			let t = e.target.closest("[data-talla]");
			if (!t) return;
			let n = t.dataset.talla, r = this.estado.tallas.includes(n);
			this.estado.tallas = r ? this.estado.tallas.filter((e) => e !== n) : [...this.estado.tallas, n], t.setAttribute("aria-pressed", String(!r)), this.pintarProductos();
		}), e.querySelector("select[name=\"orden\"]").addEventListener("change", (e) => {
			this.estado.orden = e.target.value, this.pintarProductos();
		}), e.querySelector(".limpiar").addEventListener("click", () => this.limpiarFiltros()), e.addEventListener("click", (e) => {
			e.target.closest("[data-accion=\"nuevo-producto\"]") && (this.estado.productoSeleccionado = {
				id: "nuevo",
				nombre: "",
				precioEUR: 0,
				precioUSD: 0,
				precioGBP: 0,
				categoria: "ropa",
				tallas: []
			}, this.actualizarModal());
		}), e.querySelector(".rejilla").addEventListener("click", (e) => {
			let t = e.target.closest("button[data-accion]");
			if (!t) return;
			let n = t.dataset.id, r = this.estado.listaProductos.find((e) => e.id === n);
			t.dataset.accion === "anadir" && this.anadirAlCarrito(r), t.dataset.accion === "ver" && (this.estado.productoSeleccionado = {
				...r,
				editando: !1
			}, this.actualizarModal(), this.emitirSeleccion(r)), t.dataset.accion === "editar" && (this.estado.productoSeleccionado = {
				...r,
				editando: !0
			}, this.actualizarModal()), t.dataset.accion === "eliminar" && confirm(`¿Estás seguro de eliminar "${r.nombre}"?`) && (this.estado.listaProductos = this.estado.listaProductos.filter((e) => e.id !== n), this.pintarProductos(), this.mostrarAviso(`🗑️ Producto eliminado: ${r.nombre}`, "eliminado"));
		}), e.querySelector("#modal-container").addEventListener("click", (e) => {
			if (e.target.closest(".modal-contenido") && !e.target.closest("[data-accion=\"cerrar\"]")) {
				if (e.target.closest("[data-accion=\"anadir-modal\"]")) {
					let e = this.estado.productoSeleccionado, t = this.estado.listaProductos.find((t) => t.id === e.id) ?? e;
					this.anadirAlCarrito(t);
					return;
				}
				e.target.closest("[data-accion=\"pasar-a-editar\"]") && (this.estado.productoSeleccionado.editando = !0, this.actualizarModal());
				return;
			}
			let t = this.estado.productoSeleccionado && this.estado.productoSeleccionado.id !== "nuevo";
			this.estado.productoSeleccionado = null, this.actualizarModal(), t && this.emitirSeleccion(null);
		}), e.querySelector("#modal-container").addEventListener("submit", (e) => {
			if (e.preventDefault(), e.target.id === "form-producto") {
				let t = new FormData(e.target), n = t.get("nombre"), r = parseFloat(t.get("precioEUR")), i = parseFloat(t.get("precioUSD")), a = parseFloat(t.get("precioGBP"));
				if (![
					r,
					i,
					a
				].every((e) => Number.isFinite(e) && e >= 0)) return;
				let o = t.get("categoria");
				if (this.estado.productoSeleccionado.id === "nuevo") {
					let e = {
						id: `prod-${Date.now()}`,
						nombre: n,
						precioEUR: r,
						precioUSD: i,
						precioGBP: a,
						categoria: o,
						tallas: ["M", "L"]
					};
					this.estado.listaProductos.push(e);
				} else {
					let e = this.estado.productoSeleccionado.id, t = this.estado.listaProductos.find((t) => t.id === e);
					t && (t.nombre = n, t.precioEUR = r, t.precioUSD = i, t.precioGBP = a, t.categoria = o);
				}
				this.estado.productoSeleccionado = null, this.actualizarModal(), this.pintarProductos();
			}
		});
	}
	cambiarCategoria(e) {
		this.estado.categoria = e;
		let t = this.shadowRoot;
		t.querySelectorAll(".navegacion button").forEach((t) => t.setAttribute("aria-current", String(t.dataset.categoria === e))), t.querySelector(`input[name="categoria"][value="${e}"]`).checked = !0, this.pintarProductos();
	}
	limpiarFiltros() {
		let { moneda: e, listaProductos: t, usuarioActivo: n, esAdmin: r, modoBlackFriday: i } = this.estado;
		this.estado = {
			...this.estadoInicial(),
			moneda: e,
			listaProductos: t,
			usuarioActivo: n,
			esAdmin: r,
			modoBlackFriday: i,
			precioMax: l[e]
		};
		let a = this.shadowRoot;
		a.querySelector("input[name=\"q\"]").value = "", a.querySelector("input[name=\"precio\"]").max = this.estado.precioMax, a.querySelector("input[name=\"precio\"]").value = this.estado.precioMax, a.querySelector(".valor-precio").textContent = this.formatearPrecio(this.estado.precioMax), a.querySelector("select[name=\"orden\"]").value = "relevancia", a.querySelectorAll(".tallas button").forEach((e) => e.setAttribute("aria-pressed", "false")), this.cambiarCategoria("todo");
	}
	productosFiltrados() {
		let { busqueda: e, categoria: t, precioMax: n, tallas: r, orden: i, listaProductos: a } = this.estado, o = a.filter((i) => (t === "todo" || i.categoria === t) && this.precioProducto(i) <= n && (!e || i.nombre.toLowerCase().includes(e)) && (r.length === 0 || r.some((e) => i.tallas.includes(e))));
		return i === "precio-asc" && o.sort((e, t) => this.precioProducto(e) - this.precioProducto(t)), i === "precio-desc" && o.sort((e, t) => this.precioProducto(t) - this.precioProducto(e)), i === "nombre" && o.sort((e, t) => e.nombre.localeCompare(t.nombre)), o;
	}
	pintarProductos() {
		let e = this.productosFiltrados(), t = this.shadowRoot;
		t.querySelector(".contador").textContent = `${e.length} producto${e.length === 1 ? "" : "s"}`, t.querySelector(".rejilla").innerHTML = e.length ? e.map((e) => `
          <article class="tarjeta">
            <div class="imagen">Imagen</div>
            <div class="info">
              <h4>${e.nombre}</h4>
              <div class="precios-tarjeta">${this.detallePrecio(e)}</div>
              <div class="acciones">
                <button class="btn-ver" data-accion="ver" data-id="${e.id}">Ver</button>
                <button class="btn-anadir" data-accion="anadir" data-id="${e.id}">Añadir</button>
              </div>
              ${this.estado.esAdmin ? `
                    <div class="acciones-tarjeta-admin">
                      <button class="btn-editar" data-accion="editar" data-id="${e.id}">Editar</button>
                      <button class="btn-eliminar" data-accion="eliminar" data-id="${e.id}">Eliminar</button>
                    </div>
                  ` : ""}
            </div>
          </article>
        `).join("") : "<p class=\"vacio\">No hay productos con estos filtros.</p>";
	}
	emitirSeleccion(e) {
		this.emitirEvento(s, {
			productoId: e ? e.id : null,
			nombre: e ? e.nombre : null,
			precio: e ? this.precioEnEuros(e) : null,
			momento: (/* @__PURE__ */ new Date()).toISOString()
		});
	}
	anadirAlCarrito(e) {
		this.emitirEvento(i, {
			productoId: e.id,
			nombre: e.nombre,
			precio: this.precioEnEuros(e),
			cantidad: 1
		}), this.mostrarAviso(`✅ Producto añadido: ${e.nombre} — ${this.formatearPrecio(this.precioProducto(e))}`, "anadido");
	}
	mostrarAviso(e, t) {
		let n = this.shadowRoot.querySelector(".aviso");
		n.textContent = e, n.className = `aviso ${t} visible`, clearTimeout(this.temporizadorAviso), this.temporizadorAviso = setTimeout(() => n.classList.remove("visible"), 2500);
	}
};
customElements.get("ucjc-descubrimiento") || customElements.define("ucjc-descubrimiento", d);
var f = {
	nombre: "descubrimiento",
	version: "0.2.16"
};
export { i as EVENTO_ANADIR_AL_CARRITO, a as EVENTO_CAMPANA_CAMBIADA, o as EVENTO_MONEDA_CAMBIADA, s as EVENTO_SELECCION_CAMBIADA, c as EVENTO_SESION_CAMBIADA, f as default };
