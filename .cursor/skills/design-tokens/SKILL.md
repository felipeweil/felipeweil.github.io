---
name: design-tokens
description: >-
  Keep CSS, HTML, and JS design changes on this portfolio's CSS variable pipeline
  (palette colors, border widths, sizes, shadows, radii, weights, spacing, transitions).
  Use when adding or changing any visual element, style, class, id, layout, theme, or design
  decision in css/index.css, HTML, or JS.
---

# Design tokens

Seguir este pipeline en todas las decisiones de cambio de diseño para el CSS, HTML y JS de este proyecto. Si un día cambia una variable, debe afectar a toda la página en los elementos que usen esa variable.

Los tokens viven en `css/index.css`. `:root` mantiene la información de las variables de todo tipo. `:root.dark` es una variación de únicamente los colores de root. La diferencia entre `:root` y `:root.dark` sólo es necesaria cuando se habla de cambios de color. Siempre se actuará sobre root y no sobre root dark. No uses una lista memorizada: lee el CSS actual antes de decidir.

## Cuándo aplica

Aplica al añadir o modificar cualquier valor de diseño: color, fondo, borde, grosor, radio, sombra, tamaño, peso, espaciado, degradado, transición u otro token visual. Incluye CSS, clases e ids en HTML y clases añadidas o quitadas desde JS.

## Inventario previo

Antes de escribir el cambio:

1. Lee `css/index.css`.
2. Lista las variables de `:root` (fuente de todos los tokens) y, si el cambio es de color, las de `:root.dark`.
3. Lista las clases de texto, formato y layout que ya cubren ese aspecto (`.title-txt`, `.color-txt`, `.subtle-txt`, `.genre-txt`, `.strong-txt`, `.mh-25`, `.flex-column`, etc.).
4. Identifica el valor predeterminado de esa propiedad en este proyecto.

Valores predeterminados habituales:

- Texto: `color: var(--contrast-color)` en `*`
- Fondo de página: `var(--bg-color)`
- Fuente: Azaret Mono, `font-size: 1rem`
- Transición: `var(--transition)`

## Qué no hay que preguntar

Si el elemento usa el valor predeterminado de esa propiedad, no hace falta preguntar nada. Si se utiliza un valor predeterminado no quiero que asignes la variable predeterminada, quiero que dejes que se herede automáticamente. Ejemplo: si el texto utiliza el color predeterminado del texto, no escribas `color: var(--contrast-color)`; deja que herede el `*` sin preguntar.

Tampoco preguntes si el usuario nombra una variable existente (`--title-color`) o una clase existente (`.title-txt`, `.subtle-txt`). Si nombra una clase, ponla en el HTML. Si nombra una variable, asígnala en el CSS de la clase o del id correspondiente, no en el atributo del elemento.

Si el usuario no especifica un aspecto de diseño, deja que se herede el predeterminado. No reasignes la variable predeterminada ni inventes valores sueltos.

Asignar una variable a una clase o a un id de CSS no requiere tocar `:root.dark`: el selector usa `var(--token)` de root. En HTML el diseño se aplica con clases; en JS, añadiendo o quitando clases.

## Cómo se aplica en HTML

En html siempre se intentarán añadir clases, clases específicas sobre el color, el tamaño de letra, tamaño de la columna o este tipo de especificaciones, por ejemplo.

- Cada especificación no predeterminada va en una clase concreta: color, tamaño de letra, tamaño de columna, peso, layout, etc.
- Reutiliza las clases de CSS que ya respondan al pedido. Combínalas si hace falta (`class="subtle-txt mh-25"`).
- No uses `style=""` ni asignes el diseño en el atributo del elemento.

En casos particulares se añadirán ids que servirán para guardar datos concretos. En los casos en los que se añada un id se habrá de haber especificado previamente en el pedido. No inventes un id ni lo uses para un aspecto de diseño reutilizable si el pedido no lo nombró.

En el caso de que no exista una clase o clases de css que responda a las necesidades del pedido, preguntar si crear las clases de html necesarias o si aglomerar los pedidos en un id de css.

Pregunta así, en español, y espera:

