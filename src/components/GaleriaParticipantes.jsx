import participantes from "../data/participantes.json";
import ParticipanteCard from "./ParticipanteCard.jsx";

function GaleriaParticipantes() {
  return (
    <section className="panel">
      <h2>Galeria de participantes</h2>
      <p className="panel-description">
        Artistas convidados da Gala LAPSUS, carregados a partir de um ficheiro
        JSON.
      </p>

      <div className="participants-grid">
        {participantes.map((participante) => (
          <ParticipanteCard
            key={participante.nome}
            nome={participante.nome}
            imagem={participante.imagem}
            descricao={participante.descricao}
            dataHora={participante.dataHora}
          />
        ))}
      </div>
    </section>
  );
}

export default GaleriaParticipantes;
