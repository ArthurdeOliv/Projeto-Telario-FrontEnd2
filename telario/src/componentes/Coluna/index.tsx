import type { Filme, Serie, Status } from "../../modelo/tipos";
import BotaoRemover from "../BotaoRemover";
import CardTitulo from "../CardTitulo";

interface ColunaProps {
  tamanho?: number;
  titulo: Status;
  filmes: Filme[];
  series: Serie[];
}

const Coluna = ({ tamanho, titulo, filmes, series }: ColunaProps) => {
  const listaFilmes = filmes.filter((filme) => filme.status === titulo);
  const listaSeries = series.filter((serie) => serie.status === titulo);

  return (
    <div className={`col-12 col-lg${tamanho ? `-${tamanho}` : ""}`}>
      <div className="p-2 m-2">
        <h4>{titulo}</h4>
        <ul className="row row-cols-1 row-cols-sm-2 g-3 list-unstyled m-0 p-0">
          {listaFilmes.map((filme) => (
            <CardTitulo
              key={filme.id}
              filme={filme}
              acao={<BotaoRemover filme={filme} />}
            />
          ))}
          {listaSeries.map((serie) => (
            <CardTitulo
              key={serie.id}
              serie={serie}
              acao={<BotaoRemover serie={serie} />}
            />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Coluna;
