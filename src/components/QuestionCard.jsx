import formatProgress from "../utils/formatProgress";

// QuestionCard no sabe qué recibe como children:
// pueden ser varios ChoiceOption o un TextAnswer.
const QuestionCard = ({ question, number, total, children }) => {
  const progressId = `question-${question.id}-progress`;

  return (
    <fieldset className="question-card" aria-describedby={progressId}>
      <legend>
        {question.text}
        {question.required && <span aria-hidden="true"> *</span>}
      </legend>
      <p id={progressId} className="progress">
        {formatProgress(number, total)}
        {question.required ? " · obligatoria" : " · opcional"}
      </p>
      {children}
    </fieldset>
  );
};

export default QuestionCard;