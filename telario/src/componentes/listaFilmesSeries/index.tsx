import type { Filme, Serie } from "../../modelo/tipos";
import CardFilme from "./CardFilme";
import CardSerie from "./CardSerie";

const ListaFilmes = ({ titulo, lista }: { titulo: string; lista: Filme[] }) => {
  return (
    <div>
      <p>{titulo}</p>
      {lista.map((filme) => (
        <div key={filme.id} className="mb-2">
          <CardFilme filme={filme} />
        </div>
      ))}
    </div>
  );
};

const ListaSeries = ({ titulo, lista }: { titulo: string; lista: Serie[] }) => {
  return (
    <div >
      <p>{titulo}</p>
      {lista.map((serie) => (
        <div key={serie.id} className="mb-2">
          <CardSerie serie={serie} />
        </div>
      ))}
    </div>
  );
};

export { ListaSeries, ListaFilmes };