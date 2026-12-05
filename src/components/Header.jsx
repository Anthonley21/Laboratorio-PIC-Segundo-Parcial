const Header = ({ answered, total }) => (
  <header className="app-header">
    <h1>Encuesta de la clase</h1>
    <p>Programación Integrativa de Componentes Web · Unidad 2: React</p>
    <p className="app-progress" aria-live="polite">
      Respondiste {answered} de {total} preguntas
    </p>
  </header>
);

export default Header;