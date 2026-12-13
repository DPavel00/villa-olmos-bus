# Ómnibus Villa Olmos: cómo ponerlo en el iPhone

Contenido: index.html, manifest.webmanifest, sw.js y tres iconos. Súbelos juntos, en la misma carpeta, sin cambiar los nombres.

## Opción A: Netlify Drop (la más rápida, sin repositorio)
1. Entra en https://app.netlify.com/drop (te pedirá crear una cuenta gratuita para que el sitio no se borre).
2. Arrastra la carpeta `villa-olmos-bus` (descomprimida) a la página.
3. Netlify te da una dirección del tipo https://nombre-aleatorio.netlify.app. Puedes cambiar el nombre en Site settings.

## Opción B: GitHub Pages (gratis y permanente)
1. Crea una cuenta en github.com y un repositorio público nuevo, por ejemplo `villa-olmos-bus`.
2. En el repositorio: Add file > Upload files, arrastra el CONTENIDO de la carpeta (no la carpeta) y pulsa Commit.
3. Settings > Pages > Source: "Deploy from a branch", rama `main`, carpeta `/ (root)`, y Save.
4. En uno o dos minutos estará en https://TU-USUARIO.github.io/villa-olmos-bus/

## Instalarlo en el iPhone
1. Abre la dirección en **Safari** (tiene que ser Safari).
2. Pulsa Compartir > "Añadir a pantalla de inicio" > Añadir.
3. Ábrelo una vez con conexión. Después funciona sin internet.

## Segunda app: Villa Olmos ⇄ La Palmita (carpeta `palmita/`)
Horarios de las líneas 6 (SATT) y 8A (COPSA) entre casa y la Ruta 11, en el cruce con la Ruta 8, de ida y de vuelta.
- Dirección: https://dpavel00.github.io/villa-olmos-bus/palmita/
- Se instala aparte, con su propio icono: ábrela en Safari > Compartir > "Añadir a pantalla de inicio".
- Los horarios están en `palmita/index.html`, en la lista `T` (línea, sentido, hora de paso, hora de llegada, días).
- Al actualizarlos, cambia en `palmita/sw.js` la línea `bus-palmita-v1` por `bus-palmita-v2`.
- Si después de un cambio la web sigue igual o da 404: en GitHub, pestaña Actions > «pages build and deployment», abre el último y pulsa «Re-run all jobs».

## Cuando cambien los horarios (previsible: verano, a fin de año)
Pídele a Claude que regenere la página con los horarios nuevos y vuelve a subir `index.html`.
Para que el iPhone no use la copia vieja, cambia en `sw.js` la línea `bus-villa-olmos-v1` por `bus-villa-olmos-v2` (y así sucesivamente).
