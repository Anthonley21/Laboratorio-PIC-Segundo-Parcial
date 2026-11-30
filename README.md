# Laboratorio 1 · La Encuesta con componentes, props y children

**Estudiante:** Anthony Alejandro Morales Mendoza
**Asignatura:** Programación Integrativa de Componentes Web · Unidad 2: React · ESPE

Interfaz de la Encuesta de la clase con sus tres pantallas (registro, preguntas y administración), hecha con componentes de React, props y `children`. Todavía no tiene estado: los formularios se ven, pero no guardan nada (eso llega en el Laboratorio 2).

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
- `Panel` y `QuestionCard` reciben su contenido como `children`.
- `formatProgress(number, total)` es una función pura que devuelve «Pregunta N de T».

## Accesibilidad

- `header`, `main`, `section` y `footer` como estructura de la página.
- Cada campo tiene `label` con `htmlFor` apuntando a un `id` único.
- Cada pregunta va en un `fieldset` con su `legend`, y `aria-describedby` enlaza el texto de progreso.
- `aria-describedby` en el correo y en el campo de opciones para su texto de ayuda.

## Declaración de uso de IA

Usé Claude (Anthropic) como asistente para generar los estilos y este README a partir del enunciado del laboratorio y del archivo `questions.js` además de unas mejoras en la parte de RegisterForm, QuestionCard, TextAnswer, AdminQuestinForm