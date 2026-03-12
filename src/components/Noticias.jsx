const noticias = [
  {
    titulo: "Palestrante internacional confirmado",
    texto: "Especialista em React e arquitetura frontend junta-se ao evento."
  },
  {
    titulo: "Novo workshop de APIs",
    texto: "Sessao pratica sobre integracao de frontend com servicos REST."
  },
  {
    titulo: "Abertas as inscricoes",
    texto: "As vagas sao limitadas e o registo ja esta disponivel."
  }
];

function Noticias() {
  return (
    <section id="noticias" className="section">
      <h2>Noticias</h2>
      <div className="cards">
        {noticias.map((item) => (
          <article key={item.titulo} className="card">
            <h3>{item.titulo}</h3>
            <p>{item.texto}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Noticias;
