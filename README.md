# Feliz cumpleaños

Proyecto web interactivo para enviar una felicitación de cumpleaños. Está hecho con **HTML, CSS y JavaScript**, usa animaciones con **GSAP** y se empaqueta con **Rspack**.

## Funciones

- Animación de cumpleaños con globos, mensajes y efectos visuales.
- Música de fondo.
- Mensajes personalizables desde `wishes.json`.
- Imagen principal personalizable.
- Efecto de fuegos artificiales al hacer clic.

## Instalación y uso

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Ejecuta el proyecto en modo desarrollo:

   ```bash
   npm run dev
   ```

3. Genera una versión de producción:

   ```bash
   npm run build
   ```

## Cómo personalizarlo

- Cambia los mensajes en `wishes.json`.
- Cambia la imagen modificando el valor de `imagePath` en `wishes.json`.
- Reemplaza `music/music.mp3` si quieres usar otra canción.
- Ajusta colores y tamaños en `style/style.css`.
- Modifica la animación principal en `script/main.js`.
- Modifica los fuegos artificiales en `script/firework.js`.

## Archivos importantes

- `index.html`: estructura de la página.
- `wishes.json`: textos, imagen, música y fuente.
- `style/style.css`: estilos visuales.
- `script/main.js`: carga de datos y secuencia de animación.
- `script/firework.js`: efecto de fuegos artificiales.

## Créditos

Este proyecto está basado en ideas de proyectos web de felicitación de cumpleaños compartidos por la comunidad.

## Licencia

Este proyecto usa la licencia **Apache-2.0**. Revisa el archivo [LICENSE](LICENSE) para más detalles.