```
No hay clase o clases de CSS que cubran [necesidades del pedido].
¿Creo las clases de HTML necesarias o aglomero los pedidos en un id de CSS?
```

- Crear clases: añade en `css/index.css` las clases específicas que falten, con `var(...)` o herencia según las reglas de tokens, y pon esas clases en el HTML.
- Aglomerar en un id: solo si el pedido ya especificó el id, o si al elegir esta opción el usuario nombra el id. Escribe el CSS de ese id y pon el id en el HTML.
- No elijas tú entre clases e id. No crees el CSS hasta tener respuesta.

Si el pedido nombra un id desde el principio, úsalo para esos datos concretos y sigue aplicando el resto del diseño con clases cuando existan.

Cada vez que añadas clases al HTML, enumera las clases para poder revisar lo modificado desde la conversación. Hazlo en la respuesta, después del cambio, en español:

```
Clases añadidas al HTML:
- [archivo] · [elemento]: [clase-1], [clase-2]
- [archivo] · [elemento]: [clase-3]
```

Enumera solo las clases añadidas en ese cambio. Si no añadiste ninguna clase, no hace falta esta lista.

## Cómo se aplica en JS

En principio, js siempre añadirá o quitará clases. No apliques diseño con `element.style`, `style=""`, ni creando ids. El CSS de esas clases sigue el pipeline de tokens.

## Qué sí hay que preguntar

Para cada vez que añadas un elemento de diseño quiero que analices qué variables usaría si lo he especificado. Es decir, si el texto utiliza el color predeterminado del texto, no hace falta preguntar nada, pero si te especifico que quiero otro color, quiero que me preguntes qué variable utilizar de las ya encontradas en el css o si ninguna corresponde.

Aplica la misma pregunta a cualquier otro token especificado (grosor de borde, tamaño, sombra, radio, peso, etc.), no solo al color.

No apliques el valor no predeterminado hasta tener respuesta. No elijas la variable por tu cuenta aunque el hex o el tamaño coincidan.

Pregunta así, en español, y espera:

```
Para [elemento] / [propiedad] has pedido [valor especificado].
¿Qué variable uso de las ya encontradas en el CSS?
- --var-a: valor actual
- --var-b: valor actual
- Ninguna corresponde
```

Muestra las variables relevantes del mismo tipo (colores con colores, tamaños con tamaños). Incluye el valor actual de cada una.

Si hay varios tokens especificados, pregunta por cada uno. Puedes agrupar las preguntas en un solo mensaje.

## Respuestas

Si respondo con cuál utilizar, asignar esa variable a ese elemento especificado, mediante la clase o el id de CSS que le corresponda.

Si respondo que ninguna corresponde, entonces quiero que me preguntes si guardar el dato como excepción (no usa variable) o si crear una variable nueva en el root.

Pregunta de seguimiento:

```
Ninguna variable corresponde a [valor] en [elemento] / [propiedad].
¿Guardo el dato como excepción (no usa variable) o creo una variable nueva en el :root?
```

