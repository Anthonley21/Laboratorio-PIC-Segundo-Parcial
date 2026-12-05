const ChoiceOption = ({ questionId, option }) => {
  const inputId = `question-${questionId}-${option.value}`;

  // El manejador vive dentro del componente porque necesita sus props.
  const handleChange = () => {
    console.log(`Pregunta ${questionId}: se eligió «${option.label}»`);
  };

  return (
    <div className="choice">
      <input
        id={inputId}
        type="radio"
        name={`question-${questionId}`}
        value={option.value}
        onChange={handleChange}
      />
      <label htmlFor={inputId}>{option.label}</label>
    </div>
  );
};

export default ChoiceOption;