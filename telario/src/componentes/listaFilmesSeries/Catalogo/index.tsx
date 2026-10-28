import axios from "axios";
import { useEffect, useState } from "react";
import type { Filme, Serie } from "../../../modelo/tipos";

const Catalogo = () => {
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [series, setSeries] = useState<Serie[]>([]);
  
  const getMovies = () => {
    axios
      .get<{ results: Filme[] }>("https://api.themoviedb.org/3/movie/popular", {
        params: {
          api_key: import.meta.env.VITE_TMDB_API_KEY,
          language: "pt-BR",
        },
      })
      .then((resposta) => {
        setFilmes(resposta.data.results);
      });
  };

  const getSeries = () => {
    axios
      .get<{ results: Serie[] }>("https://api.themoviedb.org/3/tv/popular", {
        params: {
          api_key: import.meta.env.VITE_TMDB_API_KEY,
          language: "pt-BR",
        },
      })
      .then((resposta) => {
        setSeries(resposta.data.results);
      });
  };
  
  useEffect(() => {
    getMovies();
    getSeries();
  }, []);

  return (
    <div className="border border-warning p-2 m-2">
      <ul className="border border-success p-2 m-2">
        {filmes.map((filme) => (
          <li key={filme.id} className="border border-success p-2 m-2">
            {filme.title}
          </li>
        ))}
      </ul>
      <ul className="border border-danger p-2 m-2">
        {series.map((serie) => (
          <li key={serie.id} className="border border-danger p-2 m-2">
            {serie.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Catalogo;
