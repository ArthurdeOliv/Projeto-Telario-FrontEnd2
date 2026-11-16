import { useEffect, useState } from "react";
import type { Filme, Serie } from "../modelo/tipos";
import { listarTitulos } from "../servicos/tmdb";

const useCatalogo = (tituloBuscado: string) => {
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [series, setSeries] = useState<Serie[]>([]);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const carregarTitulos = async () => {
      try {
        const [filmesEncontrados, seriesEncontradas] = await Promise.all([
          listarTitulos<Filme>("movie", tituloBuscado),
          listarTitulos<Serie>("tv", tituloBuscado),
        ]);

        setFilmes(filmesEncontrados);
        setSeries(seriesEncontradas);
      } catch {
        setErro("Não foi possível carregar os títulos. Tente novamente.");
      }

      setCarregando(false);
    };

    carregarTitulos();
  }, [tituloBuscado]);

  return { filmes, series, erro, carregando };
};

export default useCatalogo;
