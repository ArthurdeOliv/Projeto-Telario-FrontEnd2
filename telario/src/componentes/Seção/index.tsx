import type { Filme, Serie, Status } from "../../modelo/tipos";
import BotaoRemover from "../BotaoRemover";
import CardTitulo from "../CardTitulo";

interface SeçãoProps {
  titulo: Status;
  filmes: Filme[];
  series: Serie[];
}

const Seção = ({ titulo, filmes, series }: SeçãoProps) => {
  const listaFilmes = filmes.filter((filme) => filme.status === titulo);
  const listaSeries = series.filter((serie) => serie.status === titulo);

  return (
    <section className="mb-4">
      <h4>{titulo}</h4>
      <ul className="d-flex flex-nowrap gap-3 overflow-x-auto list-unstyled m-0 p-2">
        {listaFilmes.map((filme) => (
          <CardTitulo
            key={filme.id}
            filme={filme}
            acao={<BotaoRemover filme={filme} />}
            horizontal
          />
        ))}
        {listaSeries.map((serie) => (
          <CardTitulo
            key={serie.id}
            serie={serie}
            acao={<BotaoRemover serie={serie} />}
            horizontal
          />
        ))}
      </ul>
    </section>
  );
};

export default Seção;
