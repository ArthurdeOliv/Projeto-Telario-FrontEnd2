import { useEffect, useState } from "react";
import type { Filme, Serie } from "../modelo/tipos";
import { listarTitulos } from "../servicos/tmdb";

const useCatalogo = (tituloBuscado: string) => {
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [series, setSeries] = useState<Serie[]>([]);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let cancelado = false;

    const carregarTitulos = async () => {
      setCarregando(true);
      setErro("");

      try {
        const [filmesEncontrados, seriesEncontradas] = await Promise.all([
          listarTitulos<Filme>("movie", tituloBuscado),
          listarTitulos<Serie>("tv", tituloBuscado),
        ]);

        if (cancelado) return;

        setFilmes(filmesEncontrados);
        setSeries(seriesEncontradas);
      } catch {
        if (cancelado) return;

        setErro("Não foi possível carregar os títulos. Tente novamente.");
      }

      setCarregando(false);
    };

    carregarTitulos();

    return () => {
      cancelado = true;
    };
  }, [tituloBuscado]);

  return { filmes, series, erro, carregando };
};

export default useCatalogo;
