# Orbexia Landing

Sitio web corporativo para Orbexia, orientado a presentar la propuesta de valor de la empresa, sus pilares de servicio y su forma de trabajo en iniciativas de estrategia, tecnologia, validacion, optimizacion y crecimiento.

## Objetivo del sitio

El objetivo principal de esta landing page es comunicar de forma clara que hace Orbexia y como acompana a organizaciones que necesitan transformar procesos, implementar tecnologia con estrategia y escalar soluciones con impacto medible.

El sitio incluye secciones para:

- Presentar el posicionamiento de Orbexia.
- Explicar los desafios que resuelve en organizaciones en crecimiento.
- Mostrar el framework de trabajo: diagnosticar, disenar, implementar, validar, optimizar y escalar.
- Describir los pilares de servicio: Strategy, Build, Validate, Optimize y Grow.
- Exponer casos o tipos de soluciones aplicadas.
- Facilitar el contacto comercial.

## Tecnologia utilizada

Este proyecto esta construido como una aplicacion frontend moderna con:

- JavaScript como lenguaje principal.
- React para la construccion de componentes e interactividad.
- React DOM para renderizar la aplicacion en el navegador.
- Vite como herramienta de desarrollo, servidor local y empaquetado de produccion.
- CSS personalizado para el sistema visual, responsive design, animaciones y estilos de marca.
- HTML como punto de entrada del sitio.

## Estructura del proyecto

```text
.
+-- index.html
+-- package.json
+-- package-lock.json
+-- public/
|   +-- assets/
|       +-- favicon-orbexia.*
|       +-- logo-orbexia.*
+-- src/
    +-- main.jsx
    +-- styles.css
```

## Scripts disponibles

Instalar dependencias:

```bash
npm install
```

Levantar el sitio en desarrollo:

```bash
npm run dev
```

Generar build de produccion:

```bash
npm run build
```

Previsualizar el build:

```bash
npm run preview
```

## Notas tecnicas

- El proyecto usa modulos ES (`type: "module"`).
- La aplicacion se monta desde `src/main.jsx`.
- Los estilos globales y responsive estan centralizados en `src/styles.css`.
- Los assets de marca se sirven desde `public/assets`.
- El servidor de desarrollo de Vite esta configurado para usar `127.0.0.1`.
- La carpeta `dist/` se genera durante el build y no debe versionarse.
- La carpeta `node_modules/` contiene dependencias locales y tampoco debe versionarse.

## Despliegue

Para desplegar el sitio, primero genera los archivos estaticos:

```bash
npm run build
```

El resultado queda en la carpeta `dist/`. Esa carpeta puede publicarse en servicios de hosting estatico como Vercel, Netlify, GitHub Pages o cualquier servidor que entregue archivos HTML, CSS y JavaScript.
