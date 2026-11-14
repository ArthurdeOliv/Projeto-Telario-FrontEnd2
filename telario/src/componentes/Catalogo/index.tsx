import { useEffect, useState } from "react";
import type { Filme, Serie } from "../../modelo/tipos";
import Grade from "../Grade";
import CardTitulo from "../CardTitulo";
import BotaoEnviar from "../BotaoEnviar";
import { listarTitulos } from "../../servicos/tmdb";

const Catalogo = ({ tituloBuscado }: { tituloBuscado: string }) => {
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [series, setSeries] = useState<Serie[]>([]);
  const [erro, setErro] = useState("");

  useEffect(() => {
    const carregarTitulos = async () => {
      try {
        setErro("");
        const [filmesEncontrados, seriesEncontradas] = await Promise.all([
          listarTitulos<Filme>("movie", tituloBuscado),
          listarTitulos<Serie>("tv", tituloBuscado),
        ]);

        setFilmes(filmesEncontrados);
        setSeries(seriesEncontradas);
      } catch {
        setErro("Não foi possível carregar os títulos. Tente novamente.");
      }
    };

    carregarTitulos();
  }, [tituloBuscado]);

  return (
    <div className="">
      {erro && <p role="alert">{erro}</p>}
      <Grade
        card={filmes.map((filme) => (
          <CardTitulo
            key={filme.id}
            filme={filme}
            acao={<BotaoEnviar filme={filme} />}
          />
        ))}
      />

      <Grade
        card={series.map((serie) => (
          <CardTitulo
            key={serie.id}
            serie={serie}
            acao={<BotaoEnviar serie={serie} />}
          />
        ))}
      />
    </div>
  );
};
export default Catalogo;
