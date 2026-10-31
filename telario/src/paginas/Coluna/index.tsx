import { ListaFilmes, ListaSeries } from "../../componentes/listaFilmesSeries";
import type { Filme, Serie, Status } from "../../modelo/tipos";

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
    <div className={`col${tamanho ? `-${tamanho}` : ""}`}>
      <div className="border border-secondary p-2 m-2">
        <h4>{titulo}</h4>
        <ListaFilmes titulo="ListaFilmes" lista={listaFilmes} />
        <ListaSeries titulo="ListaSeries" lista={listaSeries} />
      </div>
    </div>
  );
};

export default Coluna;
