import Header from "./components/Header";
import Footer from "./components/Footer";
import Panel from "./components/Panel";

const App = () => (
  <>
    <Header />

    <main className="app-main">
      <Panel id="register" title="Registro">
        <p>Aquí irá el formulario de registro.</p>
      </Panel>

      <Panel id="survey" title="Preguntas">
        <p>Aquí irán las preguntas.</p>
      </Panel>

      <Panel id="admin" title="Administración">
        <p>Aquí irá el formulario para agregar preguntas.</p>
      </Panel>
    </main>

    <Footer />
  </>
);

export default App;