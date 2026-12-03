# Sesión 11: Buenas prácticas de UI — jerarquía, tipografía, espacio y color

## Falla 1: Jerarquía visual
**Principio:** jerarquía visual.
Los títulos `main h2` tenían un tamaño de 2.25rem (36 px con raíz de 16 px), superior al tamaño mínimo del h1 (1.9rem). Esto podía hacer que los títulos secundarios compitieran con el nombre principal. Se redujo a 1.5rem (24 px).

## Falla 2: Espacio
**Principio:** proximidad y consistencia del espaciado.
La regla `.row > h2` dejaba 64 px debajo del título, separándolo demasiado de su contenido. Se redujo a 16 px y se añadió `.card > h2`, porque las secciones del CV actual usan la clase card y no row. Así la corrección se aplica al HTML existente sin modificar su estructura.

## Falla 3: Color
**Principio:** contraste y accesibilidad.
El texto #A8A29A sobre #EAE6DC tiene un contraste calculado de 2.03:1, inferior al objetivo de 4.5:1 para texto normal. Se cambió a #59554F, con un contraste de 5.94:1. El CV actual no contiene una clase top-bar; la corrección queda lista para ese selector, pero no cambia visualmente el texto del CV actual.

## Falla 4: Tipografía
**Principio:** legibilidad.
Los párrafos y listas dentro de main tenían un interlineado de 1.1, demasiado compacto para leer cómodamente. Se cambió a 1.6, equivalente a 25.6 px para texto de 16 px.

## Revisión de opencode: hallazgos

**Estado:** revisión de opencode pendiente. Los siguientes hallazgos corresponden a una revisión estática realizada con ChatGPT sobre los archivos actuales del repositorio, no a una salida de opencode.

- Jerarquía: los h2 de 2.25rem competían con el h1; ahora tienen 1.5rem.
- Espacio: el margen de 64px separaba los títulos de su contenido; ahora es de 16px y también se aplica a .card > h2.
- Color: el contraste original de 2.03:1 era insuficiente; el color corregido alcanza 5.94:1 sobre el fondo indicado.
- Tipografía: el interlineado de 1.1 dificultaba la lectura; se corrigió a 1.6.
- Cascada: generated.css está enlazado una sola vez después de styles.css.
- Selectores: .row, .top-bar y .primary-btn no están presentes en el HTML actual. Se adaptó el selector de espacio a .card; los otros dos no tienen efecto visual en este CV.

**Conclusión de la revisión estática:** las cuatro correcciones están en generated.css y se conserva el contenido del CV.

**Prompt para completar la revisión real en opencode:** Revisa index.html, css/styles.css y css/generated.css. Comprueba las cuatro correcciones de jerarquía, espacio, color y tipografía, así como el orden de las hojas de estilo. Registra tus hallazgos reales en esta sección de audit.md, indicando si queda algo pendiente. No cambies los demás archivos.

## Verificación pendiente
Abrir index.html en el navegador y comprobar con DevTools los tamaños, márgenes, interlineado y contraste. Los valores anteriores son cálculos y análisis del código, no mediciones realizadas en el navegador.
