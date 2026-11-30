import Header from "./components/Header";
import Footer from "./components/Footer";
import Panel from "./components/Panel";
import RegisterForm from "./components/RegisterForm";
import AdminQuestionForm from "./components/AdminQuestionForm";

const App = () => (
  <>
    <Header />

    <main className="app-main">
      <Panel id="register" title="Registro">
        <RegisterForm />
      </Panel>

      <Panel id="survey" title="Preguntas">
        <p>Aquí irán las preguntas.</p>
      </Panel>

      <Panel id="admin" title="Administración">
        <AdminQuestionForm />
      </Panel>
    </main>

    <Footer />
  </>
);

export default App;