import { useState } from "react";
import participantes from "../data/participantes.json";

function InqueritoFavorito() {
  const [opcaoSelecionada, setOpcaoSelecionada] = useState("");

  function submeterInquerito(event) {
    event.preventDefault();

    if (!opcaoSelecionada) {
      alert("Seleciona uma opção antes de submeter.");
      return;
    }

    alert(`Opção escolhida: ${opcaoSelecionada}`);
  }

  return (
    <section className="panel">
      <h2>Inquérito sobre o evento</h2>
      <p className="panel-description">
        Qual destes artistas é o teu favorito para a Gala LAPSUS?
      </p>

      <form className="survey-form" onSubmit={submeterInquerito}>
        <div className="survey-options">
          {participantes.map((participante) => (
            <label key={participante.nome} className="survey-option">
              <input
                type="radio"
                name="artistaFavorito"
                value={participante.nome}
                checked={opcaoSelecionada === participante.nome}
                onChange={(event) => setOpcaoSelecionada(event.target.value)}
              />
              <span>{participante.nome}</span>
            </label>
          ))}
        </div>

        <div className="survey-actions">
          <button type="submit">Submeter</button>
          {opcaoSelecionada && (
            <p className="selected-option">Selecionado: {opcaoSelecionada}</p>
          )}
        </div>
      </form>
    </section>
  );
}

export default InqueritoFavorito;
