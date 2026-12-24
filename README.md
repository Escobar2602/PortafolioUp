# Mi portafolio (Vue 3 + Tailwind CSS + Node)

## Requisitos
Node.js 22.12 o superior.

## Ejecutar
```bash
npm install
npm run dev
```
Abre http://localhost:5173

## Estructura
- `client/src/components/`: la vista (`.vue`).
- `client/src/logica/`: el JavaScript de la página (datos, partículas, escritura y animaciones).
- `server/`: servidor Node y tus datos.

## Poner tus datos
Edita `server/data/portafolio.json` y recarga la página.

- `perfil`: tu nombre, título, presentación, habilidades y enlaces.
- `proyectos`: un bloque por proyecto, cada uno con un `id` distinto.
- `ia`: el texto y las tarjetas de la sección de Inteligencia Artificial.
- `experiencia`, `estudios` y `cursos`: tu trayectoria.
- Tu foto está en `client/public/carlos.jpg`; reemplázala con el mismo nombre.
- Imágenes: copia la imagen en `client/public/` y escribe `"imagen": "/mi-foto.png"`.
- Los campos vacíos (`""`) no se muestran.

## Publicar
```bash
npm run build
npm start
```
Todo queda en http://localhost:3000. Súbelo a un servicio que ejecute Node.
Con `npm start`, las imágenes nuevas requieren repetir `npm run build`.
