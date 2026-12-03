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

## Lo que encontró opencode

No se pudo ejecutar opencode en modo Plan en este entorno. La revisión que sigue se realizó con ChatGPT, sin modificar los estilos. Se indican las líneas de css/generated.css y la comprobación estática de cada hallazgo; falta contrastarlas con la salida real de opencode y DevTools.

| Principio | Hallazgo y línea | ¿Tenía razón? Comprobación |
| --- | --- | --- |
| 1. Jerarquía | Línea 21: h2 de 1.5rem. | No sería una falla: equivale a 24px con raíz de 16px; el h1 del CSS base mide entre 30.4 y 44.8px. La jerarquía se conserva. |
| 2. Tipografía | Línea 30: line-height de 1.6. | Cumple: está dentro del rango de 1.4 a 1.6. El CSS generado no añade familias tipográficas; Inter es la fuente preferida y las demás son alternativas. |
| 3. Espacio | Líneas 8, 13, 16, 26, 27 y 34: márgenes y rellenos de 0, 8, 16 y 24px. | Cumplen la escala de 8px en el archivo generado. Los 4px de las líneas 9 y 37 son borde y radio, no margen ni relleno. La regla .card > h2 sí coincide con el HTML. |
| 4. Color | Líneas 12 y 17: texto #59554F sobre fondo #EAE6DC. | Cumple: el contraste calculado es 5.94:1, superior a 4.5:1. La clase .top-bar no existe en este CV, por lo que el contraste se verificó por cálculo de los colores y no sobre un elemento visible. |

**Hallazgo adicional:** las clases .row, .top-bar y .primary-btn no aparecen en el HTML actual. No constituyen por sí mismas una falla de los cuatro principios, pero sus reglas no tienen efecto visual en ese HTML.

**Conclusión:** no se detectaron nuevas infracciones en las declaraciones revisadas de generated.css. No se modificó ningún archivo CSS en este commit. La revisión real de opencode en Plan y las mediciones con DevTools siguen pendientes.
