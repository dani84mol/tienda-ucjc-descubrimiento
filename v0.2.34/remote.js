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
		nombreEN: "UCJC performance T-shirt",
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
		nombreEN: "Hoodie",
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
		nombreEN: "Windbreaker jacket",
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
		nombreEN: "Official football kit",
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
		nombreEN: "UCJC backpack",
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
		nombreEN: "A4 notebook",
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
		nombreEN: "Graduation mug",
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
		nombreEN: "Metal keyring",
		categoria: "regalos",
		precioEUR: 5,
		precioUSD: 5.5,
		precioGBP: 4.17,
		descuentoBF: 10,
		tallas: []
	}
], r = {
	name: "tienda-ucjc-descubrimiento",
	version: "0.2.34",
	private: !0,
	type: "module",
	scripts: {
		dev: "vite",
		build: "vite build",
		preview: "vite preview",
		test: "node --test"
	},
	devDependencies: {
		jsdom: "^29.1.1",
		vite: "^8.3.4"
	}
}, i = "\n  /* ==========================================================\n     1. TOKENS OFICIALES DEL SHELL (ucjc-presentacion-campus@1)\n     ========================================================== */\n  :host {\n    /* Marca y estados */\n    --azul: var(--ucjc-brand, #16307a);\n    --azul-claro: var(--ucjc-brand-bright, #2f6bff);\n    --azul-suave: color-mix(in srgb, var(--azul) 8%, var(--superficie));\n    --oro: var(--ucjc-brand-bright, #e9b10c);\n    --oro-brillo: color-mix(in srgb, var(--oro) 75%, var(--superficie));\n\n    /* Superficies, bordes y texto */\n    --fondo: var(--ucjc-fog, #f6f7f9);\n    --superficie: var(--ucjc-panel, #ffffff);\n    --gris: var(--ucjc-mist, #eff1f5);\n    --borde: var(--ucjc-edge, #e4e7ec);\n    --borde-fuerte: color-mix(in srgb, var(--ucjc-ink, #0b1324) 22%, var(--superficie));\n    --texto: var(--ucjc-ink, #0b1324);\n    --texto-2: var(--ucjc-muted, #5b6578);\n    --texto-3: color-mix(in srgb, var(--ucjc-muted, #5b6578) 70%, var(--superficie));\n    --texto-inverso: var(--ucjc-panel, #ffffff);\n\n    /* Semánticos */\n    --exito: var(--ucjc-leaf, #15803d);\n    --peligro: var(--ucjc-warn, #c81e1e);\n    --peligro-suave: color-mix(in srgb, var(--peligro) 8%, var(--superficie));\n    --peligro-borde: color-mix(in srgb, var(--peligro) 25%, var(--superficie));\n    --aviso: var(--ucjc-warn, #b45309);\n    --aviso-intenso: color-mix(in srgb, var(--aviso) 85%, var(--superficie));\n    --aviso-suave: color-mix(in srgb, var(--aviso) 10%, var(--superficie));\n    --aviso-borde: color-mix(in srgb, var(--aviso) 28%, var(--superficie));\n    --campana-bg: var(--ucjc-ink, #0c0c0e);\n    --campana-texto: var(--ucjc-panel, #ffffff);\n    --campana-texto-suave: color-mix(in srgb, var(--ucjc-panel, #ffffff) 68%, transparent);\n\n    /* Sistema: tipografía, radios, espaciados y curvas */\n    --fuente-sans: var(--ucjc-font-sans, \"Segoe UI\", sans-serif);\n    --fuente-display: var(--ucjc-font-display, Georgia, serif);\n    --r-sm: var(--ucjc-radius, 6px);\n    --r-md: calc(var(--ucjc-radius, 6px) * 1.5);\n    --r-lg: calc(var(--ucjc-radius, 6px) * 2);\n    --r-full: 999px;\n    --espacio: var(--ucjc-space, 0.75rem);\n    --espacio-lg: var(--ucjc-space-lg, 1.25rem);\n    --ancho-max: var(--ucjc-max, 72rem);\n    --sombra-sm: 0 1px 2px color-mix(in srgb, var(--texto) 6%, transparent);\n    --sombra-md: 0 12px 28px -12px color-mix(in srgb, var(--texto) 22%, transparent);\n    --sombra-lg: 0 28px 60px -18px color-mix(in srgb, var(--texto) 35%, transparent);\n    --rapido: 160ms var(--ucjc-ease, cubic-bezier(.22, 1, .36, 1));\n    --medio: 240ms var(--ucjc-ease, cubic-bezier(.22, 1, .36, 1));\n\n    display: block;\n    min-height: 100vh;\n    font-family: var(--fuente-sans);\n    font-size: 1rem;\n    line-height: 1.5;\n    color: var(--texto);\n    background: var(--fondo);\n    -webkit-font-smoothing: antialiased;\n  }\n\n  * { box-sizing: border-box; }\n  button, input, select { font: inherit; color: inherit; }\n\n  /* ==========================================================\n     2. CABECERA: usuario | buscador | carrito\n     ========================================================== */\n  .barra-superior {\n    position: sticky;\n    top: 0;\n    z-index: 50;\n    display: grid;\n    grid-template-columns: 180px 1fr 180px;\n    align-items: center;\n    gap: 1rem;\n    padding: var(--espacio) 2rem;\n    background:\n      radial-gradient(120% 140% at 0% 0%, color-mix(in srgb, var(--azul-claro) 35%, transparent), transparent 55%),\n      var(--azul);\n    box-shadow:\n      0 1px 0 color-mix(in srgb, var(--texto-inverso) 6%, transparent),\n      var(--sombra-md);\n  }\n  .lateral { display: flex; align-items: center; min-height: 2.5rem; color: var(--texto-inverso); }\n  .lateral-izq { justify-content: flex-start; }\n  .lateral-der { justify-content: flex-end; }\n  .hueco {\n    max-width: 100%;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    padding: .45rem .9rem;\n    border: 1px solid color-mix(in srgb, var(--texto-inverso) 18%, transparent);\n    border-radius: var(--r-full);\n    background: color-mix(in srgb, var(--texto-inverso) 8%, transparent);\n    color: color-mix(in srgb, var(--texto-inverso) 90%, transparent);\n    font-size: .85rem;\n    font-weight: 500;\n  }\n\n  .barra-busqueda {\n    position: relative;\n    display: flex;\n    align-items: center;\n    gap: .25rem;\n    max-width: 640px;\n    width: 100%;\n    margin: 0 auto;\n    padding: .3rem .3rem .3rem 2.6rem;\n    border-radius: var(--r-full);\n    background: var(--superficie);\n  }\n  .barra-busqueda::before {\n    content: \"\";\n    position: absolute;\n    left: 1rem;\n    width: 18px;\n    height: 18px;\n    background-color: var(--texto-3);\n    -webkit-mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='m20 20-3.5-3.5'/%3E%3C/svg%3E\") no-repeat center / contain;\n    mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='m20 20-3.5-3.5'/%3E%3C/svg%3E\") no-repeat center / contain;\n    pointer-events: none;\n  }\n  .barra-busqueda:focus-within {\n    box-shadow: 0 0 0 4px color-mix(in srgb, var(--azul-claro) 40%, transparent);\n  }\n  .barra-busqueda input {\n    flex: 1;\n    min-width: 0;\n    padding: .55rem .4rem;\n    border: none;\n    background: transparent;\n    color: var(--texto);\n  }\n  .barra-busqueda input::placeholder { color: var(--texto-3); }\n  .barra-busqueda input:focus-visible { outline: none; }\n  .barra-busqueda button {\n    padding: .55rem 1.3rem;\n    border: none;\n    border-radius: var(--r-full);\n    background: var(--azul);\n    color: var(--texto-inverso);\n    font-weight: 600;\n    cursor: pointer;\n  }\n  .barra-busqueda button:hover { background: var(--azul-claro); }\n  .barra-busqueda button:active { transform: scale(.96); }\n\n  /* ==========================================================\n     3. MONEDA (control segmentado)\n     ========================================================== */\n  .selector-moneda {\n    display: flex;\n    justify-content: flex-end;\n    align-items: center;\n    gap: .35rem;\n    padding: .55rem 2rem;\n    background: var(--superficie);\n    border-bottom: 1px solid var(--borde);\n    font-size: .8rem;\n    color: var(--texto-3);\n  }\n  .selector-moneda span { margin-right: .35rem; }\n  .selector-moneda button {\n    padding: .3rem var(--espacio);\n    border: 1px solid transparent;\n    border-radius: var(--r-full);\n    background: var(--gris);\n    color: var(--texto-2);\n    font-size: .8rem;\n    font-weight: 600;\n    cursor: pointer;\n  }\n  .selector-moneda button:hover { color: var(--texto); }\n  .selector-moneda button[aria-pressed=\"true\"] {\n    background: var(--superficie);\n    border-color: var(--borde);\n    color: var(--azul);\n    box-shadow: var(--sombra-sm);\n  }\n\n  /* ==========================================================\n     4. FRANJA BLACK FRIDAY\n     ========================================================== */\n  .franja-black-friday {\n    position: relative;\n    overflow: hidden;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 1rem;\n    padding: 1.1rem 2rem;\n    color: var(--campana-texto);\n    background:\n      repeating-linear-gradient(\n        -45deg,\n        color-mix(in srgb, var(--oro) 7%, transparent) 0 12px,\n        transparent 12px 24px\n      ),\n      var(--campana-bg);\n  }\n  .franja-black-friday::after {\n    content: \"\";\n    position: absolute;\n    left: 0; right: 0; bottom: 0;\n    height: 2px;\n    background: linear-gradient(90deg, transparent, var(--oro), transparent);\n  }\n  .bf-titulo { display: flex; flex-direction: column; gap: .15rem; }\n  .bf-titulo strong {\n    font-family: var(--fuente-display);\n    font-size: 1.15rem;\n    font-weight: 800;\n    letter-spacing: .16em;\n    background: linear-gradient(90deg, var(--campana-texto) 30%, var(--oro-brillo));\n    -webkit-background-clip: text;\n    background-clip: text;\n    color: transparent;\n  }\n  .bf-titulo span { color: var(--campana-texto-suave); font-size: .85rem; }\n  .boton-black-friday {\n    padding: .65rem var(--espacio-lg);\n    border: 1px solid var(--oro);\n    border-radius: var(--r-full);\n    background: var(--oro);\n    color: var(--campana-bg);\n    font-weight: 800;\n    letter-spacing: .02em;\n    cursor: pointer;\n  }\n  .boton-black-friday:hover {\n    box-shadow:\n      0 0 0 5px color-mix(in srgb, var(--oro) 22%, transparent),\n      0 0 24px color-mix(in srgb, var(--oro) 35%, transparent);\n  }\n  .boton-black-friday:active { transform: scale(.96); }\n\n  /* ==========================================================\n     5. BARRA DE SESIÓN / ADMINISTRACIÓN\n     ========================================================== */\n  .barra-admin {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 1rem;\n    padding: .6rem 2rem;\n    background: var(--azul-suave);\n    border-bottom: 1px solid var(--borde);\n    color: var(--azul);\n    font-size: .85rem;\n    font-weight: 500;\n  }\n  .btn-admin {\n    padding: .5rem 1rem;\n    border: none;\n    border-radius: var(--r-full);\n    background: var(--azul);\n    color: var(--texto-inverso);\n    font-weight: 600;\n    cursor: pointer;\n  }\n  .btn-admin:hover { background: var(--azul-claro); }\n  .btn-admin:active { transform: scale(.96); }\n\n  /* ==========================================================\n     6. CATEGORÍAS\n     ========================================================== */\n  .navegacion {\n    display: flex;\n    gap: .4rem;\n    overflow-x: auto;\n    padding: .85rem 2rem;\n    background: var(--superficie);\n    border-bottom: 1px solid var(--borde);\n    scrollbar-width: none;\n  }\n  .navegacion::-webkit-scrollbar { display: none; }\n  .navegacion button {\n    padding: .45rem 1rem;\n    border: 1px solid var(--borde);\n    border-radius: var(--r-full);\n    background: var(--superficie);\n    color: var(--texto-2);\n    font-size: .9rem;\n    font-weight: 500;\n    white-space: nowrap;\n    cursor: pointer;\n  }\n  .navegacion button:hover { border-color: var(--borde-fuerte); color: var(--texto); }\n  .navegacion button:active { transform: scale(.96); }\n  .navegacion button[aria-current=\"true\"] {\n    background: var(--texto);\n    border-color: var(--texto);\n    color: var(--superficie);\n    font-weight: 600;\n  }\n\n  /* ==========================================================\n     7. CUERPO: filtros + resultados\n     ========================================================== */\n  .cuerpo {\n    display: grid;\n    grid-template-columns: 236px 1fr;\n    gap: 2.5rem;\n    max-width: var(--ancho-max);\n    margin: 0 auto;\n    padding: 2rem 2rem 4rem;\n  }\n\n  .filtros {\n    position: sticky;\n    top: 5.5rem;\n    align-self: start;\n    display: flex;\n    flex-direction: column;\n  }\n  .filtros section { padding: var(--espacio-lg) 0; border-bottom: 1px solid var(--borde); }\n  .filtros section:first-child { padding-top: 0; }\n  .filtros h3 {\n    display: flex;\n    justify-content: space-between;\n    align-items: baseline;\n    margin: 0 0 var(--espacio);\n    font-size: .72rem;\n    font-weight: 700;\n    letter-spacing: .1em;\n    text-transform: uppercase;\n    color: var(--texto-3);\n  }\n  .valor-precio {\n    font-size: .9rem;\n    font-weight: 700;\n    letter-spacing: 0;\n    text-transform: none;\n    color: var(--texto);\n    font-variant-numeric: tabular-nums;\n  }\n  .filtros label {\n    display: flex;\n    align-items: center;\n    gap: .6rem;\n    margin: 0 -.5rem;\n    padding: .4rem .5rem;\n    border-radius: var(--r-sm);\n    color: var(--texto-2);\n    cursor: pointer;\n  }\n  .filtros label:hover { background: var(--gris); color: var(--texto); }\n  .filtros label:has(input:checked) { color: var(--texto); font-weight: 600; }\n  .filtros input[type=\"radio\"] { width: 1rem; height: 1rem; margin: 0; accent-color: var(--azul); }\n  .filtros input[type=\"range\"] { width: 100%; accent-color: var(--azul); cursor: pointer; }\n\n  .tallas { display: grid; grid-template-columns: repeat(5, 1fr); gap: .4rem; }\n  .tallas button {\n    padding: .5rem 0;\n    border: 1px solid var(--borde);\n    border-radius: var(--r-sm);\n    background: var(--superficie);\n    color: var(--texto-2);\n    font-size: .82rem;\n    font-weight: 600;\n    cursor: pointer;\n  }\n  .tallas button:hover { border-color: var(--borde-fuerte); color: var(--texto); }\n  .tallas button:active { transform: scale(.94); }\n  .tallas button[aria-pressed=\"true\"] {\n    background: var(--texto);\n    border-color: var(--texto);\n    color: var(--superficie);\n  }\n\n  .limpiar {\n    margin-top: var(--espacio-lg);\n    padding: .6rem;\n    border: none;\n    border-radius: var(--r-sm);\n    background: transparent;\n    color: var(--azul-claro);\n    font-weight: 600;\n    text-align: left;\n    cursor: pointer;\n  }\n  .limpiar:hover { background: var(--azul-suave); }\n\n  .cabecera-resultados {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: 1rem;\n    margin-bottom: var(--espacio-lg);\n  }\n  .cabecera-resultados p {\n    margin: 0;\n    font-size: .9rem;\n    font-weight: 600;\n    color: var(--texto-2);\n    font-variant-numeric: tabular-nums;\n  }\n  .cabecera-resultados select {\n    appearance: none;\n    padding: .5rem 2.2rem .5rem .9rem;\n    border: 1px solid var(--borde);\n    border-radius: var(--r-full);\n    background-color: var(--superficie);\n    color: var(--texto);\n    font-size: .85rem;\n    font-weight: 500;\n    cursor: pointer;\n  }\n  .cabecera-resultados select:hover { border-color: var(--borde-fuerte); }\n\n  /* ==========================================================\n     8. REJILLA Y TARJETAS DE PRODUCTO\n     ========================================================== */\n  .rejilla {\n    display: grid;\n    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n    gap: 1.5rem var(--espacio-lg);\n  }\n  .tarjeta {\n    display: flex;\n    flex-direction: column;\n    padding: .6rem;\n    border: 1px solid var(--borde);\n    border-radius: var(--r-lg);\n    background: var(--superficie);\n    box-shadow: var(--sombra-sm);\n  }\n  :host([data-densidad=\"compacta\"]) .rejilla {\n    grid-template-columns: repeat(auto-fill, minmax(min(100%, 180px), 1fr));\n    gap: calc(var(--espacio) / 2);\n  }\n  :host([data-densidad=\"compacta\"]) .tarjeta { padding: calc(var(--espacio) / 3); }\n  :host([data-densidad=\"compacta\"]) .tarjeta .imagen { aspect-ratio: 2 / 1; }\n  :host([data-densidad=\"compacta\"]) .tarjeta .info {\n    gap: calc(var(--espacio) / 4);\n    padding: calc(var(--espacio) / 2) calc(var(--espacio) / 4);\n  }\n  :host([data-densidad=\"compacta\"]) .tarjeta .acciones { padding-top: calc(var(--espacio) / 2); }\n  .tarjeta:hover {\n    transform: translateY(-4px);\n    border-color: var(--borde-fuerte);\n    box-shadow: var(--sombra-md);\n  }\n\n  .tarjeta .imagen {\n    position: relative;\n    aspect-ratio: 4 / 5;\n    border-radius: var(--r-md);\n    font-size: 0;\n    background: linear-gradient(160deg, var(--fondo), var(--gris));\n  }\n  .tarjeta .imagen::after {\n    content: \"\";\n    position: absolute;\n    inset: 0;\n    margin: auto;\n    width: 44px;\n    height: 44px;\n    background-color: var(--texto-3);\n    -webkit-mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.4' stroke-linejoin='round'%3E%3Cpath d='M5 8h14l-1 12H6L5 8Z'/%3E%3Cpath d='M9 8V6a3 3 0 0 1 6 0v2'/%3E%3C/svg%3E\") no-repeat center / contain;\n    mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.4' stroke-linejoin='round'%3E%3Cpath d='M5 8h14l-1 12H6L5 8Z'/%3E%3Cpath d='M9 8V6a3 3 0 0 1 6 0v2'/%3E%3C/svg%3E\") no-repeat center / contain;\n  }\n  .tarjeta:hover .imagen { transform: scale(1.015); }\n\n  .tarjeta .info { display: flex; flex-direction: column; gap: .35rem; flex: 1; padding: .9rem .4rem .3rem; }\n  .tarjeta h4 {\n    margin: 0;\n    font-size: .98rem;\n    font-weight: 600;\n    line-height: 1.35;\n    letter-spacing: -.005em;\n    display: -webkit-box;\n    -webkit-line-clamp: 2;\n    -webkit-box-orient: vertical;\n    overflow: hidden;\n  }\n  .tarjeta .precio {\n    font-size: 1.15rem;\n    font-weight: 700;\n    letter-spacing: -.01em;\n    color: var(--texto);\n    font-variant-numeric: tabular-nums;\n  }\n  .tarjeta .acciones { display: flex; gap: .45rem; margin-top: auto; padding-top: var(--espacio); }\n  .tarjeta .acciones button {\n    padding: .6rem .5rem;\n    border-radius: var(--r-md);\n    font-size: .85rem;\n    font-weight: 600;\n    cursor: pointer;\n  }\n  .tarjeta .acciones button:active { transform: scale(.96); }\n  .btn-ver { flex: 0 0 auto; min-width: 4.5rem; border: 1px solid var(--borde); background: var(--superficie); color: var(--texto); }\n  .btn-ver:hover { border-color: var(--borde-fuerte); background: var(--gris); }\n  .btn-anadir { flex: 1; border: 1px solid var(--azul); background: var(--azul); color: var(--texto-inverso); }\n  .btn-anadir::before { content: \"+ \"; font-weight: 700; }\n  .btn-anadir:hover { background: var(--azul-claro); border-color: var(--azul-claro); }\n\n  .acciones-tarjeta-admin { display: flex; gap: .4rem; margin-top: .4rem; }\n  .btn-editar, .btn-eliminar {\n    flex: 1;\n    padding: .42rem;\n    border-radius: var(--r-sm);\n    font-size: .78rem;\n    font-weight: 600;\n    cursor: pointer;\n  }\n  .btn-editar { background: var(--aviso-suave); color: var(--aviso); border: 1px solid var(--aviso-borde); }\n  .btn-editar:hover { background: var(--aviso-intenso); border-color: var(--aviso-intenso); color: var(--texto-inverso); }\n  .btn-eliminar { background: var(--peligro-suave); color: var(--peligro); border: 1px solid var(--peligro-borde); }\n  .btn-eliminar:hover { background: var(--peligro); border-color: var(--peligro); color: var(--texto-inverso); }\n\n  .vacio {\n    grid-column: 1 / -1;\n    padding: 4rem 1rem;\n    border: 1.5px dashed var(--borde-fuerte);\n    border-radius: var(--r-lg);\n    text-align: center;\n    color: var(--texto-2);\n    font-weight: 500;\n  }\n\n  .precios-tarjeta, .precios-modal { display: flex; align-items: baseline; flex-wrap: wrap; gap: .25rem .55rem; }\n  .precio-anterior { text-decoration: line-through; color: var(--texto-3); font-size: .85rem; }\n  .tarjeta .precio.precio-rebajado,\n  .modal-contenido .precio.precio-rebajado { color: var(--peligro); font-weight: 800; }\n  .descuento-bf {\n    align-self: center;\n    padding: .12rem .5rem;\n    border-radius: var(--r-full);\n    background: var(--peligro);\n    color: var(--texto-inverso);\n    font-size: .7rem;\n    font-weight: 800;\n    letter-spacing: .02em;\n  }\n\n  /* ==========================================================\n     9. MODAL Y AVISO FLOTANTE\n     ========================================================== */\n  .modal-overlay {\n    position: fixed;\n    inset: 0;\n    z-index: 1000;\n    display: grid;\n    place-items: center;\n    padding: 1rem;\n    background: color-mix(in srgb, var(--texto) 50%, transparent);\n    backdrop-filter: blur(6px);\n  }\n  .modal-contenido {\n    display: flex;\n    flex-direction: column;\n    gap: .9rem;\n    width: 100%;\n    max-width: 520px;\n    max-height: calc(100vh - 2rem);\n    overflow-y: auto;\n    padding: 2rem;\n    border-radius: var(--r-lg);\n    background: var(--superficie);\n    box-shadow: var(--sombra-lg);\n  }\n  .modal-contenido h3 {\n    margin: 0;\n    font-family: var(--fuente-display);\n    font-size: 1.5rem;\n    font-weight: 700;\n    letter-spacing: -.015em;\n    color: var(--texto);\n  }\n  .modal-contenido p { margin: 0; color: var(--texto-2); }\n  .modal-contenido p strong { color: var(--texto); font-weight: 600; }\n  .modal-contenido .precio { font-size: 1.6rem; font-weight: 800; letter-spacing: -.02em; color: var(--azul); }\n  .modal-contenido label { display: flex; flex-direction: column; gap: .35rem; font-size: .82rem; font-weight: 600; color: var(--texto-2); }\n  .modal-contenido input, .modal-contenido select {\n    border: 1px solid var(--borde);\n    border-radius: var(--r-sm);\n    background: var(--superficie);\n    color: var(--texto);\n  }\n  .modal-contenido input:focus, .modal-contenido select:focus {\n    outline: none;\n    border-color: var(--azul-claro);\n    box-shadow: 0 0 0 3px color-mix(in srgb, var(--azul-claro) 20%, transparent);\n  }\n\n  .form-producto {\n    display: flex;\n    flex-direction: column;\n    gap: var(--espacio);\n  }\n  .form-producto input,\n  .form-producto select {\n    width: 100%;\n    padding: 0.4rem;\n  }\n  .form-acciones {\n    display: flex;\n    gap: 0.5rem;\n    margin-top: var(--espacio-lg);\n  }\n  .form-acciones button {\n    flex: 1;\n    margin-top: 0;\n  }\n  .btn-editar-modal {\n    margin-top: 0.5rem;\n  }\n\n  .btn-cerrar-modal {\n    margin-top: .5rem;\n    padding: .7rem;\n    border: 1px solid var(--borde);\n    border-radius: var(--r-full);\n    background: var(--gris);\n    color: var(--texto);\n    font-weight: 600;\n    cursor: pointer;\n  }\n  .btn-cerrar-modal:hover { background: var(--borde); }\n  .acciones-modal { display: flex; flex-direction: column; gap: .5rem; margin-top: .5rem; }\n  .acciones-modal .btn-cerrar-modal { margin-top: 0; }\n  .btn-anadir-modal { width: 100%; padding: .7rem; border-radius: var(--r-full); font: inherit; font-weight: 600; cursor: pointer; }\n\n  .pago-en-curso {\n    display: flex; flex-wrap: wrap; align-items: center; gap: var(--ucjc-space, 0.75rem);\n    margin: var(--ucjc-space, 0.75rem) var(--ucjc-space-lg, 1.25rem) 0;\n    padding: var(--ucjc-space, 0.75rem) var(--ucjc-space-lg, 1.25rem);\n    border-radius: var(--ucjc-radius, 6px);\n    background: var(--ucjc-brand-bright, #146b7a);\n    color: var(--ucjc-panel, #fbfcfb);\n  }\n\n  /* Estado sincronizado de la lista de pedidos (Datos) */\n  .lista-pedidos {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: var(--espacio);\n    margin: var(--espacio) var(--espacio-lg) 0;\n    padding: var(--espacio) var(--espacio-lg);\n    border: 1px solid var(--aviso-borde);\n    border-radius: var(--r-md);\n    background: var(--aviso-suave);\n    color: var(--texto);\n    font-size: .9rem;\n    font-weight: 500;\n  }\n  .lista-pedidos[hidden] {\n    display: none;\n  }\n  .pago-en-curso[hidden] { display: none; }\n  .pago-en-curso small { flex: 1 1 14rem; }\n  .pago-en-curso button {\n    font: inherit; font-weight: 700; cursor: pointer;\n    padding: 0.4rem var(--ucjc-space, 0.75rem);\n    border: 1px solid var(--ucjc-panel, #fbfcfb); border-radius: var(--ucjc-radius, 6px);\n    background: var(--ucjc-panel, #fbfcfb); color: var(--ucjc-brand, #0b3d4a);\n  }\n  .btn-anadir:disabled { cursor: not-allowed; opacity: 0.5; }\n\n  .aviso {\n    position: fixed;\n    bottom: 1.5rem;\n    left: 50%;\n    transform: translate(-50%, 1rem);\n    padding: var(--espacio) var(--espacio-lg);\n    border-radius: var(--r-md);\n    color: var(--texto-inverso);\n    font-weight: 600;\n    box-shadow: var(--sombra-md);\n    opacity: 0;\n    pointer-events: none;\n    transition: opacity var(--medio), transform var(--medio);\n    z-index: 2000;\n  }\n  .aviso.visible { opacity: 1; transform: translate(-50%, 0); }\n  .aviso.anadido { background: var(--exito); }\n  .aviso.eliminado { background: var(--peligro); }\n\n  /* ==========================================================\n     10. FOCO Y ANIMACIONES\n     ========================================================== */\n  button:focus-visible, input:focus-visible, select:focus-visible {\n    outline: 2px solid var(--azul-claro);\n    outline-offset: 2px;\n  }\n\n  @media (prefers-reduced-motion: no-preference) {\n    .barra-busqueda,\n    .modal-contenido input,\n    .modal-contenido select { transition: border-color var(--rapido), box-shadow var(--rapido); }\n    .barra-busqueda button,\n    .btn-admin { transition: background var(--rapido), transform var(--rapido); }\n    .selector-moneda button { transition: background var(--rapido), color var(--rapido), box-shadow var(--rapido); }\n    .boton-black-friday { transition: transform var(--rapido), box-shadow var(--rapido), background var(--rapido); }\n    .navegacion button,\n    .tallas button,\n    .tarjeta .acciones button { transition: background var(--rapido), color var(--rapido), border-color var(--rapido), transform var(--rapido); }\n    .filtros label { transition: background var(--rapido), color var(--rapido); }\n    .limpiar,\n    .btn-cerrar-modal { transition: background var(--rapido); }\n    .cabecera-resultados select { transition: border-color var(--rapido); }\n    .btn-editar,\n    .btn-eliminar { transition: background var(--rapido), color var(--rapido), border-color var(--rapido); }\n    .tarjeta {\n      transition: transform var(--medio), box-shadow var(--medio), border-color var(--medio);\n      animation: entrar 320ms var(--ucjc-ease, cubic-bezier(.22, 1, .36, 1)) both;\n    }\n    .tarjeta:nth-child(2) { animation-delay: 30ms; }\n    .tarjeta:nth-child(3) { animation-delay: 60ms; }\n    .tarjeta:nth-child(4) { animation-delay: 90ms; }\n    .tarjeta:nth-child(n+5) { animation-delay: 120ms; }\n    .tarjeta .imagen { transition: transform var(--medio); }\n    .modal-overlay { animation: aparecer 180ms var(--ucjc-ease, ease-out); }\n    .modal-contenido { animation: subir 260ms var(--ucjc-ease, cubic-bezier(.22, 1, .36, 1)); }\n  }\n\n  @keyframes entrar { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }\n  @keyframes aparecer { from { opacity: 0; } to { opacity: 1; } }\n  @keyframes subir { from { opacity: 0; transform: translateY(14px) scale(.98); } to { opacity: 1; transform: none; } }\n\n  /* ==========================================================\n     11. TEMA BLACK FRIDAY\n     ========================================================== */\n  :host([data-black-friday]) .barra-superior {\n    background:\n      radial-gradient(120% 140% at 0% 0%, color-mix(in srgb, var(--oro) 18%, transparent), transparent 55%),\n      var(--campana-bg);\n  }\n  :host([data-black-friday]) .barra-busqueda { background-color: var(--gris); }\n  :host([data-black-friday]) .barra-busqueda button,\n  :host([data-black-friday]) .btn-anadir,\n  :host([data-black-friday]) .btn-admin {\n    background: var(--oro);\n    border-color: var(--oro);\n    color: var(--campana-bg);\n  }\n  :host([data-black-friday]) .btn-anadir:hover,\n  :host([data-black-friday]) .btn-admin:hover {\n    background: var(--oro-brillo);\n    border-color: var(--oro-brillo);\n  }\n  :host([data-black-friday]) .selector-moneda button[aria-pressed=\"true\"] { color: var(--oro); }\n  :host([data-black-friday]) .navegacion button[aria-current=\"true\"],\n  :host([data-black-friday]) .tallas button[aria-pressed=\"true\"] {\n    background: var(--oro);\n    border-color: var(--oro);\n    color: var(--campana-bg);\n  }\n  :host([data-black-friday]) .tarjeta:hover {\n    box-shadow: var(--sombra-lg), 0 0 0 1px color-mix(in srgb, var(--oro) 25%, transparent);\n  }\n  :host([data-black-friday]) .tarjeta .precio.precio-rebajado,\n  :host([data-black-friday]) .modal-contenido .precio { color: var(--oro); }\n  :host([data-black-friday]) .descuento-bf { background: var(--oro); color: var(--campana-bg); }\n  :host([data-black-friday]) .barra-admin { color: var(--texto-2); border-color: var(--borde); }\n  :host([data-black-friday]) .limpiar { color: var(--oro); }\n  :host([data-black-friday]) .boton-black-friday { background: transparent; color: var(--oro); }\n  :host([data-black-friday]) .boton-black-friday:hover {\n    background: color-mix(in srgb, var(--oro) 12%, transparent);\n  }\n\n  /* ==========================================================\n     12. RESPONSIVE\n     ========================================================== */\n  @media (max-width: 960px) {\n    .barra-superior { padding: .8rem var(--espacio-lg); grid-template-columns: 140px 1fr 140px; }\n    .selector-moneda, .franja-black-friday, .barra-admin, .navegacion { padding-left: var(--espacio-lg); padding-right: var(--espacio-lg); }\n    .cuerpo { grid-template-columns: 200px 1fr; gap: 1.5rem; padding: 1.5rem var(--espacio-lg) 3rem; }\n  }\n  @media (max-width: 700px) {\n    .barra-superior { position: static; grid-template-columns: 1fr 1fr; padding: var(--espacio) 1rem; }\n    .barra-busqueda { grid-column: 1 / -1; grid-row: 2; }\n    .selector-moneda, .franja-black-friday, .barra-admin, .navegacion { padding-left: 1rem; padding-right: 1rem; }\n    .cuerpo { grid-template-columns: 1fr; padding: 1rem 1rem 3rem; }\n    .filtros { position: static; }\n    .rejilla { grid-template-columns: repeat(2, 1fr); gap: .85rem; }\n    :host([data-densidad=\"compacta\"]) .rejilla { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n    .tarjeta { padding: .45rem; }\n    .tarjeta .acciones { flex-direction: column; }\n    .btn-ver { min-width: 0; }\n  }\n\n  /* ==========================================================\n     13. INDICADOR DE PRODUCTO EN CARRITO (carrito-cambiado@1/@2)\n     ========================================================== */\n  .badge-carrito {\n    position: absolute;\n    top: .5rem;\n    right: .5rem;\n    z-index: 2;\n    padding: .2rem .55rem;\n    border-radius: var(--r-full);\n    background: var(--exito);\n    color: var(--texto-inverso);\n    font-size: .72rem;\n    font-weight: 700;\n    letter-spacing: .01em;\n    box-shadow: var(--sombra-sm);\n  }\n  .estado-carrito-modal {\n    display: inline-flex;\n    align-items: center;\n    gap: .35rem;\n    align-self: flex-start;\n    padding: .3rem .75rem;\n    border-radius: var(--r-full);\n    background: color-mix(in srgb, var(--exito) 12%, var(--superficie));\n    color: var(--exito);\n    font-size: .85rem;\n    font-weight: 700;\n  }\n\n  .cabecera-fija {\n    position: sticky;\n    top: 0;\n    z-index: 10;\n    background: var(--ucjc-fog, #f6f7f9);\n  }\n", a = "ucjc:identidad:preferencias-cambiadas@1", o = {
	idioma: "es",
	densidad: "comoda"
}, s = new Map(Object.entries({
	Buscar: "Search",
	"Buscar productos": "Search products",
	Carrito: "Cart",
	"Seleccionar moneda": "Select currency",
	Moneda: "Currency",
	"Promoción Black Friday": "Black Friday promotion",
	"Descuentos especiales de la tienda UCJC": "Special discounts at the UCJC store",
	"Activar Black Friday": "Enable Black Friday",
	"Desactivar Black Friday": "Disable Black Friday",
	Categorías: "Categories",
	Todo: "All",
	Todas: "All",
	Ropa: "Clothing",
	Deporte: "Sports",
	Material: "Supplies",
	Regalos: "Gifts",
	Filtros: "Filters",
	Categoría: "Category",
	"Precio máximo": "Maximum price",
	Talla: "Size",
	"Limpiar filtros": "Clear filters",
	Ordenar: "Sort by",
	Relevancia: "Relevance",
	"Precio: menor a mayor": "Price: low to high",
	"Precio: mayor a menor": "Price: high to low",
	"Nombre (A-Z)": "Name (A-Z)",
	Invitado: "Guest",
	"Sesión iniciada": "Signed in",
	"Sin sesión iniciada": "Signed out",
	"Panel de Administración": "Administration panel",
	"Añadir Producto": "Add product",
	"Añadir Nuevo Producto": "Add new product",
	Nombre: "Name",
	Precio: "Price",
	"Descuento Black Friday (%)": "Black Friday discount (%)",
	Guardar: "Save",
	Cancelar: "Cancel",
	"Tallas disponibles": "Available sizes",
	Única: "One size",
	"Vista detallada del producto dentro del micro-frontend de Descubrimiento.": "Product details from the Discovery catalogue.",
	"Modificar / Editar este producto": "Edit this product",
	"Añadir al carrito": "Add to cart",
	Cerrar: "Close",
	Editar: "Edit",
	Eliminar: "Delete",
	"¿Eliminar este producto?": "Delete this product?",
	"Producto eliminado": "Product deleted",
	"Producto añadido": "Product added",
	producto: "product",
	productos: "products",
	Imagen: "Image",
	Ver: "View",
	Añadir: "Add",
	"No hay productos con estos filtros.": "No products match these filters.",
	"Pago en curso": "Payment in progress",
	artículo: "item",
	artículos: "items",
	"«Añadir» está en pausa para no duplicar el pedido.": "“Add” is paused so the order is not duplicated.",
	"Seguir comprando": "Keep shopping",
	"Pedidos sincronizados": "Synchronized orders",
	"Último pedido": "Latest order",
	"Todavía no tienes pedidos.": "You do not have any orders yet.",
	"Sesión cerrada. La lista de pedidos está vacía.": "Session closed. The order list is empty.",
	"En el carrito": "In cart",
	"Ya está en tu carrito": "Already in your cart"
}));
function c(e, t) {
	return e === "en" ? s.get(t) ?? t : t;
}
function l(e) {
	if (typeof e != "string") return !1;
	let t = /^(\d{4}-\d{2}-\d{2})(?:T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:[.,]\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):?[0-5]\d)?)?$/.exec(e);
	if (!t) return !1;
	let n = /* @__PURE__ */ new Date(t[1] + "T00:00:00Z");
	return Number.isFinite(n.getTime()) && n.toISOString().startsWith(t[1] + "T");
}
function u(e) {
	if (!e || typeof e.idioma != "string" || !["comoda", "compacta"].includes(e.densidad) || !l(e.momento)) return null;
	try {
		let { language: t } = new Intl.Locale(e.idioma);
		return {
			idioma: t === "en" ? "en" : "es",
			densidad: e.densidad
		};
	} catch (e) {
		if (e instanceof RangeError) return null;
		throw e;
	}
}
// src/main.js
var d = "ucjc:descubrimiento:anadir-al-carrito@1", f = "ucjc:descubrimiento:anadir-al-carrito@2", p = "ucjc:descubrimiento:campana-cambiada@1", m = "ucjc:descubrimiento:moneda-cambiada@1", h = "ucjc:descubrimiento:seleccion-cambiada@1", g = "ucjc:identidad:sesion-cambiada@1", _ = "ucjc:datos:lista-pedidos-cambiada@1", v = "ucjc:datos:lista-pedidos-cambiada@2", y = "ucjc:compra:checkout-iniciado@1", b = "ucjc:compra:carrito-cambiado@1", x = "ucjc:compra:carrito-cambiado@2", S = "ucjc:compra:pedido-confirmado@2", C = [
	"EUR",
	"USD",
	"GBP"
], w = /* @__PURE__ */ new Set([
	"carga",
	"pedido",
	"logout",
	"login"
]), T = {
	EUR: 60,
	USD: 70,
	GBP: 50
}, E = 1.1014, D = .8345, O = class extends HTMLElement {
	#e = [];
	#t = null;
	#n = /* @__PURE__ */ new Map();
	constructor() {
		super(), this.attachShadow({ mode: "open" }), this.estado = this.estadoInicial();
	}
	estadoInicial() {
		return {
			idioma: o.idioma,
			densidad: o.densidad,
			busqueda: "",
			categoria: "todo",
			precioMax: T.EUR,
			moneda: "EUR",
			modoBlackFriday: !1,
			tallas: [],
			orden: "relevancia",
			productoSeleccionado: null,
			usuarioActivo: null,
			esAdmin: !1,
			pagoEnCurso: null,
			listaPedidos: null,
			carritoLineas: /* @__PURE__ */ new Map(),
			listaProductos: n.map((e) => ({
				...e,
				tallas: [...e.tallas]
			}))
		};
	}
	emitirEvento(e, t) {
		console.log("[evento ucjc]", e, t), window.ucjcCampus?.version === "1" && typeof window.ucjcCampus.emitir == "function" ? window.ucjcCampus.emitir(e, t) : window.dispatchEvent(new CustomEvent(e, { detail: t }));
	}
	escucharEvento(e, t) {
		return window.ucjcCampus?.version === "1" && typeof window.ucjcCampus.escuchar == "function" ? window.ucjcCampus.escuchar(e, t) : (window.addEventListener(e, t), () => window.removeEventListener(e, t));
	}
	#r = (e) => {
		let t = u(e.detail);
		if (!t) {
			console.warn("[evento ucjc]", a, "Preferencias incorrectas", e.detail);
			return;
		}
		console.log("[evento ucjc]", a, e.detail);
		let n = this.estado.idioma !== t.idioma;
		Object.assign(this.estado, t), this.setAttribute("data-densidad", t.densidad), n && this.actualizarIdioma();
	};
	nombreVisible(e) {
		return this.estado.idioma === "en" ? e.nombreEN ?? e.nombre : e.nombre;
	}
	t(e) {
		return c(this.estado.idioma, e);
	}
	#i = (e) => {
		let t = e.detail || {}, n = t.autenticado === !0 && t.usuario && t.usuario.id != null ? t.usuario : null;
		this.estado.usuarioActivo = n, this.estado.esAdmin = !!n?.email?.includes("admin"), this.actualizarBarraAdmin(), this.pintarProductos();
	};
	#a = (e) => {
		let t = e.detail || {};
		Number.isInteger(t.totalLineas) && t.totalLineas >= 1 && Number.isFinite(t.totalImporte) && t.totalImporte >= 0 && C.includes(t.moneda) && typeof t.momento == "string" && !Number.isNaN(Date.parse(t.momento)) ? (console.log("[evento ucjc]", y, t), this.estado.pagoEnCurso = {
			totalLineas: t.totalLineas,
			totalImporte: t.totalImporte,
			moneda: t.moneda
		}, this.pintarPago(), this.pintarProductos(), this.actualizarModal()) : console.warn("[evento ucjc]", y, "Datos que no cumplen el contrato; se ignora", t);
	};
	#o = (e) => {
		let t = e.detail || {};
		typeof t.pedidoId == "string" && t.pedidoId.length > 0 && typeof t.usuarioId == "string" && t.usuarioId.length > 0 && typeof t.creadoEn == "string" && !Number.isNaN(Date.parse(t.creadoEn)) && C.includes(t.moneda) && typeof t.total == "number" && Number.isFinite(t.total) && Array.isArray(t.lineas) ? (console.log("[evento ucjc]", S, t), this.estado.pagoEnCurso && (this.estado.pagoEnCurso = null, this.pintarPago(), this.pintarProductos(), this.actualizarModal())) : console.warn("[evento ucjc]", S, "Datos que no cumplen el contrato; se ignora", t);
	};
	#s = () => {
		this.estado.pagoEnCurso && (this.estado.pagoEnCurso = null, this.pintarPago(), this.pintarProductos(), this.actualizarModal());
	};
	#c(e, { version2: t = !1 } = {}) {
		return !(!e || typeof e != "object" || Array.isArray(e) || !((typeof e.usuarioId == "string" || e.usuarioId === null) && typeof e.totalPedidos == "number" && Number.isInteger(e.totalPedidos) && e.totalPedidos >= 0 && (typeof e.ultimoPedidoId == "string" || e.ultimoPedidoId === null) && typeof e.momento == "string" && !Number.isNaN(Date.parse(e.momento))) || e.totalPedidos === 0 && e.ultimoPedidoId !== null || e.totalPedidos > 0 && e.ultimoPedidoId === null || e.usuarioId === null && (e.totalPedidos !== 0 || e.ultimoPedidoId !== null) || t && (!w.has(e.causa) || !Number.isInteger(e.revision) || e.revision < 1));
	}
	#l = (e) => {
		let t = e.detail || {};
		this.#c(t, { version2: !1 }) ? (console.log("[evento ucjc]", _, t), this.estado.listaPedidos = {
			usuarioId: t.usuarioId,
			totalPedidos: t.totalPedidos,
			ultimoPedidoId: t.ultimoPedidoId,
			momento: t.momento
		}, this.pintarListaPedidos()) : console.warn("[evento ucjc]", _, "Datos que no cumplen el contrato; se ignora", t);
	};
	#u = (e) => {
		let t = e.detail || {};
		if (!this.#c(t, { version2: !0 })) {
			console.warn("[evento ucjc]", v, "Datos que no cumplen el contrato; se ignora", t);
			return;
		}
		let n = t.usuarioId ?? "__null__", r = this.#n.get(n) ?? 0;
		t.revision <= r || (this.#n.set(n, t.revision), console.log("[evento ucjc]", v, t), this.estado.listaPedidos = {
			usuarioId: t.usuarioId,
			totalPedidos: t.totalPedidos,
			ultimoPedidoId: t.ultimoPedidoId,
			momento: t.momento,
			causa: t.causa,
			revision: t.revision
		}, this.pintarListaPedidos());
	};
	#d(e, t, { exigirMoneda: n = !1 } = {}) {
		if (!(Array.isArray(e.lineas) && e.lineas.every((e) => e && typeof e.productoId == "string" && e.productoId.length > 0 && typeof e.nombre == "string" && typeof e.precio == "number" && Number.isFinite(e.precio) && Number.isInteger(e.cantidad) && e.cantidad >= 1) && Number.isInteger(e.totalLineas) && e.totalLineas >= 0 && (!n || C.includes(e.moneda)) && typeof e.momento == "string" && !Number.isNaN(Date.parse(e.momento)))) {
			console.warn("[evento ucjc]", t, "Datos que no cumplen el contrato; se ignora", e);
			return;
		}
		console.log("[evento ucjc]", t, e);
		let r = /* @__PURE__ */ new Map();
		for (let t of e.lineas) r.set(t.productoId, (r.get(t.productoId) ?? 0) + t.cantidad);
		this.estado.carritoLineas = r, e.totalLineas === 0 && this.estado.pagoEnCurso && (this.estado.pagoEnCurso = null, this.pintarPago()), this.pintarProductos(), this.actualizarModal();
	}
	#f = (e) => {
		this.#d(e.detail || {}, b, { exigirMoneda: !1 });
	};
	#p = (e) => {
		this.#d(e.detail || {}, x, { exigirMoneda: !0 });
	};
	seguirComprando() {
		this.estado.pagoEnCurso = null, this.pintarPago(), this.pintarProductos(), this.actualizarModal(), window.dispatchEvent(new CustomEvent("ucjc:interno:seguir-comprando"));
	}
	pintarPago() {
		let e = this.shadowRoot.querySelector(".pago-en-curso"), t = this.estado.pagoEnCurso;
		if (!e) return;
		if (e.hidden = !t, !t) {
			e.innerHTML = "";
			return;
		}
		let n = new Intl.NumberFormat(this.estado.idioma === "en" ? "en-GB" : "es-ES", {
			style: "currency",
			currency: t.moneda
		}).format(t.totalImporte), r = `${t.totalLineas} ${this.t(t.totalLineas === 1 ? "artículo" : "artículos")}`;
		e.innerHTML = `
      <span>💳 <strong>${this.t("Pago en curso")}</strong>: ${r} · ${n}</span>
      <small>${this.t("«Añadir» está en pausa para no duplicar el pedido.")}</small>
      <button type="button" data-accion="seguir-comprando">${this.t("Seguir comprando")}</button>`;
	}
	pintarListaPedidos() {
		let e = this.shadowRoot.querySelector(".lista-pedidos"), t = this.estado.listaPedidos;
		if (!e) return;
		if (e.hidden = !t, !t) {
			e.textContent = "";
			return;
		}
		if (t.usuarioId === null && t.totalPedidos === 0) {
			e.textContent = `📦 ${this.t("Sesión cerrada. La lista de pedidos está vacía.")}`;
			return;
		}
		if (t.totalPedidos === 0) {
			e.textContent = `📦 ${this.t("Todavía no tienes pedidos.")}`;
			return;
		}
		let n = this.t("Pedidos sincronizados") + `: ${t.totalPedidos}`;
		e.textContent = t.ultimoPedidoId ? `📦 ${n} · ${this.t("Último pedido")}: ${t.ultimoPedidoId}` : `📦 ${n}`;
	}
	precioBaseProducto(e) {
		return this.estado.moneda === "USD" ? e.precioUSD : this.estado.moneda === "GBP" ? e.precioGBP ?? Math.floor(Math.round(e.precioEUR * 100) * D + 1e-9) / 100 : e.precioEUR;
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
		return new Intl.NumberFormat(this.estado.idioma === "en" ? "en-GB" : "es-ES", {
			style: "currency",
			currency: this.estado.moneda
		}).format(e);
	}
	notificarCampana() {
		this.emitirEvento(p, {
			activa: this.estado.modoBlackFriday,
			codigo: "black-friday-2026",
			etiqueta: "Black Friday UCJC",
			momento: (/* @__PURE__ */ new Date()).toISOString()
		});
	}
	notificarMoneda() {
		this.emitirEvento(m, {
			moneda: this.estado.moneda,
			momento: (/* @__PURE__ */ new Date()).toISOString()
		});
	}
	connectedCallback() {
		window.ucjcCampus?.version !== "1" && console.warn("[descubrimiento] sin campus v1; usando valores de reserva"), this.shadowRoot.firstChild || (this.pintarEstructura(), this.conectarEventos(), this.setAttribute("data-densidad", this.estado.densidad), this.actualizarIdioma()), window.addEventListener("ucjc:interno:volver-al-carrito", this.#s), this.#e = [
			this.escucharEvento(g, this.#i),
			this.escucharEvento(a, this.#r),
			this.escucharEvento(y, this.#a),
			this.escucharEvento(_, this.#l),
			this.escucharEvento(v, this.#u),
			this.escucharEvento(b, this.#f),
			this.escucharEvento(x, this.#p),
			this.escucharEvento(S, this.#o),
			() => window.removeEventListener("ucjc:interno:volver-al-carrito", this.#s)
		], this.notificarCampana(), this.notificarMoneda();
	}
	disconnectedCallback() {
		this.#e.forEach((e) => e()), this.#e = [], clearTimeout(this.temporizadorAviso), this.#t = null, this.shadowRoot.querySelector(".aviso")?.classList.remove("visible");
	}
	pintarEstructura() {
		this.shadowRoot.innerHTML = `
      <style>${i}</style>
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
        ${e.map((e) => `<button data-categoria="${e.id}" data-texto="${e.nombre}"></button>`).join("")}
      </nav>

      <div class="cuerpo">
        <aside class="filtros" data-aria="Filtros">
          <section>
            <h3 data-texto="Categoría"></h3>
            ${e.map((e) => `
              <label><input type="radio" name="categoria" value="${e.id}" /> <span data-texto="${e.nombre}"></span></label>
            `).join("")}
            <label><input type="radio" name="categoria" value="todo" checked /> <span data-texto="Todas"></span></label>
          </section>
          <section>
            <h3><span data-texto="Precio máximo"></span> <span class="valor-precio">${this.formatearPrecio(this.estado.precioMax)}</span></h3>
            <input type="range" name="precio" min="0" max="${T.EUR}" step="5" value="${T.EUR}" data-aria="Precio máximo" />
          </section>
          <section>
            <h3 data-texto="Talla"></h3>
            <div class="tallas">
              ${t.map((e) => `<button type="button" data-talla="${e}" aria-pressed="false">${e}</button>`).join("")}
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
	traducirEtiquetas(e) {
		for (let t of e.querySelectorAll("[data-texto]")) t.textContent = this.t(t.dataset.texto);
		for (let t of e.querySelectorAll("[data-aria]")) t.setAttribute("aria-label", this.t(t.dataset.aria));
	}
	actualizarIdioma() {
		this.lang = this.estado.idioma;
		let e = this.shadowRoot;
		if (this.traducirEtiquetas(e), e.querySelector("[name=\"q\"]").placeholder = this.t("Buscar") + "...", e.querySelector(".valor-precio").textContent = this.formatearPrecio(this.estado.precioMax), this.actualizarBotonCampana(), this.actualizarBarraAdmin(), this.pintarProductos(), e.querySelector("#form-producto")) {
			let t = this.estado.productoSeleccionado;
			t.id !== "nuevo" && (e.querySelector(".modal-contenido h3").textContent = this.nombreVisible(t));
		} else this.actualizarModal();
		this.#t && this.pintarAviso(), this.pintarPago(), this.pintarListaPedidos();
	}
	actualizarBotonCampana() {
		let e = this.estado.modoBlackFriday;
		this.toggleAttribute("data-black-friday", e);
		let t = this.shadowRoot.querySelector(".boton-black-friday");
		t.textContent = this.t(e ? "Desactivar Black Friday" : "Activar Black Friday"), t.setAttribute("aria-pressed", String(e));
	}
	actualizarBarraAdmin() {
		let e = this.estado.usuarioActivo, t = this.shadowRoot.querySelector(".lateral-izq .hueco");
		t && (t.textContent = e ? `👤 ${e.nombre || e.email}` : this.t("Invitado"), t.title = e ? `${this.t("Sesión iniciada")}: ${e.nombre || e.email}` : this.t("Sin sesión iniciada"));
		let n = this.shadowRoot.querySelector("#admin-bar-container");
		this.estado.esAdmin ? (n.innerHTML = `
      <div class="barra-admin" role="status">
        <span>⚙️ ${this.t("Panel de Administración")} (<span class="admin-nombre"></span>)</span>
        <button type="button" class="btn-admin" data-accion="nuevo-producto">+ ${this.t("Añadir Producto")}</button>
      </div>
    `, n.querySelector(".admin-nombre").textContent = e?.nombre || e?.email || "Admin") : n.innerHTML = "";
	}
	actualizarModal() {
		let t = this.shadowRoot.querySelector("#modal-container"), n = this.estado.productoSeleccionado;
		if (!n) {
			t.innerHTML = "";
			return;
		}
		let r = n.id === "nuevo", i = this.estado.carritoLineas.get(n.id) ?? 0;
		t.innerHTML = `
      <div class="modal-overlay" data-accion="cerrar">
        <div class="modal-contenido" role="dialog" aria-modal="true">
          <h3 ${r ? "data-texto=\"Añadir Nuevo Producto\"" : ""}></h3>
          ${this.estado.esAdmin && (r || n.editando) ? `
                <form id="form-producto" class="form-producto">
                  <label><span data-texto="Nombre"></span> <input type="text" name="nombre" required /></label>
                  <label><span><span data-texto="Precio"></span> (€):</span> <input type="number" min="0" step="0.01" name="precioEUR" value="${r ? "" : n.precioEUR}" required /></label>
                  <label><span><span data-texto="Precio"></span> ($):</span> <input type="number" min="0" step="0.01" name="precioUSD" value="${r ? "" : n.precioUSD}" required /></label>
                  <label><span><span data-texto="Precio"></span> (£):</span> <input type="number" min="0" step="0.01" name="precioGBP" value="${r ? "" : n.precioGBP ?? ""}" required /></label>
                  <label><span><span data-texto="Descuento Black Friday (%)"></span>:</span> <input type="number" min="0" max="100" step="1" name="descuentoBF" value="${r ? 20 : n.descuentoBF ?? 0}" /></label>
                  <label><span data-texto="Categoría"></span>
                    <select name="categoria">
                      ${e.map((e) => `<option value="${e.id}" ${n.categoria === e.id ? "selected" : ""} data-texto="${e.nombre}"></option>`).join("")}
                    </select>
                  </label>
                  <div class="form-acciones">
                    <button type="submit" class="btn-admin" data-texto="Guardar"></button>
                    <button type="button" class="btn-cerrar-modal" data-accion="cerrar" data-texto="Cancelar"></button>
                  </div>
                </form>
              ` : `
                ${i > 0 ? `<span class="estado-carrito-modal">🛒 ${this.t("Ya está en tu carrito")} (${i})</span>` : ""}
                <div class="precios-modal">${this.detallePrecio(n)}</div>
                <p><strong>${this.t("Categoría")}:</strong> ${this.t(e.find((e) => e.id === n.categoria)?.nombre ?? n.categoria)}</p>
                <p><strong>${this.t("Tallas disponibles")}:</strong> ${n.tallas.length > 0 ? n.tallas.join(", ") : this.t("Única")}</p>
                <p>${this.t("Vista detallada del producto dentro del micro-frontend de Descubrimiento.")}</p>
                ${this.estado.esAdmin ? `<button type="button" class="btn-admin btn-editar-modal" data-accion="pasar-a-editar">${this.t("Modificar / Editar este producto")}</button>` : ""}
                <div class="acciones-modal">
                  <button type="button" class="btn-anadir btn-anadir-modal" data-accion="anadir-modal" ${this.estado.pagoEnCurso ? `disabled title="${this.t("Pago en curso")}"` : ""}>${this.t("Añadir al carrito")}</button>
                  <button type="button" class="btn-cerrar-modal" data-accion="cerrar">${this.t("Cerrar")}</button>
                </div>
              `}
        </div>
      </div>
    `, this.traducirEtiquetas(t), r || (t.querySelector("h3").textContent = this.nombreVisible(n));
		let a = t.querySelector("[name=\"nombre\"]");
		a && (a.value = n.nombre);
	}
	conectarEventos() {
		let e = this.shadowRoot;
		e.querySelector(".boton-black-friday").addEventListener("click", () => {
			this.estado.modoBlackFriday = !this.estado.modoBlackFriday, this.actualizarBotonCampana(), this.pintarProductos(), this.actualizarModal(), this.notificarCampana();
			let e = this.estado.productoSeleccionado;
			if (e && e.id !== "nuevo" && !e.editando) {
				let t = this.estado.listaProductos.find((t) => t.id === e.id) ?? e;
				this.emitirSeleccion(t);
			}
		}), e.querySelector(".selector-moneda").addEventListener("click", (t) => {
			let n = t.target.closest("button[data-moneda]");
			if (!n) return;
			this.estado.moneda = n.dataset.moneda, this.estado.precioMax = T[this.estado.moneda], e.querySelectorAll(".selector-moneda button").forEach((e) => e.setAttribute("aria-pressed", String(e.dataset.moneda === this.estado.moneda)));
			let r = e.querySelector("input[name=\"precio\"]");
			r.max = this.estado.precioMax, r.value = this.estado.precioMax, e.querySelector(".valor-precio").textContent = this.formatearPrecio(this.estado.precioMax), this.pintarProductos(), this.actualizarModal(), this.notificarMoneda();
		}), e.querySelector(".barra-busqueda").addEventListener("submit", (e) => {
			e.preventDefault(), this.estado.busqueda = e.target.elements.q.value.trim().toLowerCase(), this.pintarProductos();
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
		}), e.querySelector(".limpiar").addEventListener("click", () => this.limpiarFiltros()), e.querySelector(".pago-en-curso").addEventListener("click", (e) => {
			e.target.closest("[data-accion=\"seguir-comprando\"]") && this.seguirComprando();
		}), e.querySelector("#admin-bar-container").addEventListener("click", (e) => {
			e.target.closest("[data-accion=\"nuevo-producto\"]") && (this.estado.productoSeleccionado = {
				id: "nuevo",
				nombre: "",
				precioEUR: 0,
				precioUSD: 0,
				precioGBP: 0,
				descuentoBF: 20,
				categoria: "ropa",
				tallas: [],
				fichaAbierta: !1
			}, this.actualizarModal());
		}), e.querySelector(".rejilla").addEventListener("click", (e) => {
			let t = e.target.closest("button[data-accion]");
			if (!t) return;
			let n = t.dataset.id, r = this.estado.listaProductos.find((e) => e.id === n);
			if (t.dataset.accion === "anadir" && this.anadirAlCarrito(r), t.dataset.accion === "ver" && (this.estado.productoSeleccionado = {
				...r,
				editando: !1,
				fichaAbierta: !0
			}, this.actualizarModal(), this.emitirSeleccion(r)), t.dataset.accion === "editar" && (this.estado.productoSeleccionado = {
				...r,
				editando: !0,
				fichaAbierta: !1
			}, this.actualizarModal()), t.dataset.accion === "eliminar" && window.confirm(`${this.t("¿Eliminar este producto?")} ${this.nombreVisible(r)}`)) {
				this.estado.listaProductos = this.estado.listaProductos.filter((e) => e.id !== n);
				let e = this.estado.productoSeleccionado;
				if (e && e.id === n) {
					let t = !!e.fichaAbierta;
					this.estado.productoSeleccionado = null, this.actualizarModal(), t && this.emitirSeleccion(null);
				}
				this.pintarProductos(), this.mostrarAviso(r, "eliminado");
			}
		}), e.querySelector("#modal-container").addEventListener("click", (e) => {
			if (e.target.closest(".modal-contenido") && !e.target.closest("button[data-accion=\"cerrar\"]")) {
				if (e.target.closest("[data-accion=\"anadir-modal\"]")) {
					let e = this.estado.productoSeleccionado, t = this.estado.listaProductos.find((t) => t.id === e.id) ?? e;
					this.anadirAlCarrito(t);
					return;
				}
				e.target.closest("[data-accion=\"pasar-a-editar\"]") && (this.estado.productoSeleccionado.editando = !0, this.actualizarModal());
				return;
			}
			let t = this.estado.productoSeleccionado, n = !!(t && t.id !== "nuevo" && t.fichaAbierta);
			this.estado.productoSeleccionado = null, this.actualizarModal(), n && this.emitirSeleccion(null);
		}), e.querySelector("#modal-container").addEventListener("input", (e) => {
			if (e.target.form?.id !== "form-producto") return;
			let t = e.target.name;
			if (![
				"precioEUR",
				"precioUSD",
				"precioGBP"
			].includes(t)) return;
			let n = parseFloat(String(e.target.value).replace(",", ".")), r = e.target.form;
			if (!Number.isFinite(n) || n < 0) {
				t !== "precioEUR" && (r.elements.precioEUR.value = ""), t !== "precioUSD" && (r.elements.precioUSD.value = ""), t !== "precioGBP" && (r.elements.precioGBP.value = "");
				return;
			}
			let i = t === "precioEUR" ? n : t === "precioUSD" ? n / E : n / D, a = (e) => (Math.round(e * 100) / 100).toFixed(2);
			t !== "precioEUR" && (r.elements.precioEUR.value = a(i)), t !== "precioUSD" && (r.elements.precioUSD.value = a(i * E)), t !== "precioGBP" && (r.elements.precioGBP.value = a(i * D));
		}), e.querySelector("#modal-container").addEventListener("submit", (t) => {
			if (t.preventDefault(), t.target.id === "form-producto") {
				let n = new FormData(t.target), r = String(n.get("nombre") ?? "").trim(), i = parseFloat(String(n.get("precioEUR") ?? "").replace(",", ".")), a = parseFloat(String(n.get("precioUSD") ?? "").replace(",", ".")), o = parseFloat(String(n.get("precioGBP") ?? "").replace(",", ".")), s = (e) => Math.round(e * 100) / 100;
				Number.isFinite(i) && i >= 0 ? (Number.isFinite(a) || (a = s(i * E)), Number.isFinite(o) || (o = s(i * D))) : Number.isFinite(a) && a >= 0 ? (i = s(a / E), Number.isFinite(o) || (o = s(i * D))) : Number.isFinite(o) && o >= 0 && (i = s(o / D), Number.isFinite(a) || (a = s(i * E)));
				let c = parseFloat(String(n.get("descuentoBF") ?? "0").replace(",", ".")), l = Number.isFinite(c) && c >= 0 && c <= 100 ? Math.round(c) : 0;
				if (!r || ![
					i,
					a,
					o
				].every((e) => Number.isFinite(e) && e >= 0)) return;
				let u = n.get("categoria"), d = null;
				if (this.estado.productoSeleccionado.id === "nuevo") {
					d = {
						id: `prod-${Date.now()}`,
						nombre: r,
						precioEUR: i,
						precioUSD: a,
						precioGBP: o,
						descuentoBF: l,
						categoria: u,
						tallas: ["M", "L"]
					}, this.estado.listaProductos.push(d);
					let t = this.precioProducto(d);
					if (t > this.estado.precioMax) {
						this.estado.precioMax = Math.ceil(t / 5) * 5;
						let n = e.querySelector("input[name=\"precio\"]");
						Number(n.max) < this.estado.precioMax && (n.max = this.estado.precioMax), n.value = this.estado.precioMax, e.querySelector(".valor-precio").textContent = this.formatearPrecio(this.estado.precioMax);
					}
					this.estado.categoria !== "todo" && this.estado.categoria !== u && this.cambiarCategoria("todo");
				} else {
					let e = this.estado.productoSeleccionado.id, t = this.estado.listaProductos.find((t) => t.id === e);
					t && (t.nombre !== r && delete t.nombreEN, t.nombre = r, t.precioEUR = i, t.precioUSD = a, t.precioGBP = o, t.descuentoBF = l, t.categoria = u, d = t);
				}
				let f = this.estado.productoSeleccionado, p = !!(f && f.id !== "nuevo" && f.fichaAbierta);
				this.estado.productoSeleccionado = null, this.actualizarModal(), p && this.emitirSeleccion(null), this.pintarProductos(), d && this.mostrarAviso(d, "anadido");
			}
		});
	}
	cambiarCategoria(e) {
		this.estado.categoria = e;
		let t = this.shadowRoot;
		t.querySelectorAll(".navegacion button").forEach((t) => t.setAttribute("aria-current", String(t.dataset.categoria === e))), t.querySelector(`input[name="categoria"][value="${e}"]`).checked = !0, this.pintarProductos();
	}
	limpiarFiltros() {
		Object.assign(this.estado, {
			busqueda: "",
			orden: "relevancia",
			tallas: [],
			precioMax: T[this.estado.moneda]
		});
		let e = this.shadowRoot;
		e.querySelector("input[name=\"q\"]").value = "", e.querySelector("input[name=\"precio\"]").max = this.estado.precioMax, e.querySelector("input[name=\"precio\"]").value = this.estado.precioMax, e.querySelector(".valor-precio").textContent = this.formatearPrecio(this.estado.precioMax), e.querySelector("select[name=\"orden\"]").value = "relevancia", e.querySelectorAll(".tallas button").forEach((e) => e.setAttribute("aria-pressed", "false")), this.cambiarCategoria("todo");
	}
	productosFiltrados() {
		let { busqueda: e, categoria: t, precioMax: n, tallas: r, orden: i, listaProductos: a } = this.estado, o = a.filter((i) => (t === "todo" || i.categoria === t) && this.precioProducto(i) <= n && (!e || [i.nombre, i.nombreEN].some((t) => t?.toLowerCase().includes(e))) && (r.length === 0 || r.some((e) => i.tallas.includes(e))));
		return i === "precio-asc" && o.sort((e, t) => this.precioProducto(e) - this.precioProducto(t)), i === "precio-desc" && o.sort((e, t) => this.precioProducto(t) - this.precioProducto(e)), i === "nombre" && o.sort((e, t) => this.nombreVisible(e).localeCompare(this.nombreVisible(t), this.estado.idioma)), o;
	}
	pintarProductos() {
		let e = this.productosFiltrados(), t = this.shadowRoot;
		t.querySelector(".contador").textContent = `${e.length} ${this.t(e.length === 1 ? "producto" : "productos")}`, t.querySelector(".rejilla").innerHTML = e.length ? e.map((e) => {
			let t = this.estado.carritoLineas.get(e.id) ?? 0;
			return `
          <article class="tarjeta">
            <div class="imagen">
              ${this.t("Imagen")}
              ${t > 0 ? `<span class="badge-carrito">🛒 ${this.t("En el carrito")} (${t})</span>` : ""}
            </div>
            <div class="info">
              <h4></h4>
              <div class="precios-tarjeta">${this.detallePrecio(e)}</div>
              <div class="acciones">
                <button class="btn-ver" data-accion="ver" data-id="${e.id}">${this.t("Ver")}</button>
                <button class="btn-anadir" data-accion="anadir" data-id="${e.id}" ${this.estado.pagoEnCurso ? `disabled title="${this.t("Pago en curso")}"` : ""}>${this.t("Añadir")}</button>
              </div>
              ${this.estado.esAdmin ? `
                    <div class="acciones-tarjeta-admin">
                      <button class="btn-editar" data-accion="editar" data-id="${e.id}">${this.t("Editar")}</button>
                      <button class="btn-eliminar" data-accion="eliminar" data-id="${e.id}">${this.t("Eliminar")}</button>
                    </div>
                  ` : ""}
            </div>
          </article>
        `;
		}).join("") : `<p class="vacio">${this.t("No hay productos con estos filtros.")}</p>`, t.querySelectorAll(".tarjeta h4").forEach((t, n) => {
			t.textContent = this.nombreVisible(e[n]);
		});
	}
	emitirSeleccion(e) {
		this.emitirEvento(h, {
			productoId: e ? e.id : null,
			nombre: e ? e.nombre : null,
			precio: e ? this.precioEnEuros(e) : null,
			momento: (/* @__PURE__ */ new Date()).toISOString()
		});
	}
	anadirAlCarrito(e) {
		this.estado.pagoEnCurso || (this.estado.modoBlackFriday && !(Number(e.descuentoBF) > 0) && window.dispatchEvent(new CustomEvent("ucjc:interno:producto-sin-descuento", { detail: { productoId: e.id } })), this.emitirEvento(d, {
			productoId: e.id,
			nombre: e.nombre,
			precio: this.precioEnEuros(e),
			cantidad: 1
		}), this.emitirEvento(f, {
			productoId: e.id,
			nombre: e.nombre,
			precio: this.precioProducto(e),
			cantidad: 1,
			moneda: this.estado.moneda
		}), this.mostrarAviso(e, "anadido"));
	}
	pintarAviso() {
		let { producto: e, tipo: t } = this.#t, n = this.nombreVisible(e), r = this.shadowRoot.querySelector(".aviso");
		r.textContent = t === "anadido" ? `✅ ${this.t("Producto añadido")}: ${n} — ${this.formatearPrecio(this.precioProducto(e))}` : `🗑️ ${this.t("Producto eliminado")}: ${n}`, r.className = `aviso ${t} visible`;
	}
	mostrarAviso(e, t) {
		this.#t = {
			producto: e,
			tipo: t
		}, this.pintarAviso(), clearTimeout(this.temporizadorAviso), this.temporizadorAviso = setTimeout(() => {
			this.#t = null, this.shadowRoot.querySelector(".aviso").classList.remove("visible");
		}, 2500);
	}
};
customElements.get("ucjc-descubrimiento") || customElements.define("ucjc-descubrimiento", O);
var k = {
	nombre: "descubrimiento",
	version: r.version
};
export { d as EVENTO_ANADIR_AL_CARRITO, f as EVENTO_ANADIR_AL_CARRITO_V2, p as EVENTO_CAMPANA_CAMBIADA, b as EVENTO_CARRITO_CAMBIADO, x as EVENTO_CARRITO_CAMBIADO_V2, y as EVENTO_CHECKOUT_INICIADO, _ as EVENTO_LISTA_PEDIDOS_CAMBIADA, v as EVENTO_LISTA_PEDIDOS_CAMBIADA_V2, m as EVENTO_MONEDA_CAMBIADA, S as EVENTO_PEDIDO_CONFIRMADO, h as EVENTO_SELECCION_CAMBIADA, g as EVENTO_SESION_CAMBIADA, k as default };
