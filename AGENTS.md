# Guía de trabajo del portfolio

Estas instrucciones se aplican a todo el repositorio. Si Edu cambia una preferencia
o aporta información más reciente, sigue su indicación para la tarea actual.

## Colaboración

- Responde en español, con tono profesional, directo y cercano. Presenta primero
  la recomendación y explica brevemente su motivo. Prioriza de dos a cuatro puntos.
- Distingue entre revisar, proponer e implementar. Si Edu pide valorar una idea o
  pulir un texto primero, presenta la propuesta sin editar archivos. Si pide
  implementarla, aplica la versión acordada y compruébala.
- Revisa los archivos pertinentes antes de preguntar. Si quedan dudas que afecten
  a la veracidad del perfil, al alcance o a una decisión difícil de revertir,
  plantea una pregunta concreta antes de modificar esa parte.

## Perfil y contenido

- Presenta la ingeniería de datos con Python como objetivo principal. Da prioridad
  a SQL, bases de datos, pipelines ETL y automatización. Explica el backend como
  complemento cuando permita integrar sistemas o consultar datos.
- Escribe en primera persona y con ejemplos concretos. En «Sobre mí», prioriza
  tres párrafos breves sobre formación, motivación técnica y objetivo profesional.
  Reserva las listas de tecnologías para las fichas y la sección de habilidades.
- Contrasta formación, experiencia y disponibilidad con los CV de
  `assets/documents/` y las indicaciones recientes de Edu. Revisa las fechas
  antes de reutilizarlas. Distingue los estudios cursados de los títulos obtenidos.
  No inventes competencias, resultados, métricas ni experiencia profesional.
- En cada proyecto, explica el problema, una decisión técnica y su efecto.
  Distingue lo implementado, lo que sigue en desarrollo y los planes futuros.
  Por ejemplo, emitir tokens JWT acredita esa función, pero no demuestra que
  la API ya sirva precios a un dashboard. Comprueba el avance antes de cambiar
  el estado de una funcionalidad.

## Implementación

- Revisa `git status --short` y el diff inicial. Conserva los cambios ajenos y
  limita la edición a la tarea. Evita reformatear archivos completos.
- Mantén el sitio estático, con HTML, CSS y JavaScript sin compilación. Reutiliza
  los estilos de `assets/css/styles.css` y la lógica existente. Conserva la
  identidad visual, la accesibilidad y el diseño adaptable salvo petición expresa.
- Redacta versiones naturales y equivalentes en español e inglés. Actualiza ambos
  diccionarios de `assets/js/i18n.js` y el HTML en inglés para uso sin JavaScript.
  Revisa también metadatos y etiquetas accesibles. Aplica `data-i18n` al texto
  que se sustituye, ya que `setLanguage()` usa `textContent` y eliminaría los iconos hijos.
- Mantén las rutas relativas compatibles con GitHub Pages. Si cambia la navegación,
  revisa el menú de escritorio y móvil, los enlaces anterior y siguiente, y los
  marcadores antiguos que gestiona `assets/js/main.js`.
- Conserva la selección de idioma por orden de prioridad: parámetro `lang`,
  preferencia `portfolio-lang` en `localStorage`, idioma del navegador e inglés
  como opción predeterminada. Las páginas sin `[data-resume]` deben seguir funcionando.
- Al actualizar el CV, comprueba los PDF de origen `CV_Eduardo_EN.pdf` y
  `CV_Eduardo_ES.pdf`. Mantén los nombres de descarga
  `CV_Eduardo_Fernandez_Zarza_EN.pdf` y `CV_Eduardo_Fernandez_Zarza_ES.pdf`.
  Verifica que `resume.pdf` combine primero inglés y después español para la
  descarga sin JavaScript.

## Verificación y entrega

Elige las comprobaciones según el cambio realizado.

| Cambio | Comprobación |
| --- | --- |
| Textos o traducciones | Compara el HTML con el inglés del diccionario y comprueba las claves de ambos idiomas. |
| JavaScript | Ejecuta `node --check` sobre los scripts modificados y prueba el comportamiento afectado. |
| Idioma o descargas | Prueba EN y ES, recarga, abre una URL sin `lang` para comprobar la preferencia guardada y verifica el destino y nombre de cada descarga. |
| Interfaz o navegación | Usa el servidor local del README. Revisa móvil y escritorio, teclado, enlaces y contenido sin JavaScript. |

Actualiza el README en inglés cuando cambien los proyectos, la estructura o el
funcionamiento documentado. Revisa el diff final, los archivos nuevos y
`git diff --check`. Resume los cambios y las pruebas realizadas. Indica qué quedó
sin verificar y distingue las simulaciones de las pruebas en navegador.

Si Edu pide un nombre de commit, propón uno breve en inglés, en imperativo y con
un prefijo de Conventional Commits. Haz commit o push solo cuando lo solicite.
