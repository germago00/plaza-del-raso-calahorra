# El Raso · Calahorra a tu paso

Maqueta 3D ligera y sin instalación para pasear por la Plaza del Raso desde un navegador.

[Reconstrucción con Sol 6.2](https://germago00.github.io/plaza-del-raso-calahorra/sol62/) · [Maqueta original](https://germago00.github.io/plaza-del-raso-calahorra/) · [Ficha de fuentes](docs/sol62/fuentes.html)

## Ejecutar localmente

```powershell
npm install
npm run build
```

Abre `docs/index.html` desde un servidor estático, por ejemplo `npx serve docs`.

## Controles

- Ordenador: WASD o flechas para caminar, Shift para correr, arrastrar con el ratón para mirar, rueda para acercar, M para el mapa.
- Móvil: joystick táctil para moverse, arrastra el escenario para mirar, botón «Correr».

## Fuentes y alcance

El Raso se coloca en 42.30153, -1.96119 (OpenStreetMap/Mapcarta). El Ayuntamiento sitúa la Plaza de Abastos en Plaza del Raso 16 y describe la iglesia de Santiago y los edificios históricos del entorno. Las fachadas, plantas, anchuras, salidas y mobiliario son una interpretación simplificada, no un levantamiento exacto.

- [Plaza de Abastos · Ayuntamiento](https://calahorra.es/lugar/plaza-de-abastos/)
- [Calles Mártires y Grande · Ayuntamiento](https://calahorra.es/lugar/calles-martires-y-grande/)
- [Historia de la plaza · Ayuntamiento](https://calahorra.es/lugar/ciudad-para-ninos/)
- [Ubicación cartográfica · OpenStreetMap](https://www.openstreetmap.org/#map=19/42.30153/-1.96119)
- Datos de mapa: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL 1.0.
- Renderizado: Three.js, MIT.
