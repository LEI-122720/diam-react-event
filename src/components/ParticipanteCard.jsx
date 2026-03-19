function ParticipanteCard({ nome, imagem, descricao, dataHora }) {
  return (
    <article className="participant-card">
      <img src={imagem} alt={nome} />
      <div className="participant-body">
        <h3>{nome}</h3>
        <p className="participant-time">{dataHora}</p>
        <p>{descricao}</p>
      </div>
    </article>
  );
}

export default ParticipanteCard;
