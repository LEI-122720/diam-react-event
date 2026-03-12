const agenda = [
  { hora: "09:00", atividade: "Abertura e boas-vindas" },
  { hora: "10:00", atividade: "Talk: Tendencias de frontend" },
  { hora: "11:30", atividade: "Workshop: React do zero" },
  { hora: "14:00", atividade: "Painel: Web e mobile em 2026" }
];

function Agenda() {
  return (
    <section id="agenda" className="section">
      <h2>Agenda</h2>
      <ul className="agenda">
        {agenda.map((item) => (
          <li key={`${item.hora}-${item.atividade}`}>
            <span>{item.hora}</span>
            <strong>{item.atividade}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Agenda;