- Excepción: aplica el valor literal solo en la clase o el id de CSS de ese pedido. No lo metas en `:root` ni en `:root.dark`, ni en `style=""`.
- Variable nueva: crea el nombre con el mismo estilo que las existentes (`--nombre-color`, `--nombre-size`, `--nombre-border-radius`). Declárala en `:root` de `css/index.css` y asígnala con `var(...)` en la clase o el id de CSS. Si la variable nueva es de color, sigue también [Colores en `:root` y `:root.dark`](#colores-en-root-y-rootdark).
- Si falta el nombre o el valor de la variable nueva, pregunta antes de crearla.

## Colores en `:root` y `:root.dark`

Todo cambio de color en root debe afectar a root.dark.

- Tamaños, grosores, radios, pesos, espaciados, transiciones y el resto de tokens que no son color: solo `:root`.
- Colores: se declaran en `:root`. `:root.dark` solo redefine esos mismos nombres de color.
- No crees, borres ni asignes tokens actuando solo sobre `:root.dark`.
- No inventes el color de `:root.dark`. Pregunta y espera.

Si se cambia un color en root, debe preguntarse por qué color cambiarlo en su contraparte en root.dark:

```
Has cambiado --nombre-color en :root a [color nuevo].
¿Por qué color lo cambio en su contraparte en :root.dark?
Valor actual en :root.dark: [valor actual o "aún no existe"]
```

Si se añade una variable de color en root, la misma variable con el mismo nombre se deberá añadir a root dark pero debes preguntar qué color distinto contiene esa variable:

```
Añadiré --nombre-color en :root con [color].
La misma variable se añadirá en :root.dark. ¿Qué color distinto contiene esa variable en :root.dark?
```

No escribas el bloque de color en `:root.dark` hasta tener esa respuesta.

Si el usuario cambia un color de `:root` y esa variable aún no existe en `:root.dark`, créala con el mismo nombre y pregunta el color de la contraparte.

## Cómo aplicar

- CSS: si el valor no es el predeterminado, usa `var(--token)`. Si es el predeterminado, no asignes la variable: deja que se herede. No dejes hex, rgb, rem o px de diseño hardcodeados salvo excepción confirmada.
- HTML: añade clases específicas. Añade un id solo si el pedido lo especificó. Si no hay clases que cubran el pedido, pregunta si crear las clases o aglomerar en un id de CSS. No uses `style=""`. Tras añadir clases, enuméralas en la respuesta.
- JS: añade o quita clases. No asignes colores, tamaños o bordes en `element.style`.
- Si cambias un token, edita la variable en `:root`. Si es un color, actualiza también su contraparte en `:root.dark` después de preguntar. No recorras el CSS sustituyendo el valor antiguo a mano.

## Ejemplos

**Predeterminado — no preguntar ni reasignar**
Pedido: añade un párrafo de descripción.
Acción: no asignes `color: var(--contrast-color)`. Deja que el color se herede automáticamente.

**Color especificado — preguntar**
Pedido: este título va en verde azulado.
Acción: listar `--title-color`, `--strong-color`, etc. y preguntar cuál usar o si ninguna corresponde. Tras la respuesta, aplicar el diseño en HTML con una clase específica. No asignar `#4FB3A4` ni `--title-color` sin respuesta, ni escribir el color en el atributo del elemento.

**Clase nombrada — no preguntar**
Pedido: marca el género con `.genre-txt`.
Acción: aplicar la clase; ya usa `--genre-color` y `--txt-weight`.

**HTML — clases específicas**
Pedido: un bloque a media columna, texto sutil y tamaño de título de juego.
Acción: añadir clases existentes que cubran cada especificación, por ejemplo `mh-25`, `subtle-txt` y `title-txt`. No crear un id ni usar `style=""`. En la respuesta, enumerar:

```
Clases añadidas al HTML:
- index.html · div del bloque: mh-25
- index.html · p del texto: subtle-txt
- index.html · h2 del título: title-txt
```

**HTML — no hay clases**
Pedido: una columna al 40% con un color de acento, y no hay clases para eso.
Acción: preguntar si crear las clases de HTML necesarias o aglomerar los pedidos en un id de CSS. No decidirlo solo.

**HTML — id solo si se pidió**
Pedido: el contenedor de experiencia necesita el id `lista-experiencia`.
Acción: añadir ese id porque el pedido lo especificó. El aspecto visual sigue yendo en clases.

**JS — clases**
Pedido: marcar una entrada actual de experiencia.
Acción: `classList.add('actual')` o `classList.remove(...)`. No cambiar `element.style`.

**Ninguna corresponde**
Pedido: quiero `#E85D04` y ninguna variable sirve.
Acción: preguntar excepción o variable nueva en `:root`. No crear ni hardcodear hasta la respuesta.

**Color nuevo en `:root`**
Pedido: crea `--accent-color` con `#E85D04`.
Acción: declararla en `:root`, añadir `--accent-color` en `:root.dark` y preguntar qué color distinto contiene ahí. No copiar `#E85D04` al tema oscuro.

**Cambio de color en `:root`**
Pedido: cambia `--title-color` a `#3A9B8E`.
Acción: actualizar `:root` y preguntar por qué color cambiar `--title-color` en `:root.dark`. No tocar solo root dark.
