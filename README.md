# illumi

App personal de rom: feed de referentes, cuaderno y taller. Se instala en la pantalla principal del celular.

Este repositorio es público y solo guarda la app vacía. Las notas, los likes y el feed viven en el repositorio privado `illumi-diario`.

Es HTML, CSS y JavaScript sin compilar. Al publicar un cambio, sube `VERSION` en `sw.js`.

El cuarto en 3D está en `cuarto/`. `fuente.js` se empaca con esbuild en `cuarto.js`:

    npx esbuild cuarto/fuente.js --bundle --format=esm --minify --legal-comments=none --outfile=cuarto/cuarto.js

Necesita `three` y `cannon-es`. Las luces y las formas de `cuarto/modelo/` salen de Blender, con los programas de `cuarto/blender/`. Si cambian, sube también `ESTUDIO` en `sw.js`.

Cada capa se ve desde la entrada, así que lo que un objeto tapa toma su color. Por eso lo alto (capa 2) va aparte de lo bajo (capa 4), y lo que está acostado en las mesas (capa 5) se hornea desde arriba: `hornear.py mesas,4` y luego `empacar.py capa4 mesas`.

Lo que se ve por la ventana es un barrio aparte (`barrio.py`), visto desde la entrada en tres distancias y con tres luces: `barrio.py 75 48 salida cielo0 cielo1 … luces2` y luego `empacar_barrio.py salida cuarto/modelo`. Los números que imprime van en `ESC_BARRIO`.

El espíritu de papel que vive en el cuarto está en `cuarto/papel.js`: `pintar` lo dibuja y `vida` decide qué hace. Los sitios a los que va están en `SITIOS_`, en `cuarto/fuente.js`. También tiene peso (`cuerpoE`): se mueve solo, y cuando un daruma lo golpea o lo levantas con el dedo manda la física hasta que se pone de pie. En las demás páginas sale un fantasmita en píxel, que está en `js/fantasma.js`. No usan archivos de Blender.
