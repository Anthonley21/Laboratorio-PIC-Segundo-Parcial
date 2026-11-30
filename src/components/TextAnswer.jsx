const TextAnswer = ({ questionId }) => {
  const textareaId = `question-${questionId}-answer`;

  return (
    <div className="field">
      <label htmlFor={textareaId}>Tu respuesta</label>
      <textarea id={textareaId} name={`question-${questionId}`} rows={4} />
    </div>
  );
};

export default TextAnswer;