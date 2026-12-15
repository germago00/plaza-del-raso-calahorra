# Dossier de referencias: cuatro zonas de Calahorra

Preparado el 14 de diciembre de 2026 para una futura iteración del juego. Las coordenadas de juego son metros locales aproximados (este y sur positivos), no mediciones de fachada. Mantener el relieve existente y contrastar posiciones antes de modificar geometrías.

## 1. Catedral y Palacio Episcopal

- [Catálogo municipal, Catedral](https://calahorra.es/wp-content/uploads/0_12404_1.pdf#page=23): fotografía general, localización y cronología de volúmenes.
- [Guía oficial de la Catedral](https://www.catedralcalahorra.es/wp-content/uploads/2025/04/FG-CATEDRAL-ING_red.pdf): imágenes de la torre y portada, puerta de San Jerónimo y plano. La torre se sitúa a la derecha mirando la portada principal.
- [Guía turística municipal](https://calahorra.es/wp-content/uploads/GUIA-TURISTICA-WEB.pdf#page=7): portada barroca de tres cuerpos y frontón; fotografía desde el parque.
- [Palacio Episcopal, ficha municipal](https://calahorra.es/wp-content/uploads/0_12404_1.pdf#page=29): fotografías frontal y lateral, escudo y vista aérea; principal de cuatro plantas, entrada central y cinco balcones en cada una de las dos plantas nobles. Fachada a calle Palacio de seis vanos por planta. Situación: plaza Cardenal Cascajares 1.
- [Fotografías exteriores de la Catedral](https://commons.wikimedia.org/wiki/Category:Exterior_of_the_Cathedral_of_Calahorra). Revisar autor y licencia de cada foto antes de reutilizarla como recurso.
- Mapa: [Catedral y su entorno en OpenStreetMap](https://www.openstreetmap.org/search?query=Catedral%20de%20Santa%20Mar%C3%ADa%20Calahorra). Juego: huella OSM `osm-ext:1342464432`, centro aproximado (333, 264); Palacio: parcela 5937909WM8853N, perímetro adaptado al juego a partir de las coordenadas ETRS89 UTM 30N del [BOE](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-9285).
- Prioridad: comprobar orientación real de la fachada occidental, posición de torre y puerta norte, relación con atrio, Palacio, calle Mediavilla y desnivel. El modelo actual de Catedral es una aproximación y debe cotejarse antes de añadir detalle.

## 4. Mercadal y Parador

- [Ayuntamiento: Paseo del Mercadal](https://calahorra.es/lugar/paseo-del-mercadal/): historia, fotos y lista de esculturas, entre ellas la Moza, la Matrona, Bebricio y la verdura.
- [Ruta municipal con seis fotografías](https://calahorra.es/wp-content/uploads/urbanomercadal.pdf#page=2): pavimento, escaleras, barandillas, vegetación y secciones del paseo. Describe un recorrido en bucle de 700 m; no confundirlo con la longitud del eje del paseo.
- [Fotografías del Mercadal](https://commons.wikimedia.org/wiki/Category:Paseo_del_Mercadal), con licencias en cada ficha. [Plano municipal vigente](https://calahorra.es/el-ayuntamiento/portal-de-transparencia/derecho-de-acceso-a-la-informacion/informacion-medioambiental-y-urbanistica/planeamiento/planeamiento-vigente/) para comprobar trazado y límites.
- Mapa: [Mercadal en OpenStreetMap](https://www.openstreetmap.org/search?query=Paseo%20del%20Mercadal%20Calahorra). Parador: `osm-ext:842244217`, centro aproximado (-5.46, -480.34).
- Prioridad: continuidad del paseo, alineaciones de árboles y bancos, pasos y diferencias entre paseo, calzadas y accesos; comprobar fachadas del Parador y situación de la Matrona con vistas adicionales. La ruta municipal describe un paseo plano: conservar las cotas existentes y evitar introducir desniveles artificiales.

## 5. San Andrés y Arco del Planillo

- [Panorámica Street View observada en Edge](https://www.google.com/maps/@?api=1&map_action=pano&pano=i2KXlIbPhY20A79WbhhXbg), 8 calle Planillo de San Andrés, abril de 2026. **Observación directa:** desde la plaza se aprecia un lateral largo de ladrillo, torre en un extremo, varios huecos rectangulares y óculos, pavimento con bandas claras, árboles podados, bancos y barandilla sobre muro de piedra. Esta vista no demuestra la posición de la portada principal ni la del arco.
- [Ficha municipal de San Andrés](https://calahorra.es/wp-content/uploads/2021/11/sanandres.pdf): foto, planta y fases; portada ojival, óculo y torre con cuerpo superior octogonal.
- [Arco del Planillo: fotografías](https://commons.wikimedia.org/wiki/Category:Arco_del_Planillo_de_San_Andr%C3%A9s) y [ficha turística](https://visitacalahorra.es/es/descubre-calahorra/yacimientos-arqueologicos/).
- Mapa: [Planillo de San Andrés en OSM](https://www.openstreetmap.org/search?query=Planillo%20de%20San%20Andr%C3%A9s%20Calahorra). Juego: iglesia `osm-ext:1565322860` (412.55, -12.92); plaza `osm-ext:28406090`; arco modelado en `src/raso-world.js`, función `sanAndresArch`, cerca de (373.84, 6.55).
- Prioridad: corregir el frente que da a la plaza según la panorámica; comparar la distribución real de ventanas, óculos, muro y arbolado. Comprobar el arco desde ambos lados y preservar el paso. Hay obras de recuperación de la fachada sur: comparar fecha de las imágenes antes de decidir qué estado reproducir.

## 6. Rasillo e iglesia de San Francisco

- [Ficha municipal con fotografía frontal](https://calahorra.es/wp-content/uploads/2021/11/sanfrancisco.pdf): fachada de ladrillo, portada en arco, cuerpos y campanario; imagen con verja y arbolado.
- [Turismo de Calahorra](https://visitacalahorra.es/es/descubre-calahorra/iglesia-de-san-francisco/) y [La Rioja Turismo](https://lariojaturismo.com/lugar-de-interes/iglesia-de-san-francisco/7b76755e-4355-1010-df33-a22f4ed8421e): contexto del templo y Rasillo.
- [Galería de fotos del convento](https://commons.wikimedia.org/wiki/Category:Convent_of_San_Francisco,_Calahorra); comprobar licencia individual antes de incorporar imágenes.
- Mapa: [San Francisco en OSM](https://www.openstreetmap.org/search?query=Iglesia%20de%20San%20Francisco%20Calahorra). Juego: `osm-ext:500323602`, centro (235.69, 145.37), punto de visita (239, 97).
- Prioridad: comparar fachada y campanario con la foto municipal, verificar cuál de las caras del polígono da al Rasillo, el remate lateral, acceso, verja y cotas de los alrededores. No inferir el número de huecos tapados por árboles.

## Archivos de la implementación

Código principal: `src/raso-world.js` y `src/calahorra-landmarks.js`; vistas: `src/raso.js`; huellas y áreas: `docs/sol62/data/calahorra.json`; relieve: `docs/sol62/data/elevation*`. Los identificadores `osm-ext` son identificadores OSM adaptados, no referencias catastrales. Mantener los edificios, calles y posiciones ya aceptados por el usuario; revisar las intersecciones, suelos y colisiones si se remodelan las fachadas. Usar geometría ligera y materiales compartidos. El usuario prefiere realizar las pruebas jugables personalmente.

Limitación: se inspeccionó directamente una sola panorámica de Street View, la del Planillo. Las otras zonas se documentan mediante fuentes públicas enlazadas; quedan pendientes de un recorrido visual completo en Maps. No se han descargado fotos ni confirmado licencias para usarlas dentro del juego.
