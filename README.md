# La Fábrica de Asturias

Web oficial de **La Fábrica de Asturias**, food truck de street food gourmet asturiano (hamburguesas, cachopos, bocadillos y patatas) ubicado en Móstoles, Madrid.

Construida con React 19, TypeScript, Vite y Tailwind CSS 4.

## Requisitos

- Node.js 18 o superior

## Desarrollo local

```bash
npm install
npm run dev
```

La app quedará disponible en `http://localhost:3000`.

## Compilar para producción

```bash
npm run build
```

Los ficheros optimizados se generan en `dist/`, listos para desplegar en Vercel, Netlify o cualquier hosting estático.

```bash
npm run preview   # sirve dist/ localmente para comprobar el build
```

## Publicar en GitHub y Vercel

1. Sube el repositorio a GitHub sin incluir `node_modules/`, `dist/` ni archivos `.env`; están excluidos por `.gitignore`.
2. Importa el repositorio en Vercel. No necesita variables de entorno: la web es estática y usa FormSubmit para el formulario.
3. Vercel debe usar `npm install` y `npm run build`, publicando la carpeta `dist`. Las cabeceras de seguridad se configuran en `vercel.json`.
4. Antes de hacer pública la web, completa y verifica los datos del titular en `public/aviso-legal.html` y la política de privacidad. Consulta con una gestoría la dirección que corresponde publicar y verifica las condiciones de privacidad de FormSubmit.
5. Si cambias el dominio, actualiza canonical, Open Graph y sitemap en `index.html` y `public/sitemap.xml`.

## Comprobación de tipos

```bash
npm run lint
```

## Seguridad y privacidad

- Dependencias: ejecuta `npm audit` periódicamente y actualiza `package-lock.json`.
- El mapa de Google solo se carga después de aceptar; «Configurar cookies» permite retirar o cambiar la elección.
- Las fuentes se sirven localmente. El formulario envía los datos a FormSubmit; revisa `public/privacidad.html` y confirma el cumplimiento del proveedor antes de publicar.
- El aviso legal no está completo hasta que el titular de la foodtruck facilite su identidad fiscal y dirección. El autor del desarrollo web no sustituye al titular del negocio.

## Estructura del proyecto

```
src/
  App.tsx          # Componente principal (secciones de la web)
  constants.ts      # Datos del menú, testimonios y marca
  index.css         # Estilos globales y tema de Tailwind
  main.tsx          # Punto de entrada de React
public/
  img/              # Imágenes servidas de forma estática (logo, platos, food truck)
  robots.txt, sitemap.xml, *.html   # SEO y páginas legales (privacidad, cookies, términos)
```

### Añadir o editar un plato del menú

Los platos se definen en `src/constants.ts`, dentro de `MENU_ITEMS`. Cada plato necesita su imagen dentro de `public/img/` (esta es la única carpeta que Vite sirve como estática; una imagen colocada fuera de `public/` no se mostrará en la web).
