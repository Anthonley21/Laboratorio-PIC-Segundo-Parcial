const ChoiceOption = ({ questionId, option, checked, onAnswer }) => {
  const inputId = `question-${questionId}-${option.value}`;

  const handleChange = () => {
    onAnswer(questionId, option.value);
  };

  return (
    <div className="choice">
      <input
        id={inputId}
        type="radio"
        name={`question-${questionId}`}
        value={option.value}
        checked={checked}
        onChange={handleChange}
      />
      <label htmlFor={inputId}>{option.label}</label>
    </div>
  );
};

export default ChoiceOption;