import { useEffect, useState } from "react";
import type { Filme, Serie } from "../../modelo/tipos";
import { buscarDetalhes, type TipoTmdb } from "../../servicos/tmdb";
import FormularioAvaliar from "../FormularioAvaliar";

const DetalhesFilme = ({ tipo, id }: { tipo: TipoTmdb; id: number }) => {
  const [titulo, setTitulo] = useState<Filme | Serie>();
  const [erro, setErro] = useState(false);

  useEffect(() => {
    let cancelado = false;

    buscarDetalhes(tipo, id)
      .then((detalhes) => {
        if (!cancelado) setTitulo(detalhes);
      })
      .catch(() => {
        if (!cancelado) setErro(true);
      });

    return () => {
      cancelado = true;
    };
  }, [tipo, id]);

  if (erro) {
    return (
      <p role="alert">
        Não foi possível carregar os detalhes. Tente novamente.
      </p>
    );
  }

  if (!titulo) return <p role="status">Carregando...</p>;

  const nome = "title" in titulo ? titulo.title : titulo.name;

  return (
    <div className="row align-items-start">
      <div className="col-8 col-sm-4 col-md-3 mb-3 mx-auto mx-sm-0">
        <img
          src={`https://image.tmdb.org/t/p/w500/${titulo.poster_path}`}
          alt={`Pôster de ${nome}`}
          className="img-fluid rounded"
        />
      </div>
      <div className="col-12 col-sm-8 col-md-9">
        <h4 className="pb-3">{nome}</h4>
        <h5 className="pb-2">Sinopse:</h5>
        <p>{titulo.overview || "Sinopse não disponível."}</p>

        <div className="mt-4">
          <FormularioAvaliar titulo={titulo} />
        </div>
      </div>
    </div>
  );
};
export default DetalhesFilme;
