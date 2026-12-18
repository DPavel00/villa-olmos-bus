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

## ¿Cuánto falta? Ómnibus en vivo hasta tu punto (app principal)
El botón «¿Cuánto falta?» abre un mapa con los ómnibus de Rutas del Norte de la app (R10–R25) en vivo y calcula cuánto le falta a cada uno para llegar a tu punto.
- **Tu punto**: «Mi ubicación» (sigue tu posición) o «Elegir en el mapa» (tocas el mapa; luego puedes arrastrar el alfiler). El punto elegido se guarda.
- **Vienen hacia tu punto**: la app solo pone un ómnibus en esta lista cuando ve que se acerca (por carretera) entre dos mediciones; hasta entonces sale en «Comprobando si vienen». Los que se alejan o ya pasaron quedan ocultos.
- **Distancia**: por carretera, calculada con OSRM (servidor público gratuito, mapa de OpenStreetMap), como mucho una vez cada 30 s mientras el mapa está abierto.
- **Tiempo**: el tiempo de OSRM en coche multiplicado por un factor medido con recorridos reales de ómnibus. El 17/12/2026, de 9:02 a 9:11, se comparó lo que tardaron ómnibus reales de COPSA y Rutas del Norte en Canelones con lo que OSRM calcula para un coche en el mismo tramo. En 91 tramos de 2,5 a 3,7 min, el ómnibus tardó en mediana 1,75 veces más (la mitad central de los casos, entre 1,42 y 2,18); en 46 tramos de 4,7 a 7 min, 1,79 veces (entre 1,48 y 2,37). La app usa de 1,45 a 2,3. La app muestra ese margen (p. ej. «≈ 6–9 min»). Es una muestra corta de una mañana de día laborable; si con el uso se ve que se queda corto o largo, se cambian `K_BAJO` y `K_ALTO` en `index.html`. No ve atascos ni esperas largas en paradas o terminales.
- **Límite conocido**: OSRM calcula el camino más corto para un coche; si el ómnibus va por otro (entra en un barrio, o su calle no está bien en OpenStreetMap), la distancia y el tiempo pueden salir algo distintos. En la prueba le pasó a un ómnibus de la R10.
- **Datos**: posiciones de la Intendencia de Montevideo, que se renuevan cada 10 s aprox. y no traen la hora; si un ómnibus no se mueve, la app avisa «Sin moverse desde hace…». La línea 6 de SATT no envía su posición, así que no aparece.
- Toca un ómnibus de la lista para ver en el mapa el camino que se ha usado para el cálculo.

### Servicio de ómnibus (intermediario en Cloudflare)
La web de la Intendencia no deja que otras páginas lean sus datos, así que pasan por un intermediario gratuito en Cloudflare (carpeta `cloudflare/`). Está creado en tu cuenta de Cloudflare con el nombre `bus-villa-olmos` y responde en `https://bus-villa-olmos.u8607541153idgle.workers.dev/` (ya puesta en `index.html`). Solo admite peticiones de la app (`dpavel00.github.io`).

Si hubiera que volver a crearlo:
1. Crea una cuenta gratuita en https://dash.cloudflare.com/sign-up
2. Entra en «Workers & Pages», pulsa «Create» y elige la plantilla «Hello World». Ponle de nombre `bus-villa-olmos` y pulsa «Deploy».
3. Pulsa «Edit code», borra todo, pega el contenido de `cloudflare/worker.js` y vuelve a pulsar «Deploy».
4. Prueba en Safari: `https://bus-villa-olmos.TU-SUBDOMINIO.workers.dev/?lineas=R11`. Si sale un texto que empieza por `{"type":"FeatureCollection"`, funciona.
5. Pon esa dirección (sin `?lineas=…`) en `index.html`, en la línea `const SERVICIO='';`, y sube la versión en `sw.js`.

El plan gratuito de Cloudflare admite 100.000 peticiones al día; con el mapa abierto, la app hace 240 por hora. Si se superan, el intermediario da error hasta el día siguiente, sin coste.

## Cuando cambien los horarios (previsible: verano, a fin de año)
Pídele a Claude que regenere la página con los horarios nuevos y vuelve a subir `index.html`.
Para que el iPhone no use la copia vieja, sube en `sw.js` el número de `bus-villa-olmos-v2` (a `v3`, `v4`…).
