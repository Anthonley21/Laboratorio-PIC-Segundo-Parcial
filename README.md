# Laboratorio 2 · La Encuesta con eventos y estado

**Estudiante:** Anthony Alejandro Morales Mendoza
**Asignatura:** Programación Integrativa de Componentes Web · Unidad 2: React · ESPE

Interfaz de la Encuesta de la clase con sus tres pantallas (registro, preguntas y administración). Sobre la base del Laboratorio 1 (componentes, props y `children`), ahora las preguntas responden: al elegir una opción o escribir, la respuesta se guarda en el state y el encabezado muestra cuántas preguntas llevas.

## Laboratorio 2: qué se agregó

| Sección del libro | Qué hace la Encuesta |
| --- | --- |
| 03-08 Eventos | `ChoiceOption` y `TextAnswer` avisan con `onChange`; «Borrar mis respuestas» es un `<button type="button">` con `onClick`. |
| 03-09 `useState` | Las respuestas se guardan con `useState`. El `Header` muestra «Respondiste N de 3 preguntas» en un párrafo con `aria-live="polite"`. El botón está deshabilitado si no hay respuestas. |
| 03-10 Los datos bajan, los eventos suben | `answers` vive en `App` como `{ idDePregunta: valor }`. Baja como `checked` y `value`; sube con `onAnswer(questionId, value)`. Se reemplaza con spread: `setAnswers((prev) => ({ ...prev, [questionId]: value }))`. |
| 03-11 Componentes reutilizables | `Panel` recibe solo `title` y `children` y genera su id con `useId`. Se usa tres veces. |
| 03-12 y 03-13 Reconciler y DevTools | Comprobado con Elements (solo parpadean los nodos que cambian) y con React DevTools (State de `App`, props de `ChoiceOption`). |

### Flujo de datos

- **Dónde vive `answers`:** en `App`, el padre común de `Header` y de las preguntas.
- **Qué baja por props:** `answered` y `total` al `Header`; `checked` a cada `ChoiceOption`; `value` al `TextAnswer`.
- **Qué sube por `onAnswer`:** el id de la pregunta y el valor elegido o escrito. `App` lo atiende con `handleAnswer`.
- **El progreso es un dato derivado:** se calcula de `answers` en cada render, no se guarda en otro `useState`.

## Cómo ejecutar

Requisitos: Node 22 LTS.

```bash
npm install
npm run dev
```

Luego abre la dirección que muestra la terminal (por defecto http://localhost:5173).

## Estructura

```
src/
├── components/
│   ├── AdminQuestionForm.jsx
│   ├── ChoiceOption.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── Panel.jsx
│   ├── QuestionCard.jsx
│   ├── RegisterForm.jsx
│   └── TextAnswer.jsx
├── data/
│   └── questions.js
├── utils/
│   └── formatProgress.js
├── App.jsx
├── index.css
└── main.jsx
```

- Un componente por archivo, con `export default` y nombre en PascalCase.
- Los datos (`questions.js`) solo se importan en `App.jsx` y llegan a los componentes por props.
- `Panel` y `QuestionCard` reciben su contenido como `children`. `Panel` genera su id con `useId`.
- `formatProgress(number, total)` es una función pura que devuelve «Pregunta N de T».

## Accesibilidad

- `header`, `main`, `section` y `footer` como estructura de la página.
- Cada `section` toma su nombre accesible del título de su `Panel` (`aria-labelledby` con el id de `useId`).
- El progreso del encabezado usa `aria-live="polite"` para que el lector de pantalla lo anuncie al cambiar.
- Cada campo tiene `label` con `htmlFor` apuntando a un `id` único.
- Cada pregunta va en un `fieldset` con su `legend`, y `aria-describedby` enlaza el texto de progreso.
- `aria-describedby` en el correo y en el campo de opciones para su texto de ayuda.

## Declaración de uso de IA

Laboratorio 1: Usé Claude (Anthropic) como asistente para generar los estilos y este README a partir del enunciado del laboratorio y del archivo `questions.js` además de unas mejoras en la parte de RegisterForm, QuestionCard, TextAnswer, AdminQuestinForm

Laboratorio 2: Usé Claude (Anthropic) como asistente para la verificación de cada commit, además del arreglo de los estilos y actualizar este README.