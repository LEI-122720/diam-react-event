const agenda = [
  ["22:00", "Abertura oficial", "Palco Principal"],
  ["22:30", "Barbara Bandeira", "Palco Principal"],
  ["23:00", "T-Rex", "Palco Principal"],
  ["23:30", "Lon3r Johny", "Palco Principal"],
  ["00:00", "DJ Rifox", "Zona VIP"],
  ["00:30", "Lil Baby", "Palco Principal"],
  ["01:00", "Drake", "Palco Principal"],
  ["01:30", "After Party (DJ Set)", "Zona VIP"],
  ["02:00", "Encerramento", "Palco Principal"]
];

function AgendaEvento() {
  return (
    <article id="agenda" className="agenda-artigo">
      <h3>Agenda do Evento</h3>
      <table>
        <thead>
          <tr>
            <th>Hora</th>
            <th>Artista / Atividade</th>
            <th>Local</th>
          </tr>
        </thead>
        <tbody>
          {agenda.map((linha) => (
            <tr key={`${linha[0]}-${linha[1]}`}>
              <td>{linha[0]}</td>
              <td>{linha[1]}</td>
              <td>{linha[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </article>
  );
}

export default AgendaEvento;
