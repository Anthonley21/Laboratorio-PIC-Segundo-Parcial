// El dato baja (value) y el aviso sube (onAnswer).
const TextAnswer = ({ questionId, value, onAnswer }) => {
  const textareaId = `question-${questionId}-answer`;

  const handleChange = (event) => {
    onAnswer(questionId, event.target.value);
  };

  return (
    <div className="field">
      <label htmlFor={textareaId}>Tu respuesta</label>
      <textarea
        id={textareaId}
        name={`question-${questionId}`}
        rows={4}
        value={value}
        onChange={handleChange}
      />
    </div>
  );
};

export default TextAnswer;