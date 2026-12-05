import { useState } from "react";
import questions from "./data/questions";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Panel from "./components/Panel";
import RegisterForm from "./components/RegisterForm";
import QuestionCard from "./components/QuestionCard";
import ChoiceOption from "./components/ChoiceOption";
import TextAnswer from "./components/TextAnswer";
import AdminQuestionForm from "./components/AdminQuestionForm";

const App = () => {
  // { idDePregunta: valor }
  const [answers, setAnswers] = useState({});

  // Dato derivado: se calcula en cada render, no se guarda en otro state.
  // Un texto vacío no cuenta como respuesta.
  const answered = Object.values(answers).filter(
    (value) => value.trim() !== ""
  ).length;

  const handleAnswer = (questionId, value) => {
    // El state se reemplaza con un objeto nuevo, nunca se muta.
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleClear = () => {
    setAnswers({});
  };

  return (
    <>
      <Header answered={answered} total={questions.length} />

      <main className="app-main">
        <Panel id="register" title="Registro">
          <RegisterForm />
        </Panel>

        <Panel id="survey" title="Preguntas">
          <QuestionCard question={questions[0]} number={1} total={questions.length}>
            <ChoiceOption
              questionId={questions[0].id}
              option={questions[0].options[0]}
              checked={answers[questions[0].id] === questions[0].options[0].value}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={questions[0].id}
              option={questions[0].options[1]}
              checked={answers[questions[0].id] === questions[0].options[1].value}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={questions[0].id}
              option={questions[0].options[2]}
              checked={answers[questions[0].id] === questions[0].options[2].value}
              onAnswer={handleAnswer}
            />
          </QuestionCard>

          <QuestionCard question={questions[1]} number={2} total={questions.length}>
            <ChoiceOption
              questionId={questions[1].id}
              option={questions[1].options[0]}
              checked={answers[questions[1].id] === questions[1].options[0].value}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={questions[1].id}
              option={questions[1].options[1]}
              checked={answers[questions[1].id] === questions[1].options[1].value}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={questions[1].id}
              option={questions[1].options[2]}
              checked={answers[questions[1].id] === questions[1].options[2].value}
              onAnswer={handleAnswer}
            />
          </QuestionCard>

          <QuestionCard question={questions[2]} number={3} total={questions.length}>
            <TextAnswer
              questionId={questions[2].id}
              value={answers[questions[2].id] ?? ""}
              onAnswer={handleAnswer}
            />
          </QuestionCard>

          <button type="button" onClick={handleClear} disabled={answered === 0}>
            Borrar mis respuestas
          </button>
        </Panel>

        <Panel id="admin" title="Administración">
          <AdminQuestionForm />
        </Panel>
      </main>

      <Footer />
    </>
  );
};

export default App;