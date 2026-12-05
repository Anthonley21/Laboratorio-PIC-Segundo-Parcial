const TextAnswer = ({ questionId }) => {
  const textareaId = `question-${questionId}-answer`;

  const handleChange = (event) => {
    console.log(`Pregunta ${questionId}: «${event.target.value}»`);
  };

  return (
    <div className="field">
      <label htmlFor={textareaId}>Tu respuesta</label>
      <textarea
        id={textareaId}
        name={`question-${questionId}`}
        rows={4}
        onChange={handleChange}
      />
    </div>
  );
};

export default TextAnswer;