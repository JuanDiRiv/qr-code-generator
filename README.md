# QR Studio

Generador y editor de códigos QR “app-like” (Next.js + TypeScript) con vista previa en vivo, estilos avanzados, exportación e impresión. Diseñado para trabajar local-first: no requiere backend.

## Features

- Dark-only UI (sin modo claro)
- Tipos de QR: Texto, URL, WiFi, Email, SMS, WhatsApp, vCard
- Estilos: tamaño/margen/ECC, colores, fondo transparente, gradiente, dots/corners, logo
- Preview en vivo con zoom y grid opcional
- Export: PNG / SVG / WEBP (con escalas)
- Historial local (localStorage) con favoritos, búsqueda y filtros
- Print layout A4/Letter con grilla + guías de corte
- Share link por query params (serializa el estado del editor)
- i18n básico ES/EN

## Requisitos

- Node.js 18+ (recomendado 20+)
- npm (o tu gestor preferido)

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

Abrir: `http://localhost:3000` (redirige a `/editor`).

## Build / Producción

```bash
npm run build
npm run start
```

## Scripts

- `npm run dev` inicia el servidor en modo desarrollo
- `npm run build` genera el build de producción
- `npm run start` levanta el build generado
- `npm run lint` corre ESLint

## Uso rápido

- Editor: `/editor`

  - Crea el QR en el panel izquierdo
  - Ajusta estilos/export/share en el panel derecho
  - El preview se mantiene “fit-to-panel” y el zoom escala encima

- Historial: `/history`

  - Guardado local-first con favoritos

- Imprimir: `/print`
  - Configura filas/columnas, A4/Letter y guías
  - Importante: el navegador puede agregar fecha/URL/página. Desactívalo en el diálogo de impresión:
    - Chrome/Edge: More settings → desmarcar “Headers and footers”

## Share links

El editor soporta compartir el estado vía query params:

- `lang`: `es` | `en`
- `c`: estado serializado (payload + style + export)

Ejemplo:

`/editor?lang=es&c=...`

Al cargar, se aplica el estado y se limpia la URL.

## Arquitectura

Estructura feature-based (App Router):

- `src/app/*`: rutas (editor/history/print/settings)
- `src/modules/*`: features (qr-editor, qr-preview, qr-export, qr-history, qr-print)
- `src/components/ui/*`: componentes UI base (Button/Input/Slider/Tabs/Dropdown/Modal/Toast)
- `src/components/shared/*`: layout (AppShell)
- `src/lib/*`: helpers (QR options/export/share, validación, i18n, utils)
- `src/styles/*`: tokens y estilos globales (dark-only)
- `src/types/*`: tipos compartidos

Estado global:

- Zustand con persistencia a localStorage (clave: `qr-studio`)

## Dependencias principales

- Next.js (App Router)
- TypeScript (strict)
- Sass (SCSS Modules)
- Zustand (state + persist)
- Zod (validación)
- `qr-code-styling` (render/estilo/export)
- `lucide-react` (iconos)
- `clsx` (classNames)

## Notas

- Proyecto “local-first”: no hay backend, todo se guarda en el navegador.
- La impresión depende del motor del navegador. Para resultados consistentes, usa Chrome/Edge.

## TODO (mejoras futuras)

- Dropzone real para logo (drag & drop)
- Gestión de presets (crear/editar/eliminar y export/import)
- A11y: focus trap completo en modal, navegación por teclado mejorada en tabs
- Mejoras de impresión: espaciado configurable en mm y marcas de corte opcionales por esquina
- Export batch (múltiples QRs del historial)
