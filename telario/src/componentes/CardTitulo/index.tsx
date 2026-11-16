import { Link } from "react-router-dom";
import type { Filme, Serie } from "../../modelo/tipos.ts";
import type { ReactNode } from "react";

interface Props {
  filme?: Filme;
  serie?: Serie;
  acao?: ReactNode;
}

const CardTitulo = ({ filme, serie, acao }: Props) => {
  const item = filme ?? serie;
  if (!item) return null;

  const titulo = filme?.title ?? serie?.name ?? "";
  const tipo = filme ? "movie" : "tv";

  return (
    <li className="col p-2 d-flex flex-column h-100">
      <div className="w-100 h-100 rounded-3 overflow-hidden">
        <div className="poster position-relative">
          <Link to={`/titulo/${tipo}/${item.id}`} className="d-block">
            <img
              src={`https://image.tmdb.org/t/p/w500/${item.poster_path}`}
              alt={titulo}
              className="w-100 h-100 object-fit-cover"
            />
          </Link>
          <div className="position-absolute bottom-0 end-0 p-2">{acao}</div>
        </div>
        <div className="info">
          <h5>{titulo}</h5>
          <p>Nota TMDB: {item.vote_average.toFixed(2)}</p>
          {item.notaUsuario && <p>Sua nota: {item.notaUsuario}</p>}
        </div>
      </div>
    </li>
  );
};

export default CardTitulo;
