# OmniBench Mobile

Prueba de hardware para móviles que se ejecuta en el navegador. Mide doce piezas del teléfono y coloca el resultado en una tabla junto a otros modelos. Todo va en un único archivo HTML, sin cuentas ni seguimiento.

**Abrir:** https://raulal00.github.io/omnibenchmobile/

![Portada y tabla de OmniBench con datos de muestra](docs/tarjeta.png)

## Qué mide

| Grupo | Pruebas |
| --- | --- |
| Procesador y memoria | CPU en un núcleo, CPU en todos los núcleos, gráficos 3D, RAM, almacenamiento, inteligencia artificial en la gráfica |
| Pantalla, red y sensores | Refresco de pantalla, red, cámara, altavoz y micrófono, táctil, audio y sensores |

Hay tres duraciones (rápido, medio y completo) y un modo de estrés que mide si el móvil pierde velocidad al calentarse.

## Revisión a mano

En el Lab hay una revisión guiada para lo que ninguna medida puede juzgar sola: píxeles y manchas, zonas táctiles, altavoces, vibración, giro y conector de carga. Sirve para comprobar un móvil de segunda mano o tras un golpe, y el resultado se puede compartir. No cuenta para el índice. La vibración y la carga no se pueden comprobar en iPhone, porque Safari no lo permite.

## Comparar

Desde la ficha de cualquier móvil se puede comparar con otro. Al repetir la prueba, la app indica si tu móvil va mejor o peor que la vez anterior.

## Cómo leer las notas

- **Al terminar, la app lo dice en una frase:** a cuántos móviles deja atrás el tuyo y para qué da.
- **1000 puntos es la gama alta actual.** La referencia es la mediana de los cinco chips más rápidos del catálogo, así que sube cuando salen chips nuevos.
- **Tu móvil se mide de verdad.** Aparece en las tablas con la etiqueta «Medido».
- **Los demás móviles llevan una nota esperada.** Se calcula con la ficha de su chip: núcleos, frecuencias y gráfica. No se han probado uno a uno. Los que llevan el mismo chip comparten puesto y ocupan una sola fila: tócala para ver la lista. Las notas de los chips Kirin de Huawei son más aproximadas porque se publica poco sobre ellos, y un chip sin datos fiables de su gráfica sale «sin nota» en la tabla de GPU.
- **Android e iPhone tienen tablas separadas de gráficos y de IA**, porque usan motores gráficos distintos.

El modelo de cálculo está en [`src/model.js`](src/model.js). Sus coeficientes se ajustaron comparándolo con resultados públicos de móviles conocidos. El repositorio no incluye ninguno de esos resultados. Es una orientación, no una medida de laboratorio.

## Límites del navegador

- No hay acceso al chip de IA dedicado: la IA se mide en la gráfica.
- No hay acceso al sensor de temperatura: la del modo de estrés es una estimación.
- La cámara, el micrófono y el movimiento necesitan permiso y una dirección `https`.

## Se mantiene al día

Al abrirla con conexión, la página busca móviles nuevos una vez por semana, sin gastar datos móviles, en [TechAPI](https://github.com/GetTechAPI/TechAPI) y calcula su nota. Si la ficha de un chip está incompleta, el móvil entra «sin nota». Desde Ajustes se puede guardar una copia del archivo con el catálogo ya actualizado.

## Privacidad

El vídeo y el sonido se analizan en el móvil y no se guardan ni se envían. Los resultados se quedan en el navegador. La página solo se conecta a Cloudflare, para la prueba de red, y a TechAPI en GitHub, para buscar móviles nuevos.

## Desarrollo

`index.html` se genera: no lo edites a mano.

```sh
npm install
npm run build   # une src/, data/ y fonts/ en index.html
npm test        # necesita Chrome; usa CHROME_PATH si no lo encuentra
```

| Ruta | Contenido |
| --- | --- |
| `src/app.js` | Pruebas, vistas y actualización |
| `src/model.js` | Cálculo de la nota esperada de cada chip |
| `src/index.html`, `src/styles.css` | Estructura y estilos |
| `data/catalog.json` | Móviles y fichas de chips |
| `sw.js`, `manifest.webmanifest` | Instalación y uso sin conexión |

## Créditos y licencias

- Móviles y chips: datos de [TechAPI](https://github.com/GetTechAPI/TechAPI), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es), adaptados y completados con fichas técnicas públicas. `data/catalog.json` se comparte con la misma licencia.
- Tipografías Inter y JetBrains Mono, [SIL Open Font License 1.1](fonts/).
- El código no tiene todavía una licencia de uso: todos los derechos son de su autor.

OmniBench es un proyecto independiente, sin relación con los fabricantes que aparecen.
