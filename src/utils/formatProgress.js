// Función pura: con los mismos datos siempre devuelve el mismo texto
// y no modifica nada fuera de ella.
const formatProgress = (number, total) => `Pregunta ${number} de ${total}`;

export default formatProgress;