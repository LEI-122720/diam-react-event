import "./App.css";
import GaleriaParticipantes from "./components/GaleriaParticipantes.jsx";
import InqueritoFavorito from "./components/InqueritoFavorito.jsx";

function App() {
  return (
    <div className="survey-page">
      <header className="page-header">
        <p className="eyebrow">LAPSUS / Gala Iscte</p>
        <h1>Participantes e inquérito do evento</h1>
        <p className="intro">
          Página desenvolvida em React com base na Gala, usando props, JSON,
          eventos e useState.
        </p>
      </header>

      <main className="page-content">
        <GaleriaParticipantes />
        <InqueritoFavorito />
      </main>
    </div>
  );
}

export default App;
